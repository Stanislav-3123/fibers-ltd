"use client";
import { AnimationOnScroll } from "react-animation-on-scroll";

export function WhyChooseUs() {
  return (
    <div className="flex flex-col items-center px-8 py-24 md:py-32 bg-[#eeeeee]">
      <AnimationOnScroll animateIn="animate__fadeIn" animateOnce>
        <div className="text-center md:w-[560px] pb-16 md:pb-28">
          <h2 className="text-[30px] md:text-[42px] font-bold pb-5 md:pb-10">
            Why choose us
          </h2>
          <p className="text-lg md:text-2xl font-[Arial] font-light'">
            Everyday we work hard to make life of our clients better and
            happier.
          </p>
        </div>
      </AnimationOnScroll>
      <div className="flex flex-col md:flex-row flex-wrap max-w-6xl w-full mx-auto">
        <AnimationOnScroll
          className="flex flex-col md:flex-row w-full md:w-1/2 min-h-[290px] bg-white"
          animateIn="animate__fadeIn"
          animateOnce
        >
          <div className="relative w-full md:w-1/2 px-12 md:px-7 py-24 md:py-6 flex flex-col justify-center after:hidden md:after:block after:absolute after:w-0 after:h-0 after:top-1/2 after:-right-10 after:-translate-y-1/2 after:border-[20px] after:border-transparent after:border-l-white">
            <h3 className="text-xl font-bold pb-5">High quality</h3>
            <p className="font-[Arial]">
              We are the leading company by delivering quality and value to our
              clients.
            </p>
          </div>
          <div className="w-full md:w-1/2 aspect-square md:aspect-auto bg-[url('/images/why-us-quality.jpg')] bg-cover bg-center" />
        </AnimationOnScroll>
        <AnimationOnScroll
          className="flex flex-col md:flex-row w-full md:w-1/2 min-h-[290px] bg-white"
          animateIn="animate__fadeIn"
          animateOnce
        >
          <div className="relative w-full md:w-1/2 px-12 md:px-7 py-24 md:py-6 flex flex-col justify-center after:hidden md:after:block md:after:absolute after:w-0 after:h-0 after:top-1/2 after:-right-10 after:-translate-y-1/2 after:border-[20px] after:border-transparent after:border-l-white">
            <h3 className="text-xl font-bold pb-5">Support</h3>
            <p className="font-[Arial]">
              Our support team is always ready to answer your questions. Happy
              to help you at 24/7.
            </p>
          </div>
          <div className="w-full md:w-1/2 aspect-square md:aspect-auto bg-[url('/images/why-us-support.jpg')] bg-cover bg-center" />
        </AnimationOnScroll>
        <AnimationOnScroll
          className="flex flex-col md:flex-row w-full md:w-1/2 min-h-[290px] bg-white"
          animateIn="animate__fadeIn"
          animateOnce
        >
          <div className="relative w-full md:w-1/2 px-12 md:px-7 py-24 md:py-6 flex flex-col justify-center order-1 md:order-2 after:hidden md:after:block after:absolute after:w-0 after:h-0 after:top-1/2 after:-left-10 after:-translate-y-1/2 after:border-[20px] after:border-transparent after:border-r-white">
            <h3 className="text-xl font-bold pb-5">Experience</h3>
            <p className="font-[Arial]">
              All our professionals have lots of years of experience in IT
              field. They use their knowledge to make our clients life better.
            </p>
          </div>
          <div className="w-full md:w-1/2 aspect-square md:aspect-auto bg-[url('/images/why-us-experience.jpg')] bg-cover bg-center order-2 md:order-1" />
        </AnimationOnScroll>
        <AnimationOnScroll
          className="flex flex-col md:flex-row w-full md:w-1/2 min-h-[290px] bg-white"
          animateIn="animate__fadeIn"
          animateOnce
        >
          <div className="relative w-full md:w-1/2 px-12 md:px-7 py-24 md:py-6 flex flex-col justify-center order-1 md:order-2 after:hidden md:after:block after:absolute after:w-0 after:h-0 after:top-1/2 after:-left-10 after:-translate-y-1/2 after:border-[20px] after:border-transparent after:border-r-white">
            <h3 className="text-xl font-bold pb-5">Individual Approach</h3>
            <p className="font-[Arial]">
              Our company works according to the principle of individual
              approach to every client. This method lets us to get success in
              problems of all levels.
            </p>
          </div>
          <div className="w-full md:w-1/2 aspect-square md:aspect-auto bg-[url('/images/why-us-approach.jpg')] bg-cover bg-center order-2 md:order-1" />
        </AnimationOnScroll>
      </div>
    </div>
  );
}
