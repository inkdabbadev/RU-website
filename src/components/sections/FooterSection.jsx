import React from "react";
import { ArrowUpRight } from "lucide-react";
import { assets } from "../../assets";
import { AnimatedText } from "../shared/AnimatedText";

const socialLinks = [
  { label: "Whatsapp", href: "https://wa.me/" },
  { label: "Instagram", href: "https://www.instagram.com/ru_collective_/?hl=en" },
  { label: "LinkedIn", href: "https://linkedin.com/" },
];

export function FooterSection() {
  return (
    <footer
      className="relative overflow-hidden bg-[#111111] px-5 pt-[72px] pb-[26px] text-white max-[760px]:pt-16"
      data-page-bg="#111111"
      data-header-dark="true"
    >
      <AnimatedText
        as="p"
        text="connect with us :"
        variant="scatter"
        className="m-0 text-center font-tagline text-[34px] leading-none text-[#a77acd] max-[760px]:text-[29px]"
      />

      <nav
        className="mx-auto mt-[40px] grid w-[min(1210px,74vw)] grid-cols-3 items-center gap-[88px] max-[1080px]:w-[86vw] max-[1080px]:gap-12 max-[760px]:mt-9 max-[760px]:w-full max-[760px]:grid-cols-1 max-[760px]:gap-8"
        aria-label="Social links"
      >
        {socialLinks.map(({ label, href }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noreferrer"
            className="group flex items-center justify-between gap-8 text-[44px] font-black leading-none tracking-[-2px] text-[#f4f4f4] transition-colors duration-300 hover:text-[#fff238] max-[1180px]:text-[36px] max-[760px]:mx-auto max-[760px]:w-[min(390px,86vw)] max-[760px]:text-[30px] max-[760px]:tracking-[-1px]"
          >
            <AnimatedText as="span" text={label} variant="mask" className="block" />
            <ArrowUpRight
              size={48}
              strokeWidth={1.55}
              className="shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              aria-hidden="true"
            />
          </a>
        ))}
      </nav>

      <div className="mx-auto mt-[66px] h-px w-[min(955px,64vw)] bg-[rgba(255,255,255,0.5)] max-[760px]:mt-12 max-[760px]:w-[86vw]" />

      <div className="mx-auto mt-[38px] flex items-center justify-center gap-8 max-[760px]:mt-8 max-[760px]:gap-5">
        <p className="m-0 text-[17px] font-black uppercase tracking-[3px] text-[#d9d9d9] max-[760px]:text-[12px] max-[760px]:tracking-[2px]">
          RU COLLECTIVE © 2026
        </p>
        <img
          src={assets.footerLogo}
          alt=""
          className="h-[74px] w-[74px] object-contain max-[760px]:h-[58px] max-[760px]:w-[58px]"
          draggable="false"
          aria-hidden="true"
        />
      </div>
    </footer>
  );
}
