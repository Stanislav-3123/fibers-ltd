"use client";
import { AnimationOnScroll } from "react-animation-on-scroll";
import { ScrollToContent } from "../shared";

export function ListHero() {
  return (
    <>
      <div className="absolute left-0 top-0 right-0 h-screen overflow-hidden -z-10 bg-[url('/images/secondary-hero-bg.jpg')] bg-bottom bg-cover" />
      <div className="relative h-screen -mt-[72px] md:-mt-[100px] flex items-center justify-center bg-gradient-to-b from-black/80 to-black/90 text-white">
        <div className="flex flex-col gap-10 text-center">
          <AnimationOnScroll animateIn="animate__fadeInUp" animateOnce>
            <h1 className="text-3xl md:text-7xl leading-[1.15] font-bold uppercase">
              Join our team
            </h1>
          </AnimationOnScroll>
          <AnimationOnScroll
            animateIn="animate__fadeInUp"
            delay={500}
            animateOnce
          >
            <p className="w-[700px] font-[Arial] text-sm md:text-2xl font-light">
              Build your career at Fibers
            </p>
          </AnimationOnScroll>
        </div>
        <ScrollToContent />
      </div>
    </>
  );
}
