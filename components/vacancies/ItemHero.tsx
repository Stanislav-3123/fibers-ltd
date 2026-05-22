import { ScrollToContent } from "../shared";

type ListHeroProps = {
  image: string;
};

export function ItemHero({ image }: ListHeroProps) {
  return (
    <>
      <div
        className="absolute left-0 top-0 right-0 h-screen overflow-hidden -z-10 bg-center bg-cover"
        style={{ backgroundImage: `url("${image}")` }}
      />
      <div className="relative h-screen -mt-[72px] md:-mt-[100px] flex items-center justify-center bg-gradient-to-b from-black/70 to-black/70 text-white">
        {/* <div className="flex flex-col gap-10 text-center">
          <AnimationOnScroll animateIn="animate__fadeInUp" animateOnce>
            <h1 className="text-3xl md:text-7xl leading-[1.15] font-bold uppercase">
              {title}
            </h1>
          </AnimationOnScroll>
        </div> */}
        <ScrollToContent />
      </div>
    </>
  );
}
