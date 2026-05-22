"use client";
import { useEffect, useState } from "react";
import { useKeenSlider } from "keen-slider/react";
import { AnimationOnScroll } from "react-animation-on-scroll";
import { useMediaQuery } from "usehooks-ts";
import { marketingFormats } from "@/content";

export function MarketingFormats() {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const [domReady, setDomReady] = useState(false);
  const [ref] = useKeenSlider({
    slides: {
      perView: 1.3,
      spacing: 18,
      origin: "center",
    },
  });

  useEffect(() => {
    setDomReady(true);
  }, []);

  return (
    <AnimationOnScroll animateIn="animate__fadeIn" animateOnce>
      <div className="container mx-auto max-w-7xl pt-6 md:pt-12 pb-12 md:pb-24 md:px-12 flex flex-col gap-12 md:gap-16 items-center">
        <h2 className="text-[30px] md:text-[42px] font-bold text-center px-2">
          Marketing formats
        </h2>
        {isMobile && domReady ? (
          <div ref={ref} className="keen-slider">
            {marketingFormats.map((x) => (
              <div
                key={x.title}
                className="keen-slider__slide flex flex-col gap-6 bg-gray-100 min-h-[200px] p-6 rounded-3xl"
              >
                <div className="flex-shrink-0 w-24 h-24 bg-gray-400 rounded" />
                <div className="flex flex-col gap-4 justify-between">
                  <div>
                    <h3 className="text-xl font-bold pb-2">{x.title}</h3>
                    <p className="text-base font-light">{x.description}</p>
                  </div>
                  <div className="flex gap-2 text-sm">
                    <span>Additional:</span>
                    <span>Some metric or anything</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-x-8 gap-y-6">
            {marketingFormats.map((x) => (
              <div
                key={x.title}
                className="flex gap-8 bg-gray-100 min-h-[200px] p-6 rounded-3xl"
              >
                <div className="flex-shrink-0 w-24 h-24 bg-gray-400 rounded" />
                <div className="flex flex-col gap-4 justify-between">
                  <div>
                    <h3 className="text-2xl font-bold pb-2">{x.title}</h3>
                    <p className="text-lg font-light">{x.description}</p>
                  </div>
                  <div className="flex gap-2">
                    <span>Additional:</span>
                    <span>Some metric or anything</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AnimationOnScroll>
  );
}
