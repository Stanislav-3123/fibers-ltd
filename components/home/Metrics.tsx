"use client";
import { AnimationOnScroll } from "react-animation-on-scroll";
import { metrics } from "@/content";

export function Metrics() {
  return (
    <div className="bg-black">
      <AnimationOnScroll animateIn="animate__fadeIn" duration={0.3} animateOnce>
        <div className="container mx-auto max-w-7xl px-12 pt-16 pb-16 flex justify-around md:justify-evenly flex-wrap gap-6 text-white">
          {metrics.map(({ label, value }) => (
            <div
              key={label}
              className="drop-shadow-[10px_10px_8px_rgba(255,76,124,0.45)]"
            >
              <p className="text-base md:text-lg text-neutral-400">{label}</p>
              <p className="text-4xl md:text-5xl font-medium">{value}</p>
            </div>
          ))}
        </div>
      </AnimationOnScroll>
    </div>
  );
}
