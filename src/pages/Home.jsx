// src/pages/Home.jsx

import HeroWave from "../components/HeroWave";
import Slider from "../components/Slider";
import Stagger from "../components/Stagger";
import { releases } from "../data/releases";
import { podcasts } from "../data/podcasts";

export default function Home() {
  return (
    <>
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
        className="flex min-h-0 items-center justify-center border-b border-[#1a1a1a] px-[60px] py-[120px] max-md:px-5"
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
        gridClass="grid grid-cols-4 gap-6 max-md:grid-cols-1"
        renderItem={(release) => (
          <div key={release.title} className="flex flex-col gap-3">
            <iframe
              src={release.src}
              title={release.title}
              seamless="true"
              className="h-[450px] w-full border-0 opacity-85 transition-opacity duration-300 hover:opacity-100 max-md:h-[380px]"
            />
            <div>
              <h3 className="text-[13px] uppercase tracking-[3px] text-white">
                {release.title}
              </h3>
              <p className="mt-1 text-xs tracking-[2px] text-[#555]">
                {release.artist}
              </p>
            </div>
          </div>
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
    </>
  );
}