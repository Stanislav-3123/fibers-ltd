"use client";
import Image from "next/image";
import { AnimationOnScroll } from "react-animation-on-scroll";
import { galleryImages } from "@/content/about";

export function Gallery() {
  return (
    <div className="container max-w-7xl mx-auto px-5 grid md:grid-cols-3 gap-5 justify-center">
      {galleryImages.map((img, idx) => (
        <AnimationOnScroll key={idx} animateIn="animate__fadeIn" animateOnce>
          <Image
            className="aspect-square object-cover rounded"
            src={img}
            alt={`Gallery image ${idx}`}
            width={360}
            height={360}
          />
        </AnimationOnScroll>
      ))}
    </div>
  );
}
