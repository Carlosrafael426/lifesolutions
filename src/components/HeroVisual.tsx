import React, { useEffect, useRef, useState } from 'react';

/* Rosto do hero em 3D: um mapa de profundidade (gerado com o modelo Depth Anything a partir da
 * própria imagem, ver scripts/gerar-profundidade.mjs) vira o relevo de uma malha. Para o giro, o
 * relevo é bem suavizado (uma "cúpula"), então a cabeça gira inteira, como um objeto rígido, sem
 * ondular os detalhes do rosto. Ela gira devagar em torno do próprio centro, acompanha o mouse e o
 * brilho do cromado muda conforme vira; as bordas da imagem ficam paradas.
 * Sem WebGL ou com "reduzir movimento", mostra a imagem parada. */

const VERT = `
attribute vec2 aUv;
attribute float aDepth; // profundidade bem suavizada (0 = longe, 1 = perto): a cabeça vira uma
                        // "cúpula" lisa e gira inteira, sem ondular os detalhes do rosto
uniform mediump mat3 uRot; // mesma precisão do shader de pixels (senão o link falha)
uniform vec3 uPivot;
uniform vec2 uHead;  // centro da elipse que gira (uv da imagem)
uniform vec2 uHeadR; // raios da elipse
uniform float uAspect;
uniform float uTop;
uniform float uRef;
uniform float uStrength;
uniform float uDist;
varying vec2 vUv;
varying float vW;
void main() {
  // posição do ponto na imagem original (unidades em que a altura vale 2)
  vec2 q = vec2((aUv.x * 2.0 - 1.0) * uAspect, 1.0 - (aUv.y - uTop) / (1.0 - uTop) * 2.0);

  // relevo: o fundo gira "colado" à cabeça (nunca atrás dela), senão ele vai para o lado oposto
  float z = (max(aDepth, 0.76) - uRef) * uStrength;
  // compensa a perspectiva: parado, cada ponto cai exatamente onde está na imagem original
  vec3 p = vec3(q * (uDist - z) / uDist, z);
  vec3 r = uRot * (p - uPivot) + uPivot;
  vec2 turned = r.xy * uDist / (uDist - r.z);

  // o que gira: uma elipse grande em volta da cabeça. A acomodação entre a parte que gira e a
  // parada fica longe do rosto, sobre o fundo escuro, onde não aparece.
  float w = 1.0 - smoothstep(0.55, 1.0, length((aUv - uHead) / uHeadR));
  // nas bordas da imagem o movimento some, para os metais não descolarem da borda
  vec2 e = vec2(aUv.x, (aUv.y - uTop) / (1.0 - uTop));
  w *= smoothstep(0.0, 0.14, e.x) * smoothstep(1.0, 0.86, e.x) * smoothstep(0.0, 0.1, e.y) * smoothstep(1.0, 0.88, e.y);

  // a mistura é feita na tela, sem distorção de perspectiva
  vec2 screen = mix(q, turned, w);

  vUv = aUv;
  vW = w;
  gl_Position = vec4(screen.x / uAspect, screen.y, -r.z * w * 0.1, 1.0);
}`;

const FRAG = `
precision mediump float;
varying vec2 vUv;
varying float vW;
uniform sampler2D uTex;
uniform sampler2D uDepth;
uniform vec2 uTexel;
uniform mat3 uRot;
uniform float uTime;
uniform float uYaw;

const vec3 L = vec3(-0.45, 0.55, 0.70);

float shade(vec3 n) {
  float diff = max(dot(n, L), 0.0);
  float spec = pow(max(dot(reflect(-L, n), vec3(0.0, 0.0, 1.0)), 0.0), 18.0);
  return diff * 0.28 + spec * 0.55;
}

void main() {
  vec2 uv = clamp(vUv, 0.0, 1.0);
  vec3 col = texture2D(uTex, uv).rgb;
  float lum = dot(col, vec3(0.299, 0.587, 0.114));

  // normal do relevo: a luz muda conforme a cabeça vira (na pose neutra a imagem fica igual)
  // (amostras afastadas e em cruz dupla para não aparecer o degrau do mapa de 8 bits)
  vec2 ex = vec2(uTexel.x * 3.0, 0.0);
  vec2 ey = vec2(0.0, uTexel.y * 3.0);
  float dx = texture2D(uDepth, uv + ex).r - texture2D(uDepth, uv - ex).r
           + 0.5 * (texture2D(uDepth, uv + ex * 2.0).r - texture2D(uDepth, uv - ex * 2.0).r);
  float dy = texture2D(uDepth, uv + ey).r - texture2D(uDepth, uv - ey).r
           + 0.5 * (texture2D(uDepth, uv + ey * 2.0).r - texture2D(uDepth, uv - ey * 2.0).r);
  vec3 n0 = normalize(vec3(-dx * 9.0, dy * 9.0, 1.0));
  vec3 n1 = normalize(uRot * n0);
  float metal = smoothstep(0.08, 0.5, lum);
  col += (shade(n1) - shade(n0)) * metal * vW * 0.7;

  // reflexo que atravessa o cromado a cada 7 s e acompanha o giro
  float cycle = mod(uTime, 7.0) / 7.0;
  float s = uv.x * 0.75 - uv.y * 0.45 + uYaw * 0.8;
  float band = exp(-pow((s - mix(-0.6, 1.2, cycle * 1.6)) / 0.08, 2.0));
  col += band * smoothstep(0.15, 0.65, lum) * 0.35 * vec3(0.85, 1.0, 1.0);

  // linhas ciano pulsam
  float cyan = smoothstep(0.12, 0.4, min(col.g, col.b) - col.r);
  col += cyan * (0.5 + 0.5 * sin(uTime * 1.4)) * 0.18 * vec3(0.2, 0.95, 1.0);

  gl_FragColor = vec4(col, 1.0);
}`;

