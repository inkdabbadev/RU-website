import React from "react";
import { assets } from "../../assets";
import { AnimatedInlineText, AnimatedText } from "../shared/AnimatedText";

const screenServices = ["Brand Identity", "Web Design", "Social Media Content", "Emailers & Banners", "Digital Collaterals"];
const printServices  = ["Packaging", "Editorial Design", "Stationary", "Wedding Suite", "Paintings"];

function ServiceCard({ image, imageClass, title, subtitle, items }) {
  const imgCls = imageClass === "ticket"
    ? "block mx-auto mb-9 mt-16 w-[75%] object-contain"
    : "block mx-auto mb-9 w-[54%] h-[260px] object-contain";

  return (
    <article className="min-h-[580px] max-[900px]:min-h-0 p-[36px_30px_34px] border-[1.5px] border-[#3843b1] rounded-[22px] bg-[#101010]">
      <img className={imgCls} src={image} alt="" />
      <AnimatedText as="h3" text={title} variant="drift" className="m-0 mb-3 text-white text-[34px] leading-none" />
      <AnimatedText as="p" text={subtitle} variant="rise" className="m-0 mb-[18px] text-white text-[22px] font-bold" delay={0.08} />
      <ol className="service-list m-0 p-0 list-none text-[#3540c6] text-[13px] font-extrabold tracking-[2px] leading-[1.8] uppercase">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ol>
    </article>
  );
}

export function ServicesSection() {
  return (
    <section
      id="services"
      data-page-bg="#111111"
      className="relative min-h-[112vh] max-[560px]:min-h-svh overflow-hidden bg-transparent px-[5vw] pt-[42px] max-[900px]:pt-[86px] pb-[110px] text-center"
    >
      <AnimatedText as="p" text="what we do ?" variant="scatter" className="m-0 mb-5 text-[#37419a] font-tagline text-[40px] leading-none" />
      <AnimatedText
        as="h2"
        lines={["The goal is simple: to make it feel", "like it was made for you."]}
        variant="mask"
        className="m-0 text-[#f4f4f1] text-[clamp(37px,3.15vw,60px)] max-[560px]:text-[34px] font-bold leading-[1.06]"
      />
      <div className="grid grid-cols-2 max-[900px]:grid-cols-1 w-[min(860px,90vw)] max-[900px]:w-[min(430px,92vw)] mx-auto mt-[86px] gap-[72px] max-[900px]:gap-[28px] text-left">
        <ServiceCard image={assets.ticket} imageClass="ticket" title="On Screen" subtitle="Where everything clicks into place." items={screenServices} />
        <ServiceCard image={assets.flower} imageClass="flower" title="On Print"  subtitle="Things that stay with you."           items={printServices} />
      </div>

      <div className="mt-27.5 max-[560px]:mt-18 text-center">
        <AnimatedText
          as="h2"
          lines={["Because good design isn't", "just strategy. It's taste."]}
          variant="drift"
          className="m-0 text-[#f4f4f1] text-[clamp(37px,3.15vw,60px)] max-[560px]:text-[34px] font-bold leading-[1.06]"
        />
        <a
          href="#contact"
          className="inline-flex items-center justify-center min-w-26 h-9.25 mt-8.5 rounded-full text-[#ca1b1b] bg-[#000000] font-bold"
        >
          <AnimatedInlineText text="Get Started" />
        </a>
      </div>
    </section>
  );
}
