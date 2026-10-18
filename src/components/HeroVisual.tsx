import React, { useEffect, useRef, useState } from 'react';

/* Imagem do hero animada em WebGL: os metais ondulam como metal líquido (o rosto fica parado),
 * um reflexo de luz atravessa o cromado, as linhas ciano pulsam e, com o mouse, os metais se
 * deslocam mais que o rosto (profundidade). Sem WebGL ou com "reduzir movimento", mostra a imagem parada. */

const VERT = `
attribute vec2 aPos;
uniform float uTop;
varying vec2 vUv;
void main() {
  // origem no canto superior esquerdo; uTop corta o topo da imagem (versão celular)
  vUv = vec2((aPos.x + 1.0) * 0.5, uTop + (1.0 - (aPos.y + 1.0) * 0.5) * (1.0 - uTop));
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

const FRAG = `
precision mediump float;
varying vec2 vUv;
uniform sampler2D uTex;
uniform float uTime;
uniform vec2 uMouse;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) { return 0.6 * noise(p) + 0.4 * noise(p * 2.03 + 1.7); }

void main() {
  vec2 uv = vUv;

  // máscara: 0 no rosto (elipse da cabeça, centro 455x440 e raios 250x330 na imagem de 1260x792),
  // 1 nos metais em volta
  float d = length((uv - vec2(0.361, 0.556)) / vec2(0.198, 0.417));
  float flow = smoothstep(0.95, 1.4, d);

  // metal líquido: deslocamento suave por ruído que escorre com o tempo
  float t = uTime * 0.2;
  vec2 q = uv * vec2(5.9, 3.7);
  vec2 warp = vec2(fbm(q + vec2(t, -t * 0.6)), fbm(q + vec2(-t * 0.7, t) + 4.3)) - 0.5;
  vec2 disp = warp * 0.017 * flow;

  // profundidade: os metais acompanham o mouse mais que o rosto
  vec2 par = uMouse * (0.003 + 0.009 * flow) * vec2(1.0, 0.6);

  vec3 col = texture2D(uTex, uv + disp + par).rgb;
  float lum = dot(col, vec3(0.299, 0.587, 0.114));

  // reflexo: faixa diagonal que passa a cada 7 s, só onde o metal é claro
  float cycle = mod(uTime, 7.0) / 7.0;
  float s = uv.x * 0.75 - uv.y * 0.45;
  float c = mix(-0.6, 1.2, cycle * 1.6);
  float band = exp(-pow((s - c) / 0.08, 2.0));
  col += band * smoothstep(0.15, 0.65, lum) * 0.55 * vec3(0.85, 1.0, 1.0);

  // energia: linhas ciano pulsam
  float cyan = smoothstep(0.12, 0.4, min(col.g, col.b) - col.r);
  float pulse = 0.5 + 0.5 * sin(uTime * 1.4);
  col += cyan * pulse * 0.2 * vec3(0.2, 0.95, 1.0);

  gl_FragColor = vec4(col, 1.0);
}`;

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const sh = gl.createShader(type);
  if (!sh) return null;
  gl.shaderSource(sh, source);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    console.warn('HeroVisual: shader', gl.getShaderInfoLog(sh));
    return null;
  }
  return sh;
}

const prefersReduced = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

interface HeroVisualProps {
  src: string;
  className?: string;
  style?: React.CSSProperties;
  /** Fração do topo da imagem que fica de fora (0 = imagem inteira). */
  cropTop?: number;
}

export const HeroVisual: React.FC<HeroVisualProps> = ({ src, className = '', style, cropTop = 0 }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [fallback, setFallback] = useState(prefersReduced);

  useEffect(() => {
    if (fallback) return;
    const canvas = canvasRef.current;
    const gl = canvas?.getContext('webgl', { antialias: false, premultipliedAlpha: false });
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
      setFallback(true);
      return;
    }
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(prog, 'aPos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(prog, 'uTime');
    const uMouse = gl.getUniformLocation(prog, 'uMouse');
    gl.uniform1f(gl.getUniformLocation(prog, 'uTop'), cropTop);
    gl.uniform1i(gl.getUniformLocation(prog, 'uTex'), 0);

    const tex = gl.createTexture();
    let ready = false;
    const img = new Image();
    img.onload = () => {
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
      ready = true;
    };
    img.onerror = () => setFallback(true);
    img.src = src;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    // mouse em -1..1; em telas de toque, um balanço automático leve
    const target = { x: 0, y: 0 };
    const mouse = { x: 0, y: 0 };
    const hasHover = window.matchMedia('(hover: hover)').matches;
    const onMove = (e: PointerEvent) => {
      target.x = (e.clientX / window.innerWidth) * 2 - 1;
      target.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    if (hasHover) window.addEventListener('pointermove', onMove, { passive: true });

    // só anima com o hero visível e a aba aberta
    let visible = true;
    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    io.observe(canvas);

    let raf = 0;
    const start = performance.now();
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!ready || !visible || document.hidden) return;
      const t = (now - start) / 1000;
      if (!hasHover) {
        target.x = Math.sin(t * 0.35) * 0.5;
        target.y = Math.cos(t * 0.27) * 0.35;
      }
      mouse.x += (target.x - mouse.x) * 0.05;
      mouse.y += (target.y - mouse.y) * 0.05;
      gl.uniform1f(uTime, t);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };
    raf = requestAnimationFrame(frame);

    // Limpa só os recursos: o canvas devolve sempre o mesmo contexto, então perdê-lo
    // (loseContext) quebraria a próxima montagem (o StrictMode monta duas vezes no dev).
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
      img.onload = null;
      gl.deleteTexture(tex);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [src, cropTop, fallback]);

  if (fallback) {
    return <img src={src} alt="" className={`${className} ${cropTop ? 'object-cover object-bottom' : ''}`} style={style} />;
  }
  return <canvas ref={canvasRef} aria-hidden="true" className={className} style={style} />;
};
