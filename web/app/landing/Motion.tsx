"use client";

import { useEffect, useRef, useState } from "react";
import { HEAD_TO_HEAD, PEOPLE } from "./demoData";

/** True once the element has scrolled into view (and stays true). */
function useSeen<T extends Element>(threshold = 0.25) {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setSeen(true), io.disconnect()), { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, seen] as const;
}

/** Fades and lifts its children in when scrolled to. */
export function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const [ref, seen] = useSeen<HTMLDivElement>(0.15);
  return (
    <div ref={ref} className={`lp-reveal ${seen ? "in" : ""} ${className}`}>
      {children}
    </div>
  );
}

function CountUp({ to, run, ms = 1300 }: { to: number; run: boolean; ms?: number }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!run) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const u = Math.min(1, (now - t0) / ms);
      setV(Math.round(to * (1 - Math.pow(1 - u, 3))));
      if (u < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, to, ms]);
  return <>{v.toLocaleString("en-US")}</>;
}

/** Head-to-head: mirrored bars that grow, and numbers that count, on arrival. */
export function Breakdown() {
  const [ref, seen] = useSeen<HTMLDivElement>(0.3);
  return (
    <div ref={ref} className={`lp-h2h ${seen ? "in" : ""}`}>
      <div className="lp-h2h-head">
        <b style={{ color: PEOPLE.A.colour }}>{PEOPLE.A.name}</b>
        <span>vs</span>
        <b style={{ color: PEOPLE.B.colour }}>{PEOPLE.B.name}</b>
      </div>
      {HEAD_TO_HEAD.map(([label, a, b, unit], i) => {
        const max = Math.max(a, b);
        const lower = label === "Into the net"; // fewer is better
        const aWins = lower ? a < b : a > b;
        return (
          <div key={label} className="lp-h2h-row" style={{ transitionDelay: `${i * 90}ms` }}>
            <span className={`lp-h2h-v ${aWins ? "win" : ""}`}>
              <CountUp to={a} run={seen} />
              <small>{unit}</small>
            </span>
            <div className="lp-h2h-bars">
              <div className="lp-h2h-track left">
                <i style={{ width: seen ? `${(a / max) * 100}%` : 0, background: PEOPLE.A.colour, transitionDelay: `${i * 90}ms` }} />
              </div>
              <span className="lp-h2h-label">{label}</span>
              <div className="lp-h2h-track">
                <i style={{ width: seen ? `${(b / max) * 100}%` : 0, background: PEOPLE.B.colour, transitionDelay: `${i * 90}ms` }} />
              </div>
            </div>
            <span className={`lp-h2h-v right ${!aWins ? "win" : ""}`}>
              <CountUp to={b} run={seen} />
              <small>{unit}</small>
            </span>
          </div>
        );
      })}
    </div>
  );
}
