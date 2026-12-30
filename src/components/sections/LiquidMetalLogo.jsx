import React, { useEffect, useRef } from "react";

const VERT = `
attribute vec2 a_pos;
void main() {
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const FRAG = `
precision highp float;
uniform float u_time;
uniform vec2 u_res;

/* ── Hash & noise ── */
float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i),               hash(i + vec2(1.0, 0.0)), f.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.52;
  mat2 rot = mat2( 0.8660,  0.5000,
                  -0.5000,  0.8660); /* 30-degree rotation per octave */
  for (int i = 0; i < 6; i++) {
    v += a * vnoise(p);
    p  = rot * p * 2.03;
    a *= 0.48;
  }
  return v;
}

/* ── Chrome / aluminium palette ── */
/* Maps a 0-1 noise value to the characteristic dark-bright-dark metal bands */
vec3 chrome(float t) {
  /* Three overlapping gaussian highlights simulating multiple light bounces */
  float h1 = exp(-pow((t - 0.40) / 0.13, 2.0));   /* main  */
  float h2 = exp(-pow((t - 0.74) / 0.10, 2.0));   /* secondary */
  float h3 = exp(-pow((t - 0.16) / 0.09, 2.0));   /* dim tertiary */

  vec3 shadow  = vec3(0.040, 0.045, 0.060);
  vec3 steel   = vec3(0.300, 0.325, 0.360);
  vec3 shine   = vec3(0.880, 0.920, 0.980);

  vec3 c = mix(shadow, steel, smoothstep(0.0, 0.55, t));
  c      = mix(c,      shine, h1 * 0.95 + h2 * 0.55 + h3 * 0.30);
  c      = mix(c,      shadow, smoothstep(0.86, 1.0, t));
  return c;
}

/* ── Thin-film iridescence ── */
vec3 iridescence(float phase) {
  return 0.5 + 0.5 * vec3(
    cos(phase),
    cos(phase + 2.094),
    cos(phase + 4.189)
  );
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_res;
  uv.y    = 1.0 - uv.y;

  float t = u_time * 0.20;

  /* ── Domain warping — two levels of FBM warp ── */
  vec2 p = uv * 3.2;

  vec2 q = vec2(
    fbm(p + vec2(t * 0.72, t * 0.43)),
    fbm(p + vec2(5.2, 1.3) + vec2(t * 0.38, t * 0.68))
  );

  vec2 r = vec2(
    fbm(p + 4.2 * q + vec2(1.7, 9.2) + vec2(t * 0.44, t * 0.32)),
    fbm(p + 4.2 * q + vec2(8.3, 2.8) + vec2(t * 0.27, t * 0.51))
  );

  float f = fbm(p + 4.5 * r + vec2(t * 0.17, t * 0.21));

  /* ── Metallic base colour ── */
  vec3 col = chrome(f);

  /* ── Chromatic iridescent shimmer at mid-tones ── */
  float iridMask = smoothstep(0.28, 0.55, f) * smoothstep(0.90, 0.55, f);
  float iridPhase = f * 9.0 + u_time * 1.2;
  col += 0.13 * iridMask * iridescence(iridPhase);

  /* ── Travelling specular streaks ── */
  vec2 c = uv - 0.5;

  /* Streak 1 — main bright slash, slow oscillation */
  float d1 = c.x *  0.845 - c.y * 0.535 - 0.30 * sin(u_time * 0.30);
  col += 0.70 * exp(-d1 * d1 * 58.0) * vec3(1.00, 1.00, 1.00);

  /* Streak 2 — secondary, different axis */
  float d2 = c.x * -0.500 + c.y * 0.866 + 0.22 * cos(u_time * 0.22 + 1.4);
  col += 0.40 * exp(-d2 * d2 * 40.0) * vec3(0.94, 0.97, 1.00);

  /* Streak 3 — soft horizontal drift */
  float d3 = c.y * 0.97 + c.x * 0.12 + 0.18 * sin(u_time * 0.15 + 3.0);
  col += 0.25 * exp(-d3 * d3 * 28.0) * vec3(0.90, 0.93, 1.00);

  /* ── Vignette (metallic depth) ── */
  float vig = 1.0 - dot(c, c) * 1.15;
  col *= max(0.25, vig);

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

export function LiquidMetalLogo() {
  const containerRef = useRef(null);
  const canvasRef    = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas    = canvasRef.current;
    if (!container || !canvas) return;

    const gl = canvas.getContext("webgl", { antialias: false, alpha: false })
            || canvas.getContext("experimental-webgl", { antialias: false, alpha: false });
    if (!gl) return;

    function makeShader(type, src) {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    }

    const prog = gl.createProgram();
    gl.attachShader(prog, makeShader(gl.VERTEX_SHADER,   VERT));
    gl.attachShader(prog, makeShader(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER,
      new Float32Array([-1,-1, 1,-1, -1,1,  1,-1, 1,1, -1,1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(prog, "a_pos");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(prog, "u_time");
    const uRes  = gl.getUniformLocation(prog, "u_res");

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let animId;

    const resize = () => {
      const w = container.offsetWidth;
      const h = container.offsetHeight;
      canvas.width  = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const t0 = performance.now();
    const render = () => {
      gl.uniform1f(uTime, (performance.now() - t0) * 0.001);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      animId = requestAnimationFrame(render);
    };
    render();

    return () => {
      cancelAnimationFrame(animId);
      ro.disconnect();
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
    };
  }, []);

  return (
    <div ref={containerRef} className="giant-logo" aria-hidden="true">
      <canvas
        ref={canvasRef}
        style={{ width: "100%", height: "100%", display: "block" }}
      />
    </div>
  );
}
