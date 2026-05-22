"use client";
import { AnimationOnScroll } from "react-animation-on-scroll";

export function OurMission() {
  return (
    <AnimationOnScroll animateIn="animate__fadeIn" animateOnce>
      <div className="flex flex-wrap pt-6 md:pt-12 pb-6 md:pb-12 lg:pb-24">
        <div className="flex flex-col justify-center w-full lg:w-1/2 p-12 px-6 pb-0 md:px-12 lg:p-20 lg:pr-16 order-2 lg:order-1">
          <h2 className="text-2xl md:text-4xl font-bold mb-5">Our Mission</h2>
          <p className="text-base md:text-xl !leading-relaxed font-[Arial] font-light">
            Is creating original advertising ideas, developing effective
            advertising strategies and its professional implementation for our
            clients.
            <br />
            We help to develop the business of our clients, choosing only modern
            marketing tools for your company. Each client is special for us.
            <br />
            Fibers PTE LTD overcomes the all possible borders of Marketing and
            Advertising.
          </p>
        </div>
        <div className="w-full lg:w-1/2 aspect-video lg:aspect-auto lg:h-[700px] order-1 lg:order-2 relative bg-[url('/images/our-mission.jpg')] bg-cover bg-top" />
      </div>
    </AnimationOnScroll>
  );
}
