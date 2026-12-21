/**
 * Rede neural 3D de fundo — um único canvas fixo, do tamanho da tela, atrás do site inteiro.
 *
 * Inspirada no hero do projeto DevClub, mas feita para rodar em qualquer máquina:
 * - UM canvas para o site todo, só do tamanho da janela (nunca da altura da página);
 * - o brilho dos nós é pré-desenhado uma vez em "sprites" e só carimbado (drawImage), em vez
 *   de criar um degradê radial por nó a cada quadro;
 * - as linhas são agrupadas por cor e opacidade: ~12 traços por quadro, não um por linha;
 * - nada de shadowBlur, filtros CSS ou desfoque por cima do canvas;
 * - resolução limitada (no máximo 1,5x) e qualidade automática: se a máquina não aguenta,
 *   reduz nós, resolução e quadros por segundo sozinha;
 * - pausa com a aba escondida; com "reduzir movimento", desenha um único quadro parado.
 */

type RGB = readonly [number, number, number];

export interface HeroAnchor {
  /** posição na tela (px CSS) */
  x: number;
  y: number;
  /** 0 = cor principal, 1 = cor de destaque */
  color: 0 | 1;
  open: boolean;
}

/** Ponte entre o hero (DOM) e a rede (canvas): o hero diz onde estão os nós de serviço e
 * recebe a flutuação de cada um, para a pílula andar junto com o brilho desenhado. */
export const heroBridge: {
  anchors: (() => HeroAnchor[]) | null;
  onFloat: ((index: number, dx: number, dy: number) => void) | null;
  /** 0..1 — a varredura de abertura acende a rede aos poucos */
  reveal: number;
} = { anchors: null, onFloat: null, reveal: 1 };

const PRIMARY: RGB = [0, 229, 255]; // ciano da marca
const ACCENT: RGB = [77, 124, 255]; // azul dos hubs
const BG = '#01070d';

const FOV = 600;
const ZN = 60; // mais perto que isso, o nó renasce no fundo
const ZF = 1700;
const SPREAD_X = 1700;
const SPREAD_Y = 1150; // a rede se repete na vertical: o scroll nunca chega ao fim dela
const SPEED = 34; // unidades de profundidade por segundo (a câmera avança devagar)
const SCROLL_PARALLAX = 1.15; // quanto a câmera desce por px rolado
const LINK_DIST = 720; // distância 3D máxima de uma ligação
const LINK_CHANCE = 0.34; // fração dos pares próximos que viram ligação (evita poluição)
const BUCKETS = 6; // níveis de opacidade das linhas (cada um = 1 traço por quadro)
const MAX_SEGMENTS = 520;
const MAX_BEADS = 90;

/** Níveis de qualidade: o motor começa num e desce sozinho se a máquina estiver lenta. */
const TIERS = [
  { density: 1, dpr: 1.5, fps: 60 },
  { density: 0.72, dpr: 1.25, fps: 60 },
  { density: 0.5, dpr: 1, fps: 30 },
] as const;

const clamp = (a: number, b: number, v: number) => (v < a ? a : v > b ? b : v);
const smooth = (e0: number, e1: number, v: number) => {
  const t = clamp(0, 1, (v - e0) / (e1 - e0));
  return t * t * (3 - 2 * t);
};
const rand = (a: number, b: number) => a + Math.random() * (b - a);
const rgba = (c: RGB, a: number) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;

interface NetNode {
  x: number;
  y: number;
  z: number;
  ph: number;
  hub: boolean;
  col: 0 | 1;
  // calculados a cada quadro
  sx: number;
  sy: number;
  near: number;
  fade: number;
  vis: boolean;
  /** perto o bastante da tela para ligar linhas (as linhas atravessam o quadro) */
  near2: boolean;
}

/** Brilho do nó: núcleo branco + halo na cor, desenhado uma única vez. */
function glowSprite(c: RGB, size = 64) {
  const cv = document.createElement('canvas');
  cv.width = cv.height = size;
  const g = cv.getContext('2d')!;
  const h = size / 2;
  const gr = g.createRadialGradient(h, h, 0, h, h, h);
  gr.addColorStop(0, 'rgba(255,255,255,1)');
  gr.addColorStop(0.07, 'rgba(255,255,255,0.9)');
  gr.addColorStop(0.11, rgba(c, 0.95));
  gr.addColorStop(0.28, rgba(c, 0.33));
  gr.addColorStop(1, rgba(c, 0));
  g.fillStyle = gr;
  g.fillRect(0, 0, size, size);
  return cv;
}

