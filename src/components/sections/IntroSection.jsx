import React, { useEffect, useRef, useState } from "react";
import { assets } from "../../assets";
import { AnimatedText } from "../shared/AnimatedText";

const FADE_MS = 500;
const GRID_SIZE = 6;
const STAMP_RADIUS = 20;
const CROSS_ARM = 1.5;
const FILL_PROB = 0.44;
const RESTAMP_MS = 80;

function useCursorTrail(canvasRef, sectionRef) {
  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    const ctx = canvas.getContext("2d");
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const marks = new Map();
    let cursorPos = null;
    let lastStampTime = 0;
    let animId;

    const resize = () => {
      canvas.width = section.offsetWidth * ratio;
      canvas.height = section.offsetHeight * ratio;
      canvas.style.width = `${section.offsetWidth}px`;
      canvas.style.height = `${section.offsetHeight}px`;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(section);

    const cells = Math.ceil(STAMP_RADIUS / GRID_SIZE);

    const addMark = (gridX, gridY, now) => {
      const key = `${gridX}:${gridY}`;
      marks.set(key, { x: gridX * GRID_SIZE, y: gridY * GRID_SIZE, born: now });
      if (marks.size > 2400) marks.delete(marks.keys().next().value);
    };

    const stampCircle = (cx, cy, now) => {
      const centerX = Math.round(cx / GRID_SIZE);
      const centerY = Math.round(cy / GRID_SIZE);
      for (let dy = -cells; dy <= cells; dy++) {
        for (let dx = -cells; dx <= cells; dx++) {
          if ((dx * dx + dy * dy) / (cells * cells) > 1) continue;
          if (Math.random() > FILL_PROB) continue;
          addMark(centerX + dx, centerY + dy, now);
        }
      }
    };

    const drawCross = (mark, alpha) => {
      const { x, y } = mark;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = "#111111";
      ctx.lineWidth = 1;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(x - CROSS_ARM, y - CROSS_ARM);
      ctx.lineTo(x + CROSS_ARM, y + CROSS_ARM);
      ctx.moveTo(x + CROSS_ARM, y - CROSS_ARM);
      ctx.lineTo(x - CROSS_ARM, y + CROSS_ARM);
      ctx.stroke();
      ctx.restore();
    };

    const animate = () => {
      ctx.clearRect(0, 0, section.offsetWidth, section.offsetHeight);
      const now = performance.now();

      if (cursorPos && now - lastStampTime >= RESTAMP_MS) {
        stampCircle(cursorPos.x, cursorPos.y, now);
        lastStampTime = now;
      }

      for (const [key, mark] of marks) {
        const age = now - mark.born;
        if (age >= FADE_MS) { marks.delete(key); continue; }
        const life = age / FADE_MS;
        const alpha = life < 0.65 ? 0.9 : (1 - life) / 0.35 * 0.9;
        drawCross(mark, alpha);
      }

      animId = requestAnimationFrame(animate);
    };

    animate();

    const onMouseMove = (event) => {
      const rect = section.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      cursorPos = { x, y };
      const now = performance.now();
      stampCircle(x, y, now);
      lastStampTime = now;
    };

    const onMouseLeave = () => { cursorPos = null; };

    section.addEventListener("mousemove", onMouseMove);
    section.addEventListener("mouseleave", onMouseLeave);

    return () => {
      section.removeEventListener("mousemove", onMouseMove);
      section.removeEventListener("mouseleave", onMouseLeave);
      cancelAnimationFrame(animId);
      ro.disconnect();
    };
  }, [canvasRef, sectionRef]);
}

export function IntroSection() {
  const [revealed, setRevealed] = useState(false);
  const canvasRef = useRef(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const id = setTimeout(() => setRevealed(true), 2500);
    return () => clearTimeout(id);
  }, []);

  useCursorTrail(canvasRef, sectionRef);

  return (
    <section
      ref={sectionRef}
      id="top"
      data-page-bg="#f2f0e2"
      className={`${!revealed ? "intro-sky" : ""} relative min-h-screen max-[560px]:min-h-svh overflow-hidden grid place-items-center bg-[#f2f0e2] text-[#0b0b0b]`}
    >
      <video
        className="absolute inset-0 z-0 h-full w-full object-cover"
        src={assets.introVideo}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
      />
      <div className="absolute inset-0 z-1 bg-[rgba(242,240,226,0.1)] pointer-events-none" />
      <div className="grain z-2" />
      <div className="dot-field z-2" />
      <canvas ref={canvasRef} className="absolute inset-0 z-4 pointer-events-none" />

      <div
        className="absolute inset-0 opacity-[0.18] pointer-events-none z-3"
        style={{
          background:
            "linear-gradient(90deg,rgba(10,10,10,0.13),transparent 17%,transparent 83%,rgba(10,10,10,0.1)),radial-gradient(circle at 50% 48%,transparent 0 23%,rgba(0,0,0,0.1) 56%,transparent 76%)",
        }}
      />

      <img
        src={assets.introSheep}
        alt=""
        className="absolute left-1/2 top-[45%] z-5 w-[min(170px,vw)] -translate-x-1/2 -translate-y-1/2 select-none pointer-events-none"
      />

      <div className="relative z-6 text-center max-[560px]:mt-[12vh]">
        <AnimatedText
          as="h1"
          lines={["You could use a boring", "template or..."]}
          variant="mask"
          className="m-0 text-[#050505] font-jacquard text-[clamp(34px,3vw,54px)] max-[560px]:text-[31px] leading-[0.98]"
        />
        <span className="absolute right-[17%] top-[45%] w-[68px] h-[18px] border-t-4 border-b-4 border-[#fff238] rotate-[2deg]">
          <span className="absolute left-[8px] right-[6px] top-1 border-t-4 border-[#fff238]" />
        </span>
      </div>

      <p className="absolute left-[11.8%] max-[560px]:left-6 bottom-16.5 max-[560px]:bottom-21.5 z-7 m-0 text-[#e8671a] font-body text-[16px] italic leading-[1.2] drop-shadow-[0_1px_6px_rgba(0,0,0,0.45)]">
        Easy to follow the herd.<br />
        Harder to <strong className="text-[#f35549] not-italic font-extrabold">stand out.</strong>
      </p>
    </section>
  );
}
