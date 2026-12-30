import React from "react";
import { motion } from "framer-motion";

const SVG_STYLE = { fill: "none", stroke: "#b494d4", strokeWidth: 8, strokeLinecap: "round", strokeLinejoin: "round" };

export function Doodles({ muted = false, obvious = false }) {
  const fade = muted ? "opacity-[0.58]" : "";

  return (
    <>
      <motion.svg
        className={`absolute z-1 overflow-visible w-46.25 max-[560px]:w-32 left-[22%] max-[560px]:left-[6%] rotate-[5deg] ${obvious ? "top-[6%]" : "top-[48%]"} ${fade}`}
        viewBox="0 0 180 180"
        aria-hidden="true"
        style={SVG_STYLE}
        animate={{ rotate: [0, -5, 2, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      >
        <path d="M25 18 105 62 55 71 132 145 154 91 174 171 96 151" />
      </motion.svg>

      <motion.svg
        className={`absolute z-1 overflow-visible w-70 max-[560px]:w-52.5 right-[1.8%] max-[560px]:right-[-18%] ${obvious ? "top-[6%]" : "bottom-[-1%]"} ${fade}`}
        viewBox="0 0 220 220"
        aria-hidden="true"
        style={SVG_STYLE}
        animate={{ scale: [1, 1.04, 1] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      >
        <path d="M119 102 C141 20 209 21 201 91 C273 93 259 171 188 160 C194 236 105 219 125 154 C60 197 18 124 87 112 C27 64 80 -12 119 102 Z" />
      </motion.svg>

      <svg
        className={`absolute z-1 overflow-visible w-55 max-[560px]:w-42.5 left-[-2%] ${obvious ? "top-[34%]" : "bottom-[-3%]"} ${fade}`}
        viewBox="0 0 180 180"
        aria-hidden="true"
        style={SVG_STYLE}
      >
        <path d="M1 71 C6 18 72 17 56 76 C42 129 96 164 132 128 C177 85 105 31 145 2" />
      </svg>
    </>
  );
}
