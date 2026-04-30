// src/pages/About.jsx

import Stagger from "../components/Stagger";
import { artists } from "../data/artists";

export default function About() {
  return (
    <>
      <section className="flex min-h-0 items-center justify-center border-b border-[#1a1a1a] px-[60px] pb-10 pt-[120px] text-center">
        <Stagger>
          <h1 className="text-[42px] font-bold uppercase leading-[1.3] tracking-[6px] text-white max-md:text-[28px] max-md:tracking-[3px]">
            A BREATH OF DEEP AND
            <br />
            HYPNOTIC TECHNO
          </h1>
        </Stagger>
      </section>

      <section className="flex min-h-0 justify-center border-b border-[#1a1a1a] px-[60px] py-10 max-md:px-5">
        <Stagger className="max-w-[680px] text-center">
          <p className="mb-4 text-[15px] leading-[1.9] tracking-[0.5px] text-[#999]">
            Welcome to the world of Spira Records, an independent record label
            based in Tbilisi, Georgia, that pulsates to the rhythm of deep and
            hypnotic Techno. The name comes from the Latin verb "spīrāre", which
            means "to breathe".
          </p>
          <p className="mb-4 text-[15px] leading-[1.9] tracking-[0.5px] text-[#999]">
            The concept is rooted in the powerful metaphor of a deep breath - a
            moment of mindfulness, inspiration and transformation.
          </p>
        </Stagger>
      </section>

      <section className="min-h-0 border-b border-[#1a1a1a] px-[60px] py-10 text-center max-md:px-5">
        <Stagger>
          <h2 className="mb-2 text-2xl uppercase tracking-[6px] text-white">
            The Heartbeat of Spira
          </h2>
          <p className="mb-8 text-xs uppercase tracking-[3px] text-[#444]">
            Two dynamic musicians from Tbilisi, Georgia
          </p>
        </Stagger>

        <Stagger className="mx-auto grid max-w-[900px] grid-cols-2 gap-6 max-md:grid-cols-1">
          {artists.map((artist) => (
            <div
              key={artist.name}
              className="artist-card group relative min-h-[480px] overflow-hidden border border-[#1a1a1a] bg-cover bg-center bg-no-repeat transition-colors duration-300 hover:border-[#444] max-md:min-h-[380px]"
              style={{ backgroundImage: `url(${artist.image})` }}
            >
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/95 via-black/60 to-transparent p-8">
                <div>
                  <h3 className="mb-1.5 text-lg tracking-[4px] text-white">
                    {artist.name}
                  </h3>
                  <span className="mb-3.5 block text-[11px] uppercase tracking-[4px] text-[#888]">
                    {artist.alias}
                  </span>
                  <p className="translate-y-2.5 text-[13px] leading-[1.8] text-[#aaa] opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 max-md:translate-y-0 max-md:opacity-100">
                    {artist.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </Stagger>
      </section>

      <section className="flex min-h-0 justify-center border-b border-[#1a1a1a] px-[60px] py-10 max-md:px-5">
        <Stagger className="max-w-[680px] text-center">
          <p className="mb-4 text-[15px] leading-[1.9] tracking-[0.5px] text-[#999]">
            We see our label as an instrument for transmitting positive energy
            and artistic inspiration, fostering a global network of techno
            communities that find inspiration in our releases.
          </p>
        </Stagger>
      </section>
    </>
  );
}