import React, { useEffect, useState } from "react";
import { BottomNav } from "./components/layout/BottomNav";
import { Header } from "./components/layout/Header";
import { ContactSection } from "./components/sections/ContactSection";
import { DoorSection } from "./components/sections/DoorSection";
import { FooterSection } from "./components/sections/FooterSection";
import { HeroSection } from "./components/sections/HeroSection";
import { IntroSection } from "./components/sections/IntroSection";
import { NoteSection } from "./components/sections/NoteSection";
import { ObviousSection } from "./components/sections/ObviousSection";
import { ServicesSection } from "./components/sections/ServicesSection";
import { WorkSection } from "./components/sections/WorkSection";
import { useScrollBackground } from "./hooks/useScrollBackground";

function useHashScroll() {
  useEffect(() => {
    if (!window.location.hash) return;
    window.requestAnimationFrame(() => {
      const target = document.querySelector(window.location.hash);
      if (!target) return;
      window.scrollTo({ top: target.offsetTop, behavior: "instant" });
    });
  }, []);
}

function usePreventAssetDrag() {
  useEffect(() => {
    const preventAssetDrag = (event) => {
      if (event.target?.closest?.("img, video, canvas, svg")) {
        event.preventDefault();
      }
    };

    document.addEventListener("dragstart", preventAssetDrag, true);
    return () => document.removeEventListener("dragstart", preventAssetDrag, true);
  }, []);
}

function useDarkHeader() {
  const [darkHeader, setDarkHeader] = useState(false);

  useEffect(() => {
    const themedSections = [...document.querySelectorAll("[data-header-dark]")];
    const observer = new IntersectionObserver(
      (entries) => {
        setDarkHeader(entries.some((entry) => entry.isIntersecting && entry.intersectionRatio > 0.45));
      },
      { threshold: [0.45, 0.6, 0.8] }
    );

    themedSections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return darkHeader;
}

export default function App() {
  useHashScroll();
  usePreventAssetDrag();
  useScrollBackground();
  const darkHeader = useDarkHeader();
  return (
    <>
      <Header dark={darkHeader} />
      <main>
        <IntroSection />
        <DoorSection />
        <HeroSection />
        <ServicesSection />
        <ObviousSection />
        <WorkSection />
        <ContactSection />
        <NoteSection />
      </main>
      <FooterSection />
      <BottomNav />
    </>
  );
}