// Ajustes do movimento (graus) e do relevo.
const YAW = 9;
const PITCH = 3.5;
const ROLL = 1.2;
const MOUSE_YAW = 6;
const MOUSE_PITCH = 3;
const STRENGTH = 1.7;
const DIST = 6; // distância da câmera: quanto maior, menos o rosto "incha" ao virar para a frente
const PIVOT = { u: 0.42, v: 0.45 }; // centro da cabeça na imagem
const HEAD = { u: 0.4, v: 0.5, ru: 0.36, rv: 0.62 }; // elipse que gira (cabeça + fundo escuro em volta)
const GRID = 220; // colunas da malha
const OVERSCAN = 0.04; // a malha passa um pouco da borda para o giro não mostrar vazio

const rad = (d: number) => (d * Math.PI) / 180;

/** Rotação Ry(yaw)·Rx(pitch)·Rz(roll), em coluna (formato do WebGL). */
function rotation(yaw: number, pitch: number, roll: number) {
  const [cy, sy, cx, sx, cz, sz] = [Math.cos(yaw), Math.sin(yaw), Math.cos(pitch), Math.sin(pitch), Math.cos(roll), Math.sin(roll)];
  const ry = [cy, 0, sy, 0, 1, 0, -sy, 0, cy];
  const rx = [1, 0, 0, 0, cx, -sx, 0, sx, cx];
  const rz = [cz, -sz, 0, sz, cz, 0, 0, 0, 1];
  const mul = (a: number[], b: number[]) =>
    Array.from({ length: 9 }, (_, i) => {
      const r = Math.floor(i / 3), c = i % 3;
      return a[r * 3] * b[c] + a[r * 3 + 1] * b[3 + c] + a[r * 3 + 2] * b[6 + c];
    });
  const m = mul(mul(ry, rx), rz); // linha a linha
  return new Float32Array([m[0], m[3], m[6], m[1], m[4], m[7], m[2], m[5], m[8]]);
}

/** Desfoque em caixa (duas passadas em cada eixo ≈ gaussiano). */
function blur(src: Float32Array, w: number, h: number, radius: number) {
  let a = src.slice();
  let b = new Float32Array(w * h);
  const pass = (from: Float32Array, to: Float32Array, horizontal: boolean) => {
    const len = horizontal ? w : h;
    const lines = horizontal ? h : w;
    for (let l = 0; l < lines; l++) {
      const at = (i: number) => (horizontal ? l * w + i : i * w + l);
      let sum = 0;
      for (let i = -radius; i <= radius; i++) sum += from[at(Math.min(Math.max(i, 0), len - 1))];
      for (let i = 0; i < len; i++) {
        to[at(i)] = sum / (radius * 2 + 1);
        sum += from[at(Math.min(i + radius + 1, len - 1))] - from[at(Math.max(i - radius, 0))];
      }
    }
  };
  for (let k = 0; k < 2; k++) {
    pass(a, b, true);
    pass(b, a, false);
  }
  b = a;
  return b;
}

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const sh = gl.createShader(type);
  if (!sh) return null;
  gl.shaderSource(sh, source);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    console.warn('HeroVisual: shader', gl.getShaderInfoLog(sh));
    gl.deleteShader(sh);
    return null;
  }
  return sh;
}

const loadImage = (src: string) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });

const prefersReduced = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

