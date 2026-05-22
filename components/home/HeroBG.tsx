"use client";

import { useEffect, useState } from "react";
import { useMediaQuery } from "usehooks-ts";

export function HeroBG() {
  const [domLoaded, setDomLoaded] = useState(false);
  const isNotMobile = useMediaQuery("(min-width: 768px)");

  useEffect(() => {
    setDomLoaded(true);
  }, []);

  return (
    <div className="absolute left-0 top-0 right-0 h-screen overflow-hidden -z-10 bg-black">
      <div className="absolute inset-0 bg-[url('/images/hero-bg-mobile.jpg')] bg-cover bg-bottom md:hidden" />
      {domLoaded && isNotMobile && (
        <iframe
          className="w-[120vw] aspect-video -ml-[10vw] -translate-y-[15%]"
          src="https://www.youtube.com/embed/i_sc6w65pOs?autoplay=1&loop=1&enablejsapi=1&playerapiid=featuredytplayer&controls=0&modestbranding=1&rel=0&showinfo=0&color=white&iv_load_policy=3&theme=light&wmode=transparent&origin=http://fibersltd.com&playlist=i_sc6w65pOs&mute=1&hd=1"
          title="Amazing Hologram of Earth | 1 Hour 4K Relaxing Screensaver! 60FPS for Meditation. Relax music"
          allow="fullscreen"
          frameBorder="0"
        />
      )}
    </div>
  );
}
