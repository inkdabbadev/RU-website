import React, { useState } from "react";
import { Send } from "lucide-react";
import { Eyes } from "../shared/Eyes";
import { AnimatedText } from "../shared/AnimatedText";

export function ContactSection() {
  const [lookAt, setLookAt] = useState(null);

  return (
    <section
      id="contact"
      data-page-bg="#f15046"
      className="relative min-h-screen max-[560px]:min-h-svh overflow-hidden bg-transparent text-center px-5 pt-35.5 pb-27.5"
      data-header-dark="true"
      onPointerMove={(event) => setLookAt({ x: event.clientX, y: event.clientY })}
      onPointerLeave={() => setLookAt(null)}
    >
      <Eyes lookAt={lookAt} />
      <AnimatedText
        as="h2"
        lines={["If you've made it this far,", "we should probably talk."]}
        variant="mask"
        className="m-0 text-white text-[clamp(40px,3.1vw,60px)] max-[560px]:text-[34px] font-bold leading-[1.06]"
      />
      <AnimatedText
        as="p"
        text="TELL ME WHAT YOU'RE WORKING ON."
        mode="letters"
        variant="type"
        className="mt-10.5 mb-12.5 text-[#050505] text-[22px] max-[560px]:text-[15px] font-black tracking-[10px] max-[560px]:tracking-[5px]"
        delay={0.12}
      />
      <form className="w-[min(522px,90vw)] mx-auto text-left">
        {[
          { label: "NAME",         placeholder: "Aarushi Jindal" },
          { label: "EMAIL",        placeholder: "your@email.com" },
          { label: "PHONE NUMBER", placeholder: "xxxxx xxxxx" },
        ].map(({ label, placeholder }) => (
          <label key={label} className="block mb-4.25">
            <span className="block mb-4.5 text-[#050505] text-[13px] font-black tracking-[2px]">{label}</span>
            <input
              placeholder={placeholder}
              className="w-full pb-3 pt-1 px-3 border-0 border-b-2 border-[rgba(255,255,255,0.55)] text-[rgba(0,0,0,0.7)] bg-transparent outline-none"
            />
          </label>
        ))}
        <label className="block mb-4.25">
          <span className="block mb-4.5 text-[#050505] text-[13px] font-black tracking-[2px]">ADDITIONAL COMMENTS</span>
          <textarea
            placeholder="Your big idea comes here!"
            className="w-full h-21.5 pb-3 pt-1 px-3 border-0 border-b-2 border-[rgba(255,255,255,0.55)] text-[rgba(0,0,0,0.7)] bg-transparent outline-none resize-y"
          />
        </label>
        <button
          type="button"
          className="flex items-center justify-center w-full h-10 border-0 rounded-[7px] text-white bg-[rgba(0,0,0,0.88)]"
        >
          <Send size={16} />
        </button>
      </form>
    </section>
  );
}
