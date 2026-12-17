import { useEffect, useRef, useState } from "react";

export function AnimatedCounter({ value, fallbackLabel }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(() => (value ? value : fallbackLabel));

  const trimmed = String(value || "").trim();
  const match = trimmed.match(/^(\d[\d,]*)(.*)$/);
  const isNumeric = Boolean(match);
  const targetNum = match ? Number(match[1].replace(/,/g, "")) : 0;
  const suffix = match ? match[2] : "";

  useEffect(() => {
    if (!isNumeric || targetNum <= 0) {
      setDisplay(trimmed || fallbackLabel);
      return;
    }

    let animated = false;
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setDisplay(`${targetNum.toLocaleString()}${suffix}`);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || animated) return;
        animated = true;
        const duration = 800;
        const start = performance.now();

        const step = (now) => {
          const progress = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = Math.round(eased * targetNum);
          setDisplay(`${current.toLocaleString()}${suffix}`);
          if (progress < 1) {
            requestAnimationFrame(step);
          }
        };

        requestAnimationFrame(step);
        observer.disconnect();
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [isNumeric, targetNum, suffix, trimmed, fallbackLabel]);

  return (
    <span ref={ref} className="font-mono tabular-nums">
      {display}
    </span>
  );
}
