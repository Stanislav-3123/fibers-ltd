import Link from "next/link";
import { SendCV } from "./SendCV";

type DescriptionProps = {
  title: string;
  description: {
    intro?: string | null;
    outro?: string | null;
    blocks: {
      title: string;
      titleAdditional?: string | null;
      outro?: string | null;
      items: string[];
    }[];
  };
};

export function Description({
  title,
  description: { intro, outro, blocks },
}: DescriptionProps) {
  return (
    <div className="flex flex-col pt-20 pb-12 px-5">
      <div className="mx-auto flex flex-col gap-9 p-5 md:p-10 lg:p-[60px] mb-12 bg-neutral-100 w-full max-w-[660px] md:max-w-[700px] lg:max-w-[880px]">
        <h2 className="text-2xl md:text-[26px] lg:text-[28px] font-bold">
          {title}
        </h2>
        <div>
          {intro && (
            <p className="pb-8 font-light md:text-lg lg:text-xl">{intro}</p>
          )}
          {blocks.map(({ title, titleAdditional, outro, items }) => (
            <div key={title} className="pb-6 font-light md:text-lg lg:text-xl">
              <span>
                <h3 className="font-bold inline pr-2">{title}</h3>
                {titleAdditional && <span>{titleAdditional}</span>}
              </span>
              <ul className="list-disc pt-1 pl-5">
                {items.map((x) => (
                  <li key={x} className="pb-0.5">
                    {x}
                  </li>
                ))}
              </ul>
              {outro && <p className="pt-3">{outro}</p>}
            </div>
          ))}
          {outro && (
            <p className="pb-4 font-bold md:text-lg lg:text-xl">{outro}</p>
          )}
        </div>
        <SendCV />
      </div>
      <Link
        className="group mx-auto flex items-center gap-3 p-2 font-light md:text-lg"
        href="/vacancies"
      >
        <svg
          className="w-8 h-8 rotate-180"
          version="1.1"
          x="0px"
          y="0px"
          viewBox="0 0 36 36"
        >
          <g>
            <path d="M18,0C8,0,0,8,0,18s8,18,18,18s18-8,18-18S27.9,0,18,0z M18,33.6c-8.6,0-15.6-7-15.6-15.6S9.4,2.4,18,2.4s15.6,7,15.6,15.6S26.6,33.6,18,33.6z" />
            <polyline points="14.6,11.4 22.8,19.7 24.6,17.9 16.3,9.7" />
            <polyline points="16.3,26.2 24.6,17.9 22.8,16.2 14.6,24.5" />
          </g>
        </svg>
        <span className="underline-offset-2 group-hover:underline">
          Back to Vacancies
        </span>
      </Link>
    </div>
  );
}
