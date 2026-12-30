import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { workItems } from "../../data/workItems";
import { AnimatedText } from "../shared/AnimatedText";

function WorkCard({ item, index }) {
  return (
    <motion.article
      className="flex-none overflow-hidden rounded-2xl"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.1 }}
      transition={{ duration: 0.65, delay: Math.min(index * 0.05, 0.2) }}
    >
      <img
        src={item.source}
        alt=""
        className="max-h-[58vh] max-[900px]:max-h-[40vh] w-auto h-auto block"
      />
    </motion.article>
  );
}

export function WorkSection() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const railX = useTransform(scrollYProgress, [0, 1], ["0%", "-82%"]);

  return (
    <section
      id="work"
      ref={sectionRef}
      data-page-bg="#42499b"
      className="relative min-h-[560vh] max-[900px]:min-h-[520vh] bg-transparent"
    >
      <div className="sticky top-0 h-screen overflow-hidden">

        {/* Header */}
        <div className="absolute left-1/2 top-16 max-[900px]:top-14 z-1 w-[min(1100px,92vw)] -translate-x-1/2 text-center pointer-events-none">
          <AnimatedText as="p" text="our projects" variant="scatter" className="m-0 mb-5 text-[#b494d4] font-tagline text-[40px] leading-none" />
          <AnimatedText
            as="h2"
            text="Here's a bit of what we've been up to."
            variant="pop"
            className="m-0 text-[#f4f4f1] text-[clamp(36px,3.2vw,60px)] max-[560px]:text-[30px] font-bold leading-[1.08]"
            delay={0.08}
          />
          <AnimatedText
            as="p"
            lines={["A fast scroll through things we've designed, illustrated,", "painted, packaged, printed, or obsessed over."]}
            variant="drift"
            className="mt-5 mb-0 text-[#b494d4] text-[15px] leading-[1.4]"
            delay={0.16}
          />
        </div>

        {/* Image rail — items-end so cards of different heights all anchor to the bottom */}
        <motion.div
          className="absolute left-8 max-[900px]:left-4 bottom-10 max-[900px]:bottom-24 z-2 flex items-end gap-6 max-[900px]:gap-4 w-max will-change-transform"
          style={{ x: railX }}
        >
          {workItems.map((item, index) => (
            <WorkCard item={item} index={index} key={item.source} />
          ))}
        </motion.div>

      </div>
    </section>
  );
}
