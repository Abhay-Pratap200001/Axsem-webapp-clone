import { useEffect, useRef } from "react";
import { Mesh, Program, Renderer, Triangle } from "ogl";
import { prefersReducedMotion } from "../../lib/prefersReducedMotion.js";
import { isLite } from "../../lib/lite.js";

const vertex = `attribute vec2 position; attribute vec2 uv; varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position, 0.0, 1.0); }`;
const fragment = `precision mediump float; uniform float uTime; varying vec2 vUv;
void main(){
  float t = uTime * 0.25;
  float a = smoothstep(0.75, 0.0, distance(vUv, vec2(0.22 + 0.14*sin(t), 0.72 + 0.10*cos(t*1.3))));
  float b = smoothstep(0.70, 0.0, distance(vUv, vec2(0.80 + 0.12*cos(t*0.8), 0.60 + 0.16*sin(t))));
  float c = smoothstep(0.65, 0.0, distance(vUv, vec2(0.52 + 0.22*sin(t*0.6), 0.12 + 0.08*cos(t))));
  vec3 col = vec3(0.94,0.35,0.16)*a + vec3(0.42,0.25,0.63)*b + vec3(0.24,0.24,0.62)*c;
  float alpha = clamp(a + b + c, 0.0, 0.85);
  gl_FragColor = vec4(col, alpha);
}`;

/** Slow gradient glow. Static CSS behind it covers reduced motion and missing WebGL. */
export default function Aurora() {
  const host = useRef(null);

  useEffect(() => {
    const el = host.current;
    if (prefersReducedMotion() || isLite()) return;
    let renderer;
    try {
      // Half resolution is enough for a soft blur and keeps phones cool.
      renderer = new Renderer({ alpha: true, dpr: 0.5 });
    } catch {
      return;
    }
    const { gl } = renderer;
    if (!gl) return;
    const program = new Program(gl, { vertex, fragment, uniforms: { uTime: { value: 0 } }, transparent: true });
    const mesh = new Mesh(gl, { geometry: new Triangle(gl), program });
    Object.assign(gl.canvas.style, { width: "100%", height: "100%" });
    el.appendChild(gl.canvas);

    const resize = () => {
      renderer.setSize(el.clientWidth, el.clientHeight);
      Object.assign(gl.canvas.style, { width: "100%", height: "100%" });
    };
    const sizeObserver = new ResizeObserver(resize);
    sizeObserver.observe(el);

    let frame = 0;
    const loop = (time) => {
      program.uniforms.uTime.value = time / 1000;
      renderer.render({ scene: mesh });
      frame = requestAnimationFrame(loop);
    };
    const viewObserver = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(loop);
    });
    viewObserver.observe(el);

    return () => {
      cancelAnimationFrame(frame);
      sizeObserver.disconnect();
      viewObserver.disconnect();
      gl.canvas.remove();
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, []);

  return <div ref={host} aria-hidden className={`pointer-events-none absolute inset-0 ${isLite() ? "aurora-still" : ""}`} />;
}
