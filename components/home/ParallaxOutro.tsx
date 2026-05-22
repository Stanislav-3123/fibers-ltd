"use client";
import { AnimationOnScroll } from "react-animation-on-scroll";

export function ParallaxOutro() {
  return (
    <div className="relative min-h-screen px-8 flex flex-col items-center justify-center text-white bg-black/70">
      <div className="absolute inset-0 bg-[url('/images/parallax-outro.jpg')] -z-10 bg-cover bg-center bg-fixed" />
      <AnimationOnScroll animateIn="animate__fadeIn" animateOnce>
        <h2 className="text-[30px] md:text-[52px] font-bold text-center">
          Open your mind to new experiences
        </h2>
      </AnimationOnScroll>
      <div className="w-40 h-px mt-12 mb-11 bg-white" />
      <AnimationOnScroll animateIn="animate__fadeIn" delay={200} animateOnce>
        <p className="lg:w-[860px] text-lg md:text-[22px] leading-[1.55] text-center">
          Getting things done is a process. It demands accountability, and has
          clear goals. Follow through is the most valuable asset to any
          organisation. Successful teams ask questions, evaluate reality, and
          navigate toward specific solutions.
        </p>
      </AnimationOnScroll>
    </div>
  );
}
