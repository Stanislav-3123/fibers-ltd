"use client";
import { AnimationOnScroll } from "react-animation-on-scroll";

export function About() {
  return (
    <AnimationOnScroll animateIn="animate__fadeIn" animateOnce>
      <div className="container max-w-5xl px-5 mx-auto">
        <h2 className="text-[30px] md:text-[64px] font-bold pb-10 text-center">
          About Us
        </h2>
        <p className="text-xl md:text-2xl font-[Arial] leading-[1.4] md:leading-normal">
          Fibers is a global leader in providing information, analytical,
          marketing and advertising services to organizations and consumers to
          help manage the risk and reward of commercial and financial decisions.
          Our data fusion methodology that helps us link, match and tap into the
          awesome combined power of that data; and our knowledgeable and
          passionate team, who stewards the information with expertise, and in
          accordance with local legislation around the world. Our talented
          engineers provide world-class services using the latest technologies
          and agile methodologies. We go beyond software to help companies
          improve their competitiveness and deliver the best experiences.We are
          specialists in international data collection and fieldwork
          consultancy. Whether your business is a Saas or an online shop or
          service, you need a steady and consistent stream of traffic to be
          successful. It&apos;s a crowded marketplace, but if you choose the
          right channels and put in place a strong funnel, your main concern
          will be fine-tuning your product.
        </p>
        <p className="pt-5 md:pt-8 text-xl md:text-2xl font-[Arial] leading-[1.4] md:leading-normal">
          Our company works according to the principle of individual approach to
          every client!
        </p>
      </div>
    </AnimationOnScroll>
  );
}
