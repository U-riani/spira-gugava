// src/pages/Home.jsx

import { useState } from "react";
import HeroWave from "../components/HeroWave";
import Slider from "../components/Slider";
import Stagger from "../components/Stagger";
import ReleaseCard from "../components/ReleaseCard";
import { releases } from "../data/releases";
import { podcasts } from "../data/podcasts";

export default function Home() {
  const [activeRelease, setActiveRelease] = useState(null);
  const [previousRelease, setPreviousRelease] = useState(null);

  const handleActivateRelease = (title) => {
    setPreviousRelease(activeRelease);
    setActiveRelease(title);
  };
  return (
    <div>
      <section
        id="home"
        className="relative flex h-screen min-h-screen items-center justify-center overflow-hidden p-0"
      >
        <HeroWave />

        <div className="relative z-10 text-center">
          <h1 className="mb-4 text-[100px] font-bold tracking-[20px] text-white max-md:text-[42px] max-md:tracking-[6px]">
            Spira Records
          </h1>
          <p className="px-5 text-sm uppercase tracking-[4px] text-[#888] max-md:text-[11px] max-md:tracking-[2px]">
            Deep and hypnotic techno record label
          </p>
        </div>
      </section>

      <section
        id="intro"
        className="max-w-[1000px] mx-auto flex min-h-0 items-center justify-center border-b border-[#1a1a1a] px-[60px] py-[120px] max-md:px-5"
      >
        <Stagger className="flex max-w-[780px] flex-col gap-8 text-center">
          <p className="text-[17px] leading-[2] tracking-[0.5px] text-[#888]">
            Spira Records is an independent techno label from Tbilisi, Georgia.
            Our music is deep, hypnotic, and built around one idea — the power
            of a breath. The name comes from the Latin word "spīrāre", meaning
            "to breathe."
          </p>
          <p className="text-[15px] italic leading-[1.9] tracking-[1px] text-[#555]">
            The concept is rooted in the powerful metaphor of a deep breath — a
            moment of mindfulness, inspiration and transformation.
          </p>
        </Stagger>
      </section>

      <Slider
        sectionId="releases"
        title="Releases"
        items={releases}
        perPage={4}
        gridClass="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        renderItem={(release) => (
          <ReleaseCard
            key={release.title}
            release={release}
            activeRelease={activeRelease}
            previousRelease={previousRelease}
            setActiveRelease={handleActivateRelease}
          />
        )}
      />

      <Slider
        sectionId="podcasts"
        title="Podcasts"
        items={podcasts}
        perPage={3}
        gridClass="grid grid-cols-3 gap-6 max-md:grid-cols-1"
        renderItem={(podcast) => (
          <div key={podcast.title} className="flex flex-col gap-3">
            <iframe
              src={podcast.src}
              title={podcast.title}
              scrolling="no"
              frameBorder="no"
              allow="autoplay"
              className="h-[450px] w-full border-0 opacity-85 transition-opacity duration-300 hover:opacity-100 max-md:h-[280px]"
            />
            <p className="text-xs uppercase tracking-[2px] text-[#555]">
              {podcast.title}
            </p>
          </div>
        )}
      />
    </div>
  );
}
