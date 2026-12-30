import React, { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

const BLACK = "#070707";

const strokeBase = {
  fill: "none",
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

function ZigArrow({ className, style }) {
  return (
    <motion.svg className={className} viewBox="0 0 180 180" aria-hidden="true" style={style}>
      <path
        d="M25 18 105 62 55 71 132 145 154 91 174 171 96 151"
        style={{ ...strokeBase, stroke: "currentColor", strokeWidth: 8 }}
      />
    </motion.svg>
  );
}

function Clover({ className, style }) {
  return (
    <motion.svg className={className} viewBox="0 0 220 220" aria-hidden="true" style={style}>
      <path
        d="M119 102 C141 20 209 21 201 91 C273 93 259 171 188 160 C194 236 105 219 125 154 C60 197 18 124 87 112 C27 64 80 -12 119 102 Z"
        style={{ ...strokeBase, stroke: "currentColor", strokeWidth: 7.5 }}
      />
    </motion.svg>
  );
}

function SLoop({ className, style }) {
  return (
    <motion.svg className={className} viewBox="0 0 180 180" aria-hidden="true" style={style}>
      <path
        d="M1 71 C6 18 72 17 56 76 C42 129 96 164 132 128 C177 85 105 31 145 2"
        style={{ ...strokeBase, stroke: "currentColor", strokeWidth: 7 }}
      />
    </motion.svg>
  );
}

function Burst({ className, style }) {
  return (
    <motion.svg className={className} viewBox="0 0 100 100" aria-hidden="true" style={style}>
      <g style={{ ...strokeBase, stroke: "currentColor", strokeWidth: 6.5 }}>
        <line x1="50" y1="8" x2="50" y2="92" />
        <line x1="8" y1="50" x2="92" y2="50" />
        <line x1="18" y1="18" x2="82" y2="82" />
        <line x1="82" y1="18" x2="18" y2="82" />
      </g>
    </motion.svg>
  );
}

function Spark({ className, style }) {
  return (
    <motion.svg className={className} viewBox="0 0 180 180" aria-hidden="true" style={style}>
      <path
        d="M90 14 L104 66 L156 66 L114 98 L130 150 L90 120 L50 150 L66 98 L24 66 L76 66 Z"
        style={{ ...strokeBase, stroke: "currentColor", strokeWidth: 7 }}
      />
    </motion.svg>
  );
}

function Underline({ style }) {
  return (
    <motion.svg className="mx-auto mt-2 block h-[18px] w-40" viewBox="0 0 160 18" aria-hidden="true" style={style}>
      <path d="M4 10 Q80 14 148 9" stroke="currentColor" strokeWidth="4.5" fill="none" strokeLinecap="round" />
      <circle cx="154" cy="9" r="4" fill="currentColor" />
    </motion.svg>
  );
}

export function ObviousSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.35 });
  const backgroundColor = useTransform(progress, [0, 0.32, 0.58], ["#111111", "#111111", "#42499b"]);
  const blueOpacity = useTransform(progress, [0.45, 0.62], [0, 1]);
  const darkOnlyOpacity = useTransform(progress, [0.34, 0.44], [1, 0]);
  const purpleDoodleOpacity = useTransform(progress, [0, 0.5, 1], [1, 0.74, 0.54]);
  const doodleDrift = useTransform(progress, [0, 1], ["0px", "-18px"]);

  return (
    <section ref={ref} data-page-bg="#111111" className="relative h-[158vh] bg-[#111111]">
      <motion.div
        className="sticky top-0 h-screen max-[560px]:h-svh overflow-hidden"
        style={{ backgroundColor }}
      >
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{
            opacity: darkOnlyOpacity,
            background: "radial-gradient(circle at 50% 52%, rgba(255,255,255,0.015), transparent 32%)",
          }}
        />

        <motion.div style={{ y: doodleDrift }}>
          <ZigArrow
            className="absolute left-[23%] top-[7%] z-1 w-[176px] max-[760px]:left-[8%] max-[760px]:top-[11%] max-[760px]:w-[118px] text-[#a783ca]"
            style={{
              rotate: useTransform(progress, [0, 1], [0, -8]),
              opacity: purpleDoodleOpacity,
            }}
          />
          <Clover
            className="absolute right-[-2%] top-[19%] z-1 w-[250px] max-[760px]:right-[-30%] max-[760px]:top-[30%] max-[760px]:w-[190px] text-[#a783ca]"
            style={{
              scale: useTransform(progress, [0, 1], [1, 1.05]),
              opacity: purpleDoodleOpacity,
            }}
          />
          <SLoop
            className="absolute left-[-3%] top-[63%] z-1 w-[215px] max-[760px]:left-[-24%] max-[760px]:top-[72%] max-[760px]:w-[164px] text-[#a783ca]"
            style={{
              opacity: purpleDoodleOpacity,
            }}
          />
        </motion.div>

        <motion.div className="absolute inset-0 pointer-events-none" style={{ opacity: blueOpacity }}>
          <Burst className="absolute left-[9%] top-[14%] w-[76px] max-[760px]:left-[8%] max-[760px]:top-[18%] max-[760px]:w-[54px] text-black" />
          <svg className="absolute left-[14%] top-[24%] w-[34px] max-[760px]:left-[18%] max-[760px]:top-[28%] max-[760px]:w-[24px]" viewBox="0 0 40 40" aria-hidden="true">
            <path d="M20 2 L24 16 L38 20 L24 24 L20 38 L16 24 L2 20 L16 16 Z" fill={BLACK} />
          </svg>
          <Spark
            className="absolute left-1/2 top-[53%] w-[92px] -translate-x-1/2 max-[760px]:top-[56%] max-[760px]:w-[70px] text-black"
            style={{ rotate: useTransform(progress, [0.55, 1], [-6, 5]) }}
          />
          <motion.svg
            className="absolute right-[26%] top-[10%] w-[132px] opacity-35 max-[760px]:right-[8%] max-[760px]:top-[9%] max-[760px]:w-[86px]"
            viewBox="0 0 160 90"
            aria-hidden="true"
            style={{ color: BLACK, rotate: useTransform(progress, [0.5, 1], [-8, 5]) }}
          >
            <path
              d="M10 62 C20 8 75 2 83 31 C87 48 52 42 59 19 C65 0 119 3 146 34"
              style={{ ...strokeBase, stroke: "currentColor", strokeWidth: 6 }}
            />
          </motion.svg>
        </motion.div>

        <motion.div
          className="absolute left-1/2 top-[48%] z-3 h-[108px] w-[min(760px,92vw)] -translate-x-1/2 -translate-y-1/2 text-center max-[760px]:top-[46%]"
        >
          <motion.p
            className="absolute inset-x-0 top-0 m-0 text-[19px] font-black tracking-[10px] text-[#020202] max-[760px]:text-[14px] max-[760px]:tracking-[5px]"
            style={{ opacity: blueOpacity }}
          >
            NOT EVERYTHING IS
          </motion.p>
          <h2 className="absolute inset-x-0 top-[48px] m-0 text-[21px] font-extrabold tracking-[10px] text-[#b494d4] max-[760px]:top-[42px] max-[760px]:text-[14px] max-[760px]:tracking-[5px]">
            MEANT TO BE OBVIOUS
          </h2>
          <motion.div className="absolute inset-x-0 top-[76px] max-[760px]:top-[64px]" style={{ opacity: blueOpacity }}>
            <Underline style={{ color: BLACK }} />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
