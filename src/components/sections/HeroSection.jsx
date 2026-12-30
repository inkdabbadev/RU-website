import React from "react";
import { assets } from "../../assets";
import { AnimatedText } from "../shared/AnimatedText";

export function HeroSection() {
  return (
    <section
      className="relative min-h-screen max-[600px]:min-h-svh overflow-hidden bg-transparent flex flex-col items-center"
      id="collective"
      data-page-bg="#111111"
    >
      {/* Upper zone: eye + text centered like the Framer hero frame */}
      <div className="w-full min-h-screen max-[600px]:min-h-svh flex flex-col items-center -translate-y-[2vh] pt-[1vh] max-[900px]:pt-[1vh] max-[600px]:translate-y-0 max-[600px]:pt-[8vh]">
        <img
          src={assets.eye}
          alt=""
          aria-hidden="true"
          className="w-[min(800px,36vw)] max-[900px]:w-[62vw] max-[600px]:w-[88vw] pointer-events-none select-none"
        />
        <div className="text-center mt-[10px] max-[500px]:mt-[70px] max-[600px]:mt-12">
          <AnimatedText
            as="p"
            text="HI, WE ARE"
            mode="letters"
            variant="type"
            className="m-0 mb-6 text-[#3f3f3f] text-[18px] max-[600px]:text-[13px] font-extrabold tracking-[9px] max-[600px]:tracking-[5px] uppercase"
          />
          <AnimatedText
            as="h2"
            text="Ru Collective"
            className="m-0 font-daffodil text-[clamp(88px,6.7vw,115px)] max-[600px]:text-[60px] font-normal leading-[0.9] tracking-normal text-[#f6f6f3]"
            lineClassName="block overflow-visible pt-[0.16em] -mt-[0.16em]"
            variant="pop"
            delay={0.1}
          />
        </div>
      </div>

      {/* Lower zone: marquee in natural flow, 18vh */}
      <div
        className="w-full h-[18vh] flex items-center overflow-hidden opacity-[0.28] -rotate-2"
        aria-hidden="true"
      >
        <div className="marquee-track">
          {Array.from({ length: 10 }).map((_, i) => (
            <span
              key={i}
              className="marquee-item inline-flex items-center gap-7 pr-7 text-[#d7d7d7] font-tagline text-[38px] whitespace-nowrap"
            >
              a design studio run by an artist
              <img
                src="/marque icon.png"
                alt=""
                aria-hidden="true"
                className="w-8 h-8 object-contain shrink-0 select-none pointer-events-none"
              />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
