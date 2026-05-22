"use client";
import Image from "next/image";
import { AnimationOnScroll } from "react-animation-on-scroll";
import { DotsDivider } from "../shared";
import { serviceCases } from "@/content/services";

export function Services() {
  return (
    <>
      {serviceCases.map(({ title, src, content }, idx) => (
        <>
          {idx > 0 && <DotsDivider />}
          <AnimationOnScroll animateIn="animate__fadeIn" animateOnce>
            <div className="flex flex-col lg:flex-row-reverse gap-16 lg:gap-0">
              <Image
                className="flex-shrink-0 object-cover lg:w-1/2"
                src={src}
                alt={title}
                width={1300}
                height={867}
              />
              <div className="px-5 md:px-16 pb-6 md:pb-12 lg:pt-16 xl:px-20 xl:pt-20">
                <h2 className="pb-5 text-[22px] md:text-[26px] lg:text-3xl font-light">
                  {title}
                </h2>
                <p className="md:text-lg lg:text-xl font-[Arial] !leading-[1.55] whitespace-pre-wrap">
                  {content}
                </p>
              </div>
            </div>
          </AnimationOnScroll>
        </>
      ))}
    </>
  );
}
