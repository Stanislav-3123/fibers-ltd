"use client";
import { AnimationOnScroll } from "react-animation-on-scroll";
import { ScrollToContent } from "../shared";

export function Hero() {
  return (
    <>
      <div className="absolute left-0 top-0 right-0 h-screen overflow-hidden -z-10 bg-[url('/images/secondary-hero-bg.jpg')] bg-bottom bg-cover" />
      <div className="relative h-screen -mt-[72px] md:-mt-[100px] flex items-center justify-center bg-gradient-to-b from-black/80 to-black/90 text-white">
        <div className="flex flex-col gap-10 text-center">
          <AnimationOnScroll animateIn="animate__fadeInUp" animateOnce>
            <h1 className="text-3xl md:text-7xl leading-[1.15] font-bold uppercase">
              Our services
            </h1>
          </AnimationOnScroll>
        </div>
        <ScrollToContent />
      </div>
    </>
  );
}