/** Reflexo em cruz dos hubs (estouro de luz de lente). */
function flareSprite(c: RGB, size = 96) {
  const cv = document.createElement('canvas');
  cv.width = cv.height = size;
  const g = cv.getContext('2d')!;
  const h = size / 2;
  const line = (x0: number, y0: number, x1: number, y1: number) => {
    const gr = g.createLinearGradient(x0, y0, x1, y1);
    gr.addColorStop(0, rgba(c, 0));
    gr.addColorStop(0.5, rgba(c, 0.55));
    gr.addColorStop(1, rgba(c, 0));
    g.strokeStyle = gr;
    g.lineWidth = 1.4;
    g.beginPath();
    g.moveTo(x0, y0);
    g.lineTo(x1, y1);
    g.stroke();
  };
  line(0, h, size, h);
  line(h, size * 0.12, h, size * 0.88);
  return cv;
}

export class NeuralNet {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private W = 0;
  private H = 0;
  private dpr = 1;
  private nodes: NetNode[] = [];
  private tier: number;
  private reduced: boolean;

  private glow: [HTMLCanvasElement, HTMLCanvasElement];
  private flare: [HTMLCanvasElement, HTMLCanvasElement];
  private bead: [HTMLCanvasElement, HTMLCanvasElement];
  /** estilos de linha pré-montados: [cor][nível] */
  private styles: string[][];
  /** segmentos por cor e nível: x0,y0,x1,y1 */
  private seg: Float32Array[];
  private segCount: Int32Array;
  /** contas de dados do quadro: x, y, raio, opacidade */
  private beadBuf = new Float32Array(MAX_BEADS * 4);

  private t = 0;
  private raf = 0;
  private running = false;
  private lastTime = 0;
  private lastDraw = 0;
  private camX = 0;
  private mouseX = 0;
  // medição de desempenho para a qualidade automática
  private perfFrames = 0;
  private perfCost = 0;
  private perfGap = 0;
  private lastDowngrade = 0;

  constructor(canvas: HTMLCanvasElement, opts: { reduced: boolean }) {
    this.canvas = canvas;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) throw new Error('canvas 2d indisponível');
    this.ctx = ctx;
    this.reduced = opts.reduced;

    // máquinas modestas e celulares já começam econômicos
    const nav = navigator as Navigator & { deviceMemory?: number };
    const touch = window.matchMedia('(pointer: coarse)').matches;
    const weak = (nav.hardwareConcurrency ?? 8) <= 4 || (nav.deviceMemory ?? 8) <= 4;
    this.tier = touch ? 2 : weak ? 1 : 0;

    this.glow = [glowSprite(PRIMARY), glowSprite(ACCENT)];
    this.flare = [flareSprite(PRIMARY), flareSprite(ACCENT)];
    this.bead = [glowSprite(PRIMARY, 16), glowSprite(ACCENT, 16)];

    this.styles = [PRIMARY, ACCENT].map((c) =>
      Array.from({ length: BUCKETS }, (_, k) => rgba(c, +(((k + 0.5) / BUCKETS) * 0.5).toFixed(3))),
    );
    this.seg = Array.from({ length: 2 * BUCKETS }, () => new Float32Array(MAX_SEGMENTS * 4));
    this.segCount = new Int32Array(2 * BUCKETS);

