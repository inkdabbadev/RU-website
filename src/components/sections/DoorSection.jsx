import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { AnimatedInlineText, AnimatedText } from "../shared/AnimatedText";

const d = "/2nd%20page/desktop/";
const m = "/2nd%20page/mobile/";

const desktopAssets = {
  masterBg:        `${d}master%20bg.png`,
  center:          `${d}center%20layer.png`,
  doorLeft:        `${d}door-left.png`,
  doorRight:       `${d}door-right.png`,
  foregroundLeft:  `${d}foreground%20left.png`,
  foregroundRight: `${d}foreground%20right.png`,
  foregroundLeft2:  `${d}foreground%202%20-%20left.png`,
  foregroundRight2: `${d}foreground%202%20-%20right.png`,
  leftLayers: [
    `${d}side%20layer%200%20-%20left.png`,
    `${d}side%20layer%201%20-%20left.png`,
    `${d}side%20layer%202%20-%20left.png`,
    `${d}side%20layer%203%20-%20left.png`,
  ],
  rightLayers: [
    `${d}side%20layer%200%20-%20right.png`,
    `${d}side%20layer%201%20-%20right.png`,
    `${d}side%20layer%202%20-%20right.png`,
    `${d}side%20layer%203%20-%20right.png`,
  ],
};

const mobileAssets = {
  masterBg:        `${m}master%20bg.png`,
  center:          `${m}center%20layer.png`,
  doorLeft:        `${m}door%20left.png`,
  doorRight:       `${m}door%20right.png`,
  foregroundLeft:  `${m}foreground%20left.png`,
  foregroundRight: `${m}foreground%20right.png`,
  foregroundLeft2:  `${m}foreground%202%20-%20left.png`,
  foregroundRight2: `${m}foreground%202%20-%20right.png`,
  leftLayers: [
    `${m}side%20layer%200%20-%20left.png`,
    `${m}side%20layer%201%20-%20left.png`,
    `${m}side%20layer%202%20-%20left.png`,
    `${m}side%20layer%203%20-%20left.png`,
  ],
  rightLayers: [
    `${m}side%20layer%200%20-%20right.png`,
    `${m}side%20layer%201%20-%20right.png`,
    `${m}side%20layer%202%20-%20right.png`,
    `${m}side%20layer%203%20-%20right.png`,
  ],
};

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(max-width: 900px)").matches
  );
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 900px)");
    const handler = (e) => setIsMobile(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);
  return isMobile;
}

function ArtLayer({ src, isMobile, className = "", style, zIndex }) {
  return (
    <motion.img
      src={src}
      alt=""
      className={`absolute inset-0 h-full w-full object-cover object-center select-none pointer-events-none ${className}`}
      style={{ zIndex, objectPosition: isMobile ? "center center" : "center 60%", ...style }}
      draggable="false"
      aria-hidden="true"
    />
  );
}

