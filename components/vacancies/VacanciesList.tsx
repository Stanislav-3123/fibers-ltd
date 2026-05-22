"use client";
import Image from "next/image";
import Link from "next/link";
import { AnimationOnScroll } from "react-animation-on-scroll";
import { vacancies } from "@/content/vacancies";

export function VacanciesList() {
  return (
    <div className="pt-16 px-5 mx-auto grid justify-center gap-10 lg:grid-cols-3 lg:max-w-[980px] lg:gap-5 lg:gap-y-20 xl:max-w-[1200px] xl:gap-10 xl:gap-y-28">
      {vacancies.map(({ slug, title, icon: image, shortDescription }) => (
        <AnimationOnScroll key={slug} animateIn="animate__fadeIn" animateOnce>
          <Link
            className="pt-9 pb-12 px-6 max-w-[600px] flex flex-col gap-9 border-2 border-black lg:min-h-[550px]"
            href={`/vacancies/${slug}`}
          >
            <Image
              className="mx-auto aspect-square"
              src={image}
              alt={title}
              width={100}
              height={100}
            />
            <h2 className="text-center text-xl md:text-[22px] lg:text-2xl font-bold">
              {title}
            </h2>
            <p className="font-light whitespace-pre-wrap">{shortDescription}</p>
            <button className="self-center flex items-center h-[60px] mt-auto px-[30px] bg-black text-white rounded-[30px]">
              More
            </button>
          </Link>
        </AnimationOnScroll>
      ))}
    </div>
  );
}
