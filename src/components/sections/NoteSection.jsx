import React from "react";
import { motion } from "framer-motion";
import { assets } from "../../assets";
import { AnimatedInlineText, AnimatedText } from "../shared/AnimatedText";
import { LiquidMetalLogo } from "./LiquidMetalLogo";

export function NoteSection() {
  return (
    <section id="note" data-page-bg="#111111" className="relative min-h-screen max-[560px]:min-h-svh overflow-hidden bg-transparent grid place-items-center">
      <LiquidMetalLogo />
      <motion.div
        className="relative z-3 w-[min(582px,86vw)] min-h-60 grid grid-cols-[160px_1fr] max-[900px]:grid-cols-1 gap-5 items-center px-9 py-6.25 border border-[rgba(255,255,255,0.22)] rounded-[25px] bg-[rgba(24,24,24,0.55)] backdrop-blur-lg shadow-[inset_0_0_60px_rgba(255,255,255,0.06)]"
        initial={{ opacity: 0, scale: 0.92 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: false, amount: 0.4 }}
        transition={{ duration: 0.55 }}
      >
        <img
          src={assets.ayushi}
          alt=""
          className="w-40 h-47.5 object-cover border-18 border-white rounded-xl max-[900px]:mx-auto"
        />
        <div className="text-left max-[900px]:text-center">
          <p className="m-0 mb-3.5 text-[#6eef00] text-[12px] font-black">
            <span className="inline-block w-2.75 h-2.75 mr-1.75 rounded-full bg-[#6eef00]" />
            ONLINE
          </p>
          <AnimatedText
            as="h2"
            lines={["Have a project that is off menu?", "Just email me - we will figure it out."]}
            variant="drift"
            className="m-0 mb-4.5 text-white text-[28px] leading-[1.18]"
          />
          <a
            href="mailto:hello@rucollective.com"
            className="inline-flex items-center justify-center h-9.75 px-6.25 rounded-full text-[#030303] bg-[#030301] font-calligram text-[18px]"
          >
            <AnimatedInlineText text="Write to me" />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