export function DoorSection() {
  const ref = useRef(null);
  const isMobile = useIsMobile();
  const assets = isMobile ? mobileAssets : desktopAssets;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const leftDoorX  = useTransform(scrollYProgress, [0, 0.16, 0.76, 1], ["0%", "0%", "-52%", "-68%"]);
  const rightDoorX = useTransform(scrollYProgress, [0, 0.16, 0.76, 1], ["0%", "0%",  "52%",  "68%"]);
  const sceneScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 0.94, 0.98]);
  const centerScale = useTransform(scrollYProgress, [0, 1], [0.9, 1.01]);
  const sideScale = useTransform(scrollYProgress, [0, 1], [0.9, 0.99]);
  const leftDrift  = useTransform(scrollYProgress, [0, 1], ["0px", "-42px"]);
  const rightDrift = useTransform(scrollYProgress, [0, 1], ["0px",  "42px"]);
  const leftForegroundDrift  = useTransform(scrollYProgress, [0, 1], ["0px", "-34px"]);
  const rightForegroundDrift = useTransform(scrollYProgress, [0, 1], ["0px",  "34px"]);
  const foregroundLift  = useTransform(scrollYProgress, [0, 1], ["0px", "-20px"]);
  const foregroundScale = useTransform(scrollYProgress, [0, 1], [0.9, 1.04]);
  const copyY     = useTransform(scrollYProgress, [0, 0.62, 1], ["0px", "-10px", "-18px"]);
  const copyScale = useTransform(scrollYProgress, [0, 0.45, 1], [0.96, 1, 1.02]);

  /* Art container: on mobile fill the entire viewport; on desktop letterbox to art aspect ratio */
  const artClass = isMobile
    ? "absolute inset-0 overflow-hidden"
    : "absolute left-1/2 top-1/2 h-[min(100vh,980px)] w-[min(100vw,calc(100vh*1.4694))] -translate-x-1/2 -translate-y-1/2 overflow-visible";

  return (
    <section
      ref={ref}
      data-page-bg="#c9ac62"
      className="relative h-[220vh] bg-[#c9ac62]"
      data-header-dark="true"
    >
      <div className="sticky top-0 h-screen max-[560px]:h-svh overflow-hidden bg-[#d34738]">
        {/* Side colour bars — desktop only */}
        {!isMobile && (
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute inset-y-0 left-0 w-[17vw] bg-[#c5a65d] max-[900px]:w-[12vw]" />
            <div className="absolute inset-y-0 right-0 w-[17vw] bg-[#c5a65d] max-[900px]:w-[12vw]" />
          </div>
        )}

        <div className={artClass}>
          <ArtLayer src={assets.masterBg} isMobile={isMobile} className="z-0" style={{ scale: sceneScale }} />

          {assets.leftLayers.map((src, index) => (
            <ArtLayer key={src} src={src} isMobile={isMobile} zIndex={index + 1} style={{ x: leftDrift, scale: sideScale }} />
          ))}
          {assets.rightLayers.map((src, index) => (
            <ArtLayer key={src} src={src} isMobile={isMobile} zIndex={index + 1} style={{ x: rightDrift, scale: sideScale }} />
          ))}

          <ArtLayer src={assets.center}          isMobile={isMobile} className="z-8"  style={{ scale: centerScale }} />
          <ArtLayer src={assets.foregroundLeft}  isMobile={isMobile} className="z-10" style={{ y: foregroundLift, scale: foregroundScale }} />
          <ArtLayer src={assets.foregroundRight} isMobile={isMobile} className="z-10" style={{ y: foregroundLift, scale: foregroundScale }} />
          <ArtLayer src={assets.foregroundLeft2}  isMobile={isMobile} className="z-11" style={{ x: leftForegroundDrift,  y: foregroundLift, scale: foregroundScale }} />
          <ArtLayer src={assets.foregroundRight2} isMobile={isMobile} className="z-11" style={{ x: rightForegroundDrift, y: foregroundLift, scale: foregroundScale }} />

          {!isMobile && (
            <p className="absolute left-[19%] bottom-[22%] z-20 m-0 text-left text-[13px] italic leading-[1.2] text-white drop-shadow-[0_2px_3px_rgba(0,0,0,0.4)]">
              <strong className="text-[#fff238]">Give it some character.</strong><br />
              That&apos;s the difference.
            </p>
          )}
        </div>

        {/* Heading + CTA — always viewport-relative */}
        <motion.div
          className="absolute inset-x-0 top-[20%] z-20 text-center px-4 max-[900px]:top-[9%] max-[560px]:top-[8%]"
          style={{ y: copyY, scale: copyScale }}
        >
          <AnimatedText
            as="h2"
            lines={["We can build", "something better"]}
            variant="pop"
            className="m-0 mb-6 text-white font-calligram text-[clamp(22px,4.5vw,56px)] leading-[1.1] drop-shadow-[0_2px_2px_rgba(0,0,0,0.18)]"
            lineClassName="block overflow-visible"
          />
          <a
            href="#contact"
            className="inline-flex h-11 items-center justify-center rounded-full bg-[#000000] px-7 text-[13px] font-extrabold tracking-wide text-[#ffffff] shadow-[0_10px_28px_rgba(0,0,0,0.38)] max-[560px]:h-10 max-[560px]:px-5 max-[560px]:text-[12px]"
          >
            <AnimatedInlineText text="START A PROJECT" />
          </a>
        </motion.div>

        {/* Door panels */}
        <motion.div
          className="absolute left-0 top-0 z-30 h-full w-1/2 overflow-hidden will-change-transform"
          style={{ x: leftDoorX }}
        >
          <img
            src={assets.doorLeft}
            alt=""
            className="h-full w-screen max-w-none object-cover object-left select-none pointer-events-none"
            draggable="false"
            aria-hidden="true"
          />
        </motion.div>

        <motion.div
          className="absolute right-0 top-0 z-30 h-full w-1/2 overflow-hidden will-change-transform"
          style={{ x: rightDoorX }}
        >
          <img
            src={assets.doorRight}
            alt=""
            className="ml-[-50vw] h-full w-screen max-w-none object-cover object-right select-none pointer-events-none"
            draggable="false"
            aria-hidden="true"
          />
        </motion.div>
      </div>
    </section>
  );
}
