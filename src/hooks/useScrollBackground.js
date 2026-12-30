import { useEffect } from "react";

const DEFAULT_COLOR = "#111111";

function hexToRgb(hex) {
  const clean = hex.replace("#", "").trim();
  const value = clean.length === 3
    ? clean.split("").map((char) => char + char).join("")
    : clean;

  return {
    r: parseInt(value.slice(0, 2), 16),
    g: parseInt(value.slice(2, 4), 16),
    b: parseInt(value.slice(4, 6), 16),
  };
}

function mixColor(from, to, amount) {
  const eased = amount * amount * (3 - 2 * amount);
  const a = hexToRgb(from);
  const b = hexToRgb(to);

  return `rgb(${Math.round(a.r + (b.r - a.r) * eased)}, ${Math.round(a.g + (b.g - a.g) * eased)}, ${Math.round(a.b + (b.b - a.b) * eased)})`;
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

export function useScrollBackground() {
  useEffect(() => {
    let frameId = 0;

    const update = () => {
      const sections = [...document.querySelectorAll("[data-page-bg]")].map((element) => {
        const rect = element.getBoundingClientRect();
        return {
          color: element.dataset.pageBg || DEFAULT_COLOR,
          top: window.scrollY + rect.top,
          height: rect.height,
        };
      });

      if (!sections.length) return;

      const y = window.scrollY;
      let color = sections[0].color;

      for (let index = 0; index < sections.length; index++) {
        const current = sections[index];
        const next = sections[index + 1];

        if (!next || y < next.top) {
          color = current.color;

          if (next) {
            const transitionDistance = Math.min(window.innerHeight * 0.9, Math.max(260, current.height * 0.28));
            const start = next.top - transitionDistance;
            const amount = clamp((y - start) / transitionDistance, 0, 1);
            color = mixColor(current.color, next.color, amount);
          }

          break;
        }
      }

      document.documentElement.style.setProperty("--page-bg", color);
    };

    const requestUpdate = () => {
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
    };
  }, []);
}