interface HeroVisualProps {
  src: string;
  depthSrc: string;
  className?: string;
  style?: React.CSSProperties;
  /** Fração do topo da imagem que fica de fora (0 = imagem inteira). */
  cropTop?: number;
}

export const HeroVisual: React.FC<HeroVisualProps> = ({ src, depthSrc, className = '', style, cropTop = 0 }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [fallback, setFallback] = useState(prefersReduced);

  useEffect(() => {
    if (fallback) return;
    const canvas = canvasRef.current;
    const gl = canvas?.getContext('webgl', { antialias: true, premultipliedAlpha: false });
    if (!canvas || !gl) {
      setFallback(true);
      return;
    }

    const vs = compile(gl, gl.VERTEX_SHADER, VERT);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
    const prog = gl.createProgram();
    if (!vs || !fs || !prog) {
      setFallback(true);
      return;
    }
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.warn('HeroVisual: link', gl.getProgramInfoLog(prog));
      setFallback(true);
      return;
    }
    gl.useProgram(prog);
    const u = (name: string) => gl.getUniformLocation(prog, name);

    let cancelled = false;
    let raf = 0;
    const buffers: WebGLBuffer[] = [];
    const textures: WebGLTexture[] = [];
    const cleanups: (() => void)[] = [];

    Promise.all([loadImage(src), loadImage(depthSrc)])
      .then(([img, depthImg]) => {
        if (cancelled) return;

        // profundidade na CPU (para o relevo da malha) e na GPU (para a luz)
        const dc = document.createElement('canvas');
        dc.width = depthImg.naturalWidth;
        dc.height = depthImg.naturalHeight;
        const ctx = dc.getContext('2d', { willReadFrequently: true });
        if (!ctx) throw new Error('2d');
        ctx.drawImage(depthImg, 0, 0);
        const W = dc.width, H = dc.height;
        const rgba = ctx.getImageData(0, 0, W, H).data;
        const sharpMap = new Float32Array(W * H);
        for (let i = 0; i < W * H; i++) sharpMap[i] = rgba[i * 4] / 255;
        // cúpula lisa para o giro (os detalhes finos fariam o rosto ondular)
        const shapeMap = blur(sharpMap, W, H, 9);
        const sampler = (map: Float32Array) => (x: number, y: number) => {
          const fx = Math.min(Math.max(x, 0), 1) * (W - 1);
          const fy = Math.min(Math.max(y, 0), 1) * (H - 1);
          const x0 = Math.floor(fx), y0 = Math.floor(fy);
          const x1 = Math.min(x0 + 1, W - 1), y1 = Math.min(y0 + 1, H - 1);
          const tx = fx - x0, ty = fy - y0;
          const p = (xx: number, yy: number) => map[yy * W + xx];
          return (p(x0, y0) * (1 - tx) + p(x1, y0) * tx) * (1 - ty) + (p(x0, y1) * (1 - tx) + p(x1, y1) * tx) * ty;
        };
        const depthAt = sampler(shapeMap);

        const aspect = img.naturalWidth / (img.naturalHeight * (1 - cropTop));
        const cols = GRID;
        const rows = Math.round(GRID / aspect);
        const uv = new Float32Array((cols + 1) * (rows + 1) * 2);
        const depth = new Float32Array((cols + 1) * (rows + 1));
        for (let r = 0, k = 0; r <= rows; r++) {
          for (let c = 0; c <= cols; c++, k++) {
            const uu = -OVERSCAN + (c / cols) * (1 + 2 * OVERSCAN);
            const vv = cropTop - OVERSCAN + (r / rows) * (1 - cropTop + 2 * OVERSCAN);
            uv[k * 2] = uu;
            uv[k * 2 + 1] = vv;
            depth[k] = depthAt(uu, vv);
          }
        }
        const idx = new Uint16Array(cols * rows * 6);
        for (let r = 0, i = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const a = r * (cols + 1) + c, b = a + 1, d = a + cols + 1, e = d + 1;
            idx.set([a, d, b, b, d, e], i);
            i += 6;
          }
        }

        const attrib = (name: string, data: Float32Array, size: number) => {
          const buf = gl.createBuffer()!;
          buffers.push(buf);
          gl.bindBuffer(gl.ARRAY_BUFFER, buf);
          gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
          const loc = gl.getAttribLocation(prog, name);
          gl.enableVertexAttribArray(loc);
          gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
        };
        attrib('aUv', uv, 2);
        attrib('aDepth', depth, 1);
        const ibuf = gl.createBuffer()!;
        buffers.push(ibuf);
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibuf);
        gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW);

        const texture = (unit: number, source: HTMLImageElement, format: number) => {
          const tex = gl.createTexture()!;
          textures.push(tex);
          gl.activeTexture(gl.TEXTURE0 + unit);
          gl.bindTexture(gl.TEXTURE_2D, tex);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
          gl.texImage2D(gl.TEXTURE_2D, 0, format, format, gl.UNSIGNED_BYTE, source);
        };
        texture(0, img, gl.RGB);
        texture(1, depthImg, gl.LUMINANCE);
        gl.uniform1i(u('uTex'), 0);
        gl.uniform1i(u('uDepth'), 1);
        gl.uniform2f(u('uTexel'), 1 / depthImg.naturalWidth, 1 / depthImg.naturalHeight);

        const ref = depthAt(PIVOT.u, PIVOT.v);
        gl.uniform1f(u('uAspect'), aspect);
        gl.uniform1f(u('uTop'), cropTop);
        gl.uniform1f(u('uRef'), ref);
        gl.uniform1f(u('uStrength'), STRENGTH);
        gl.uniform1f(u('uDist'), DIST);
        gl.uniform2f(u('uHead'), HEAD.u, HEAD.v);
        gl.uniform2f(u('uHeadR'), HEAD.ru, HEAD.rv);
        gl.uniform3f(u('uPivot'), (PIVOT.u * 2 - 1) * aspect, 1 - ((PIVOT.v - cropTop) / (1 - cropTop)) * 2, 0);
        gl.enable(gl.DEPTH_TEST);
        gl.depthFunc(gl.LEQUAL);
        gl.clearColor(0, 0, 0, 0);

        const uRot = u('uRot');
        const uTime = u('uTime');
        const uYaw = u('uYaw');

        const resize = () => {
          const dpr = Math.min(window.devicePixelRatio || 1, 2);
          canvas.width = Math.round(canvas.clientWidth * dpr);
          canvas.height = Math.round(canvas.clientHeight * dpr);
          gl.viewport(0, 0, canvas.width, canvas.height);
        };
        const ro = new ResizeObserver(resize);
        ro.observe(canvas);
        resize();
        cleanups.push(() => ro.disconnect());

        // mouse em -1..1 (só em telas com mouse)
        const target = { x: 0, y: 0 };
        const mouse = { x: 0, y: 0 };
        const onMove = (e: PointerEvent) => {
          target.x = (e.clientX / window.innerWidth) * 2 - 1;
          target.y = (e.clientY / window.innerHeight) * 2 - 1;
        };
        if (window.matchMedia('(hover: hover)').matches) {
          window.addEventListener('pointermove', onMove, { passive: true });
          cleanups.push(() => window.removeEventListener('pointermove', onMove));
        }

        // só anima com o hero visível e a aba aberta
        let visible = true;
        const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
        io.observe(canvas);
        cleanups.push(() => io.disconnect());

        const start = performance.now();
        const frame = (now: number) => {
          raf = requestAnimationFrame(frame);
          if (!visible || document.hidden) return;
          const t = (now - start) / 1000;
          mouse.x += (target.x - mouse.x) * 0.04;
          mouse.y += (target.y - mouse.y) * 0.04;
          // a cabeça "olha em volta" devagar; o mouse soma um pouco
          const yaw = rad(YAW * Math.sin(t * 0.5) + MOUSE_YAW * mouse.x);
          const pitch = rad(PITCH * Math.sin(t * 0.37 + 1) + MOUSE_PITCH * mouse.y);
          const roll = rad(ROLL * Math.sin(t * 0.29));
          gl.uniformMatrix3fv(uRot, false, rotation(yaw, pitch, roll));
          gl.uniform1f(uTime, t);
          gl.uniform1f(uYaw, yaw);
          gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
          gl.drawElements(gl.TRIANGLES, idx.length, gl.UNSIGNED_SHORT, 0);
        };
        raf = requestAnimationFrame(frame);
      })
      .catch((err) => {
        console.warn('HeroVisual:', err);
        if (!cancelled) setFallback(true);
      });

    // Limpa só os recursos: o canvas devolve sempre o mesmo contexto, então perdê-lo
    // (loseContext) quebraria a próxima montagem (o StrictMode monta duas vezes no dev).
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      cleanups.forEach((fn) => fn());
      buffers.forEach((b) => gl.deleteBuffer(b));
      textures.forEach((t) => gl.deleteTexture(t));
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [src, depthSrc, cropTop, fallback]);

  if (fallback) {
    return <img src={src} alt="" className={`${className} ${cropTop ? 'object-cover object-bottom' : ''}`} style={style} />;
  }
  return <canvas ref={canvasRef} aria-hidden="true" className={className} style={style} />;
};
