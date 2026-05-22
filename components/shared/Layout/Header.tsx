"use client";
import { useState } from "react";
import { HeaderNavigation } from "./HeaderNavigation";

type HeaderProps = {
  hasBG?: boolean;
  navToMain?: boolean;
};

export function Header({ hasBG = false, navToMain = false }: HeaderProps) {
  const [isMenuOpened, setMenuOpened] = useState(false);

  return (
    <>
      <header
        className={`relative px-7 md:px-10 h-[72px] md:h-[100px] flex justify-between items-center text-white z-10 bg-black md:bg-transparent ${
          hasBG ? "!bg-black" : ""
        }`}
      >
        <a
          href="/"
          className="text-lg tracking-[1.5px] font-bold uppercase md:normal-case"
        >
          Fibers
        </a>
        <button
          className="w-8 h-6 flex md:hidden flex-col justify-between"
          onClick={() => setMenuOpened((v) => !v)}
        >
          <span
            className={`w-full h-[3px] bg-white rounded origin-top-right transition-all duration-300 ${
              isMenuOpened && "w-[30px] -rotate-45"
            }`}
          />
          <span
            className={`w-full h-[3px] bg-white rounded transition-all duration-300 ${
              isMenuOpened && "scale-0"
            }`}
          />
          <span
            className={`w-full h-[3px] bg-white rounded origin-bottom-right transition-all duration-300 ${
              isMenuOpened && "w-[30px] rotate-45"
            }`}
          />
        </button>
        <HeaderNavigation className="hidden md:flex" navToMain={navToMain} />
      </header>
      <div
        className={`absolute w-screen top-[72px] md:top-[100px] pt-8 pb-12 flex md:hidden flex-col bg-black items-center text-white z-10 transition-all origin-top ${
          isMenuOpened ? "scale-y-100" : "scale-y-0"
        }`}
      >
        <HeaderNavigation
          className="flex-col"
          direction="vertical"
          navToMain={navToMain}
          onNavigate={() => setMenuOpened(false)}
        />
      </div>
    </>
  );
}
