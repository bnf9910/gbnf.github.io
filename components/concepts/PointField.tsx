'use client';

import { useEffect, useRef } from 'react';

const COLS = 170;
const ROWS = 96;

const VERT = `
attribute vec2 a_uv;
attribute vec3 a_seed;
uniform float u_time;
uniform float u_order;
uniform float u_aspect;
uniform vec2 u_mouse;
uniform float u_dpr;
varying float v_height;
varying float v_alpha;

void main() {
  // Ordered state: a moving surface.
  vec3 grid = vec3(a_uv.x * 2.3, 0.0, a_uv.y * 1.5);
  float w = sin(grid.x * 2.1 + u_time * 0.5) * 0.5
          + sin(grid.z * 3.3 - u_time * 0.35) * 0.3
          + sin((grid.x + grid.z) * 1.4 + u_time * 0.22) * 0.4;
  grid.y = w * 0.24;

  // Scattered state: a loose cloud.
  vec3 cloud = (a_seed - 0.5) * vec3(4.8, 2.8, 3.6);
  cloud.x += sin(u_time * 0.6 + a_seed.y * 20.0) * 0.08;
  cloud.y += cos(u_time * 0.5 + a_seed.x * 20.0) * 0.08;

  // Each point settles at a slightly different moment.
  float k = clamp(u_order * 1.5 - a_seed.z * 0.5, 0.0, 1.0);
  k = k * k * (3.0 - 2.0 * k);
  vec3 p = mix(cloud, grid, k);

  // Camera.
  float ay = 0.38 + u_mouse.x * 0.14 + u_time * 0.015;
  float ax = 0.6 + u_mouse.y * 0.07;
  float cy = cos(ay); float sy = sin(ay);
  p = vec3(p.x * cy - p.z * sy, p.y, p.x * sy + p.z * cy);
  float cx = cos(ax); float sx = sin(ax);
  p = vec3(p.x, p.y * cx - p.z * sx, p.y * sx + p.z * cx);
  p.z += 2.75;
  p.y += 0.34;

  float focal = 1.9;
  gl_Position = vec4(p.x * focal / u_aspect, p.y * focal, 0.0, p.z);
  gl_PointSize = u_dpr * (2.6 + 4.4 * k * max(w, 0.0)) * 2.4 / p.z;
  v_height = w * k;
  v_alpha = clamp(2.1 - p.z * 0.36, 0.22, 1.0) * mix(0.6, 1.0, k);
}`;

const FRAG = `
precision mediump float;
uniform vec3 u_base;
uniform vec3 u_accent;
varying float v_height;
varying float v_alpha;

void main() {
  float d = length(gl_PointCoord - 0.5);
  if (d > 0.5) discard;
  float t = smoothstep(0.2, 0.8, v_height);
  gl_FragColor = vec4(mix(u_base, u_accent, t), v_alpha * smoothstep(0.5, 0.25, d));
}`;

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)!;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return shader;
}

/**
 * A field of points that starts scattered and settles into an ordered surface.
 * The "order" readout shows the real progress value driving the animation.
 */
export function PointField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const readoutRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext('webgl', { antialias: false, alpha: true, premultipliedAlpha: false });
    if (!gl) {
      canvas.parentElement?.classList.add('no-gl');
      return;
    }

    const program = gl.createProgram()!;
    gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERT));
    gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      canvas.parentElement?.classList.add('no-gl');
      return;
    }
    gl.useProgram(program);

    // Geometry: one point per grid cell, each with three random numbers.
    const count = COLS * ROWS;
    const data = new Float32Array(count * 5);
    let seed = 20261219;
    const rnd = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };
    for (let r = 0, i = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++, i += 5) {
        data[i] = (c / (COLS - 1)) * 2 - 1;
        data[i + 1] = (r / (ROWS - 1)) * 2 - 1;
        data[i + 2] = rnd();
        data[i + 3] = rnd();
        data[i + 4] = rnd();
      }
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    const aUv = gl.getAttribLocation(program, 'a_uv');
    const aSeed = gl.getAttribLocation(program, 'a_seed');
    gl.enableVertexAttribArray(aUv);
    gl.vertexAttribPointer(aUv, 2, gl.FLOAT, false, 20, 0);
    gl.enableVertexAttribArray(aSeed);
    gl.vertexAttribPointer(aSeed, 3, gl.FLOAT, false, 20, 8);

    const uni = (name: string) => gl.getUniformLocation(program, name);
    const uTime = uni('u_time');
    const uOrder = uni('u_order');
    const uAspect = uni('u_aspect');
    const uMouse = uni('u_mouse');
    const uDpr = uni('u_dpr');
    gl.uniform3f(uni('u_base'), 0.86, 0.85, 0.81);
    gl.uniform3f(uni('u_accent'), 1.0, 0.68, 0.1);

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
    gl.clearColor(0, 0, 0, 0);

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let dpr = 1;
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform1f(uAspect, w / Math.max(h, 1));
      gl.uniform1f(uDpr, dpr);
    };
    resize();

    let mx = 0;
    let my = 0;
    let tx = 0;
    let ty = 0;
    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth) * 2 - 1;
      ty = (e.clientY / window.innerHeight) * 2 - 1;
    };

    let raf = 0;
    let visible = true;
    const start = performance.now();
    const draw = (now: number) => {
      const t = (now - start) / 1000;
      const raw = reduce ? 1 : Math.min(Math.max((t - 0.5) / 3.4, 0), 1);
      const order = raw * raw * (3 - 2 * raw);
      mx += (tx - mx) * 0.05;
      my += (ty - my) * 0.05;
      gl.uniform1f(uTime, reduce ? 0 : t);
      gl.uniform1f(uOrder, order);
      gl.uniform2f(uMouse, mx, my);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.POINTS, 0, count);
      if (readoutRef.current) readoutRef.current.textContent = order.toFixed(2);
      if (!reduce && visible) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    // Stop drawing while the hero is off screen.
    const io = new IntersectionObserver(([entry]) => {
      const was = visible;
      visible = entry.isIntersecting;
      if (visible && !was && !reduce) raf = requestAnimationFrame(draw);
    });
    io.observe(canvas);

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="fld-canvas" aria-hidden="true" />
      <p className="fld-hud tr" aria-hidden="true">
        order <span ref={readoutRef}>0.00</span>
      </p>
      <p className="fld-hud tl" aria-hidden="true">
        {COLS} × {ROWS} points
      </p>
    </>
  );
}
