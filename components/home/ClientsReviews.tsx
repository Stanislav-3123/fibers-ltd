"use client";
import { useKeenSlider } from "keen-slider/react";
import { AnimationOnScroll } from "react-animation-on-scroll";
import { clientReviews } from "@/content";

export function ClientsReviews() {
  const [ref] = useKeenSlider({
    loop: true,
    slides: {
      perView: 3.25,
      spacing: 36,
      origin: "center",
    },
    breakpoints: {
      "(max-width: 768px)": {
        slides: {
          perView: 1.3,
          spacing: 24,
          origin: "center",
        },
      },
    },
  });

  return (
    <AnimationOnScroll animateIn="animate__fadeIn" animateOnce>
      <div className="pt-6 md:pt-12 pb-8 md:pb-16">
        <h2 className="text-[30px] md:text-[42px] font-bold text-center px-5 pb-12 md:pb-16">
          What clients says about us
        </h2>
        <div ref={ref} className="keen-slider">
          {[...clientReviews, ...clientReviews].map((x, idx) => (
            <div
              key={idx}
              className="keen-slider__slide flex flex-col gap-6 items-center justify-between bg-gray-100 rounded-3xl px-6 pb-6 pt-8 text-center"
            >
              <div className="bg-gray-400 mx-auto w-1/2 h-16 rounded" />
              <p className="text-xs md:text-sm font-light pb-2">{x.review}</p>
              <div className="flex gap-4">
                <div className="h-16 w-16 rounded-full bg-gray-400 flex-shrink-0" />
                <div className="flex flex-col text-start justify-center">
                  <p className="text-base md:text-lg">{x.reviewer}</p>
                  <p className="text-xs md:text-sm font-light">
                    {x.reviewerPosition}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AnimationOnScroll>
  );
}
