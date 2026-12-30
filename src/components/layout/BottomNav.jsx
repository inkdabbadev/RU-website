import React from "react";

export function BottomNav() {
  return (
    <nav
      className="fixed left-1/2 bottom-6 max-[900px]:bottom-5 z-[60] -translate-x-1/2 flex items-center gap-2.5 max-[760px]:hidden"
      aria-label="Sections"
    >
      {/* Brand pill */}
      <a
        href="#top"
        className="flex h-10 min-w-24 items-center justify-center rounded-full bg-[#050505] px-5 font-daffodil text-[20px] font-normal leading-none tracking-normal text-white shadow-[0_6px_24px_rgba(0,0,0,0.55)] transition-transform duration-200 hover:-translate-y-0.5 whitespace-nowrap"
      >
        Ru Co.
      </a>

      {/* Nav links */}
      <div className="flex h-10 items-center justify-center rounded-full bg-[#050505] px-5 shadow-[0_6px_24px_rgba(0,0,0,0.55)] gap-1">
        <a
          href="#services"
          className="flex h-full items-center whitespace-nowrap px-2.5 text-[13px] font-black uppercase tracking-[2px] text-white transition-opacity duration-200 hover:opacity-70"
        >
          WHAT WE DO
        </a>
        <a
          href="#work"
          className="flex h-full items-center whitespace-nowrap px-2.5 text-[13px] font-black uppercase tracking-[2px] text-white transition-opacity duration-200 hover:opacity-70"
        >
          WORK
        </a>
      </div>

      {/* CTA pill */}
      <a
        href="#contact"
        className="flex h-10 min-w-30 items-center justify-center rounded-full bg-[#050505] px-6 font-daffodil text-[18px] font-normal leading-none tracking-normal text-white shadow-[0_6px_24px_rgba(0,0,0,0.55)] transition-transform duration-200 hover:-translate-y-0.5 whitespace-nowrap"
      >
        Let&apos;s talk
      </a>
    </nav>
  );
}
