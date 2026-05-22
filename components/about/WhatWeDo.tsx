"use client";
import Image from "next/image";
import Link from "next/link";
import { AnimationOnScroll } from "react-animation-on-scroll";
import { whatWeDoCases } from "@/content/about";

export function WhatWeDo() {
  return (
    <div className="container flex flex-col max-w-7xl mx-auto px-5 pt-12 md:pt-20 pb-36">
      <h2 className="text-3xl md:text-[42px] font-bold text-center">
        What We Do
      </h2>
      <div className="max-w-7xl mx-auto pt-12 lg:pt-28 pb-16 grid lg:grid-cols-4">
        {whatWeDoCases.map(({ image, title, description }, idx) => (
          <AnimationOnScroll
            key={title}
            animateIn="animate__fadeIn"
            animateOnce
          >
            <div className="relative flex flex-col items-center pb-8 lg:px-5">
              {idx > 0 && <Filler />}
              <div className="border-2 border-[#222] rounded-full">
                <Image
                  className="aspect-square"
                  src={image}
                  alt={title}
                  width={100}
                  height={100}
                />
              </div>
              <h3 className="pt-6 pb-4 text-xs sm:text-sm font-bold">
                {title}
              </h3>
              <p className="max-w-[600px] text-xs sm:text-[15px] font-[Arial] font-light leading-[1.55] whitespace-pre-wrap">
                {description}
              </p>
            </div>
          </AnimationOnScroll>
        ))}
      </div>
      <AnimationOnScroll
        className="flex"
        animateIn="animate__fadeIn"
        animateOnce
      >
        <Link
          className="mx-auto border-[3px] border-black px-[60px] py-5 font-bold transition-shadow duration-300 hover:shadow-xl"
          href="/services"
        >
          Read More
        </Link>
      </AnimationOnScroll>
    </div>
  );
}

function Filler() {
  return (
    <div className="lg:absolute lg:top-[50px] lg:-left-12 pb-8 flex flex-col lg:flex-row gap-2.5 lg:gap-10 items-center">
      <div className="w-1 h-1 bg-[#222] rounded-full" />
      <div className="w-1 h-1 bg-[#222] rounded-full" />
      <div className="w-1 h-1 bg-[#222] rounded-full" />
    </div>
  );
}