    window.addEventListener('resize', this.onResize);
    window.addEventListener('pointermove', this.onPointer, { passive: true });
    this.resize();
  }

  /* ---------------- tamanho e nós ---------------- */

  private onResize = () => {
    this.resize();
    if (!this.running) this.draw(0);
  };

  private onPointer = (e: PointerEvent) => {
    this.mouseX = e.clientX / Math.max(this.W, 1) - 0.5;
  };

  private resize() {
    const t = TIERS[this.tier];
    this.W = window.innerWidth;
    this.H = window.innerHeight;
    this.dpr = Math.min(window.devicePixelRatio || 1, t.dpr);
    this.canvas.width = Math.round(this.W * this.dpr);
    this.canvas.height = Math.round(this.H * this.dpr);
    // densidade proporcional à área da tela
    const count = Math.round(clamp(40, 140, (this.W * this.H) / 10000) * t.density);
    this.setCount(count);
  }

  private spawn(n: NetNode, z: number) {
    n.x = rand(-SPREAD_X, SPREAD_X);
    n.y = this.camY() + rand(-SPREAD_Y, SPREAD_Y);
    n.z = z;
  }

  private setCount(count: number) {
    while (this.nodes.length > count) this.nodes.pop();
    while (this.nodes.length < count) {
      const hub = Math.random() < 0.28;
      const n: NetNode = {
        x: 0, y: 0, z: 0, ph: Math.random() * Math.PI * 2, hub, col: hub ? 1 : 0,
        sx: 0, sy: 0, near: 0, fade: 0, vis: false, near2: false,
      };
      this.spawn(n, rand(ZN, ZF));
      this.nodes.push(n);
    }
  }

  private camY() {
    return window.scrollY * SCROLL_PARALLAX;
  }

  /* ---------------- quadro ---------------- */

  private draw(dt: number) {
    const ctx = this.ctx;
    const W = this.W, H = this.H;
    const cx = W * 0.5, cy = H * 0.5;
    this.t += dt;
    const t = this.t;

    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    ctx.fillStyle = BG;
    ctx.fillRect(0, 0, W, H);

    const scroll = window.scrollY;
    const camY = scroll * SCROLL_PARALLAX;
    this.camX += (this.mouseX * 90 - this.camX) * Math.min(1, dt * 2);
    // a rede é mais forte no topo (hero) e mais discreta atrás do conteúdo
    const master = heroBridge.reveal * (1 - 0.42 * smooth(0, H * 0.9, scroll));
    if (master <= 0.001) return;

    // 1) move e projeta os nós
    const nodes = this.nodes;
    const n = nodes.length;
    for (let i = 0; i < n; i++) {
      const p = nodes[i];
      p.z -= SPEED * dt;
      if (p.z < ZN) this.spawn(p, ZF);
      const dyw = p.y - camY;
      if (dyw < -SPREAD_Y) p.y += SPREAD_Y * 2;
      else if (dyw > SPREAD_Y) p.y -= SPREAD_Y * 2;
      const s = FOV / (FOV + p.z);
      p.sx = cx + (p.x - this.camX + Math.sin(t * 0.5 + p.ph) * 14) * s;
      p.sy = cy + (p.y - camY + Math.cos(t * 0.44 + p.ph) * 14) * s;
      p.near = 1 - (p.z - ZN) / (ZF - ZN);
      // surge do fundo e some ao chegar perto, sem "piscar"
      p.fade = smooth(ZF, ZF - 260, p.z) * smooth(ZN, ZN + 140, p.z);
      p.vis = p.fade > 0.01 && p.sx > -80 && p.sx < W + 80 && p.sy > -80 && p.sy < H + 80;
      p.near2 = p.fade > 0.01 && p.sx > -450 && p.sx < W + 450 && p.sy > -450 && p.sy < H + 450;
    }

    // 2) ligações: pares próximos em 3D, agrupados por cor e opacidade
    this.segCount.fill(0);
    let segTotal = 0;
    const L2 = LINK_DIST * LINK_DIST;
    const chance = Math.floor(LINK_CHANCE * 1024);
    let beads = 0;
    const beadA = this.beadBuf;
    for (let i = 0; i < n && segTotal < MAX_SEGMENTS; i++) {
      const a = nodes[i];
      if (!a.near2) continue;
      for (let j = i + 1; j < n; j++) {
        const b = nodes[j];
        if (!b.near2 || !(a.vis || b.vis)) continue;
        // escolha estável de quais pares viram ligação (não muda de um quadro para o outro)
        if (((Math.imul(i + 1, 73856093) ^ Math.imul(j + 1, 19349663)) & 1023) >= chance) continue;
        const dx = a.x - b.x, dy = a.y - b.y, dz = (a.z - b.z) * 0.55;
        const d2 = dx * dx + dy * dy + dz * dz;
        if (d2 > L2) continue;
        const near = (a.near + b.near) * 0.5;
        const alpha = (1 - Math.sqrt(d2) / LINK_DIST) * (0.12 + near * 0.88) * Math.min(a.fade, b.fade);
        const k = Math.min(BUCKETS - 1, Math.floor(alpha * BUCKETS));
        if (k < 0 || alpha < 0.04) continue;
        const bucket = k; // linhas na cor principal, como na referência
        const c = this.segCount[bucket];
        if (c >= MAX_SEGMENTS) continue;
        const arr = this.seg[bucket];
        arr[c * 4] = a.sx;
        arr[c * 4 + 1] = a.sy;
        arr[c * 4 + 2] = b.sx;
        arr[c * 4 + 3] = b.sy;
        this.segCount[bucket] = c + 1;
        segTotal++;
        // "contas" de dados correndo por parte das ligações
        if (beads < MAX_BEADS && ((i * 7 + j * 13) & 1) === 0 && alpha > 0.12) {
          const f = (t * 0.22 + ((i * 31 + j * 17) % 97) / 97) % 1;
          beadA[beads * 4] = a.sx + (b.sx - a.sx) * f;
          beadA[beads * 4 + 1] = a.sy + (b.sy - a.sy) * f;
          beadA[beads * 4 + 2] = 1.6 + near * 3.4;
          beadA[beads * 4 + 3] = alpha;
          beads++;
        }
      }
    }

    // 3) nós de serviço do hero: posição vem do DOM; ligam-se aos 3 nós mais próximos
    const anchors = heroBridge.anchors ? heroBridge.anchors() : null;
    if (anchors) {
      for (let ai = 0; ai < anchors.length; ai++) {
        const an = anchors[ai];
        const fx = Math.sin(t * 0.8 + ai * 1.7) * 7;
        const fy = Math.cos(t * 0.7 + ai * 2.3) * 7;
        an.x += fx;
        an.y += fy;
        // fora da tela (com folga maior que a pílula e o card aberto): não mexe no DOM. Ao voltar,
        // a posição é atualizada antes de a pílula reaparecer, então nada muda para quem vê.
        if (an.y < -120 || an.y > H + 120) continue;
        heroBridge.onFloat?.(ai, fx, fy);
        // 3 mais próximos (sem ordenar a lista toda)
        let b0 = -1, b1 = -1, b2 = -1, d0 = 1e12, d1 = 1e12, d2v = 1e12;
        for (let i = 0; i < n; i++) {
          const p = nodes[i];
          if (!p.vis || p.near < 0.25) continue;
          const dx = p.sx - an.x, dy = p.sy - an.y;
          const d = dx * dx + dy * dy;
          if (d < d0) { b2 = b1; d2v = d1; b1 = b0; d1 = d0; b0 = i; d0 = d; }
          else if (d < d1) { b2 = b1; d2v = d1; b1 = i; d1 = d; }
          else if (d < d2v) { b2 = i; d2v = d; }
        }
        for (let q = 0; q < 3; q++) {
          const bi = q === 0 ? b0 : q === 1 ? b1 : b2;
          if (bi < 0) continue;
          const p = nodes[bi];
          const dist = Math.hypot(p.sx - an.x, p.sy - an.y);
          if (dist > 320) continue;
          const alpha = (1 - dist / 320) * 0.9 * p.fade;
          const bucket = an.color * BUCKETS + Math.min(BUCKETS - 1, Math.floor(alpha * BUCKETS));
          const c = this.segCount[bucket];
          if (c >= MAX_SEGMENTS) continue;
          const arr = this.seg[bucket];
          arr[c * 4] = an.x;
          arr[c * 4 + 1] = an.y;
          arr[c * 4 + 2] = p.sx;
          arr[c * 4 + 3] = p.sy;
          this.segCount[bucket] = c + 1;
        }
      }
    }

    // 4) desenha as linhas: um traço por cor e nível. Mistura normal de propósito: medido, a
    //    luz somada ('lighter') nas linhas quase dobrava o custo do quadro, e linhas fracas sobre
    //    fundo quase preto ficam praticamente iguais nos dois modos.
    ctx.globalAlpha = master;
    for (let b = 0; b < 2 * BUCKETS; b++) {
      const c = this.segCount[b];
      if (!c) continue;
      const level = b % BUCKETS;
      ctx.strokeStyle = this.styles[b < BUCKETS ? 0 : 1][level];
      ctx.lineWidth = 0.5 + level * 0.26;
      ctx.beginPath();
      const arr = this.seg[b];
      for (let s = 0; s < c; s++) {
        ctx.moveTo(arr[s * 4], arr[s * 4 + 1]);
        ctx.lineTo(arr[s * 4 + 2], arr[s * 4 + 3]);
      }
      ctx.stroke();
    }

    // 5) nós, contas e reflexos em luz somada: as luzes que se cruzam ficam mais fortes
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < n; i++) {
      const p = nodes[i];
      if (!p.vis) continue;
      const pulse = 0.7 + Math.sin(t * 2.2 + p.ph) * 0.3;
      const R = (2 + p.near * 9) * (p.hub ? 1.2 : 0.68) * 3.2;
      ctx.globalAlpha = master * p.fade * pulse;
      ctx.drawImage(this.glow[p.col], p.sx - R, p.sy - R, R * 2, R * 2);
      if (p.hub && p.near > 0.42) {
        const F = R * 1.35 * pulse;
        ctx.globalAlpha = master * p.fade * p.near * 0.8;
        ctx.drawImage(this.flare[p.col], p.sx - F, p.sy - F, F * 2, F * 2);
      }
    }
    for (let k = 0; k < beads; k++) {
      const r = beadA[k * 4 + 2];
      ctx.globalAlpha = master * Math.min(1, beadA[k * 4 + 3] * 2.2);
      ctx.drawImage(this.bead[0], beadA[k * 4] - r, beadA[k * 4 + 1] - r, r * 2, r * 2);
    }
    if (anchors) {
      for (let ai = 0; ai < anchors.length; ai++) {
        const an = anchors[ai];
        if (an.y < -120 || an.y > H + 120) continue;
        const pulse = 0.75 + Math.sin(t * 2 + ai) * 0.25;
        const R = (an.open ? 34 : 24) * pulse;
        ctx.globalAlpha = master;
        ctx.drawImage(this.glow[an.color], an.x - R, an.y - R, R * 2, R * 2);
        const F = R * 1.6;
        ctx.globalAlpha = master * 0.7;
        ctx.drawImage(this.flare[an.color], an.x - F, an.y - F, F * 2, F * 2);
      }
    }
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
  }

  private loop = (now: number) => {
    this.raf = requestAnimationFrame(this.loop);
    const tier = TIERS[this.tier];
    const interval = 1000 / tier.fps;
    if (this.lastDraw && now - this.lastDraw < interval - 1.5) return;
    const gap = this.lastDraw ? now - this.lastDraw : interval;
    this.lastDraw = now;
    const dt = this.lastTime ? Math.min(0.05, (now - this.lastTime) / 1000) : 0;
    this.lastTime = now;

    const t0 = performance.now();
    this.draw(dt);
    this.monitor(performance.now() - t0, gap, interval, now);
  };

  /** Qualidade automática: se o quadro custa caro ou os quadros atrasam, desce um nível. */
  private monitor(cost: number, gap: number, interval: number, now: number) {
    this.perfFrames++;
    this.perfCost += cost;
    this.perfGap += gap;
    if (this.perfFrames < 90) return;
    const avgCost = this.perfCost / this.perfFrames;
    const avgGap = this.perfGap / this.perfFrames;
    this.perfFrames = this.perfCost = this.perfGap = 0;
    const slow = avgCost > 9 || avgGap > interval * 1.6;
    if (slow && this.tier < TIERS.length - 1 && now - this.lastDowngrade > 3000) {
      this.tier++;
      this.lastDowngrade = now;
      this.resize();
    }
  }

  /* ---------------- ciclo de vida ---------------- */

  start() {
    if (this.reduced) {
      this.draw(0);
      return;
    }
    if (this.running) return;
    this.running = true;
    this.lastTime = 0;
    this.lastDraw = 0;
    this.raf = requestAnimationFrame(this.loop);
  }

  stop() {
    this.running = false;
    cancelAnimationFrame(this.raf);
  }

  destroy() {
    this.stop();
    window.removeEventListener('resize', this.onResize);
    window.removeEventListener('pointermove', this.onPointer);
  }
}
