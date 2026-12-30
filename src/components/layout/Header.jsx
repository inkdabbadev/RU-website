import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { assets } from "../../assets";

const mobileLinks = [
  { label: "Home", href: "#top" },
  { label: "What We Do", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Let's Talk", href: "#contact" },
];

export function Header({ dark = false }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      className="fixed top-[30px] inset-x-[42px] max-[900px]:top-[24px] max-[900px]:inset-x-[22px] z-50 flex items-start justify-between pointer-events-none"
      aria-label="Primary"
    >
      <a className="pointer-events-auto" href="#top" aria-label="Ru Collective home" onClick={() => setMenuOpen(false)}>
        <img
          src={assets.logo}
          alt=""
          className={`w-12 max-[900px]:w-[42px] h-auto block transition-[filter] duration-[180ms] ease ${dark ? "grayscale brightness-0" : ""}`}
        />
      </a>
      <div className="pointer-events-auto flex items-center gap-7">
        <a
          href="#note"
          className={`mt-[14px] text-[17px] font-extrabold tracking-[3px] max-[900px]:hidden ${dark ? "text-[#050505]" : "text-[#f35549]"}`}
        >
          THE NOTE
        </a>
        <button
          className={`hidden max-[760px]:grid w-[43px] h-[43px] place-items-center border-0 rounded-full text-white cursor-pointer transition-colors duration-[180ms] ${dark ? "bg-[#050505]" : "bg-[#f35549]"}`}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={19} strokeWidth={2.4} /> : <Menu size={19} strokeWidth={2.4} />}
        </button>
      </div>

      <nav
        className={`pointer-events-auto absolute right-0 top-[58px] hidden w-[min(270px,calc(100vw-44px))] overflow-hidden rounded-[22px] bg-[#050505] p-2 shadow-[0_18px_46px_rgba(0,0,0,0.28)] transition-[opacity,transform] duration-250 max-[760px]:block ${
          menuOpen ? "opacity-100 translate-y-0" : "pointer-events-none opacity-0 -translate-y-3"
        }`}
        aria-label="Mobile sections"
      >
        {mobileLinks.map((link, index) => (
          <a
            key={link.href}
            href={link.href}
            className="block rounded-[16px] px-5 py-4 text-[13px] font-black uppercase tracking-[2.2px] text-white transition-colors hover:bg-white hover:text-[#050505]"
            style={{ transitionDelay: menuOpen ? `${index * 28}ms` : "0ms" }}
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
