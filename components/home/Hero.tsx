"use client";
import { AnimationOnScroll } from "react-animation-on-scroll";
import { ScrollToContent } from "@/components/shared";
import { HeroBG } from "./HeroBG";

export function Hero() {
  return (
    <>
      <HeroBG />
      <div className="relative h-screen -mt-[72px] md:-mt-[100px] flex items-center justify-center bg-gradient-to-b from-black/70 to-black/80 text-white">
        <div className="flex flex-col gap-10 text-center">
          <AnimationOnScroll
            animateIn="animate__fadeInDown"
            delay={500}
            animateOnce
          >
            <h1 className="text-4xl md:text-7xl leading-[1.15] font-bold indent-[0.25em] tracking-[0.25em] uppercase">
              Fibers
            </h1>
          </AnimationOnScroll>
          <AnimationOnScroll
            animateIn="animate__fadeInUp"
            delay={1000}
            animateOnce
          >
            <p className="font-[Arial] text-sm md:text-2xl font-light uppercase">
              Secure & easy to use.
            </p>
          </AnimationOnScroll>
        </div>
        <ScrollToContent />
      </div>
    </>
  );
}
