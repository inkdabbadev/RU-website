import React, { useEffect, useRef, useState } from "react";

function Eye({ lookAt }) {
  const ref = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (!lookAt || !ref.current) {
      setOffset({ x: 0, y: 0 });
      return;
    }

    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const dx = lookAt.x - centerX;
    const dy = lookAt.y - centerY;
    const distance = Math.hypot(dx, dy) || 1;
    const strength = Math.min(distance / 180, 1);

    setOffset({
      x: (dx / distance) * 5.5 * strength,
      y: (dy / distance) * 7 * strength,
    });
  }, [lookAt]);

  return (
    <span ref={ref} className="relative w-6.5 h-9.75 rounded-full bg-white overflow-hidden">
      <span
        className="absolute left-1 bottom-1.75 w-3.25 h-4.25 rounded-full bg-[#050505] transition-transform duration-120 ease-out"
        style={{ transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }}
      >
        <span className="absolute right-1 top-1 h-1.25 w-1.25 rounded-full bg-white/85" />
      </span>
    </span>
  );
}

export function Eyes({ lookAt = null }) {
  return (
    <div className="flex justify-center gap-1.5 mb-7" aria-hidden="true">
      <Eye lookAt={lookAt} />
      <Eye lookAt={lookAt} />
    </div>
  );
}
