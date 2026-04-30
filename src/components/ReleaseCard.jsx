// src/components/ReleaseCard.jsx

import { useEffect, useState } from "react";

export default function ReleaseCard({
  release,
  activeRelease,
  previousRelease,
  setActiveRelease,
}) {
  const [reloadKey, setReloadKey] = useState(0);

  const isActive = activeRelease === release.title;

  useEffect(() => {
    if (previousRelease === release.title) {
      setReloadKey((prev) => prev + 1);
    }
  }, [previousRelease, release.title]);

  const activatePlayer = () => {
    if (!isActive) {
      setActiveRelease(release.title);
    }
  };

  return (
    <div className=" flex flex-col gap-3">
      <div className="relative">
        <iframe
          key={reloadKey}
          src={release.src}
          title={release.title}
          seamless={true}
          className="min-h-[500px] w-full border-0 opacity-85 transition-opacity duration-300 hover:opacity-100"
        />

        {!isActive && (
          <button
            type="button"
            onClick={activatePlayer}
            className="absolute  inset-0 flex items-center justify-center bg-black/70 text-xs uppercase tracking-[3px] text-white transition hover:bg-black/55"
          >
            Activate Player
          </button>
        )}
      </div>

      <div>
        <h3 className="text-[13px] uppercase tracking-[3px] text-white">
          {release.title}
        </h3>
        <p className="mt-1 text-xs tracking-[2px] text-[#555]">
          {release.artist}
        </p>
      </div>
    </div>
  );
}
