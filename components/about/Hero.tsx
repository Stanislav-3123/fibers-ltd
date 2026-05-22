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
            <h1 className="text-[30px] md:text-7xl leading-[1.15] font-bold uppercase">
              Who we are
            </h1>
          </AnimationOnScroll>
          <AnimationOnScroll
            animateIn="animate__fadeInUp"
            delay={300}
            animateOnce
          >
            <p className="px-6 md:px-0 md:w-[700px] font-[Arial] text-sm md:text-2xl font-light">
              Fibers is a leading technology solutions company that provides
              Data Processing, Digital Marketng, Advertising, Support for IT
              companies.
            </p>
          </AnimationOnScroll>
        </div>
        <ScrollToContent />
      </div>
    </>
  );
}
