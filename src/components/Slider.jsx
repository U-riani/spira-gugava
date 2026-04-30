// src/components/Slider.jsx

import { useState } from "react";

export default function Slider({
  title,
  items,
  perPage,
  gridClass,
  renderItem,
  sectionId,
}) {
  const [page, setPage] = useState(0);

  const totalPages = Math.ceil(items.length / perPage);
  const start = page * perPage;
  const end = Math.min(start + perPage, items.length);
  const visibleItems = items.slice(start, end);

  const next = () => setPage((current) => (current + 1) % totalPages);
  const prev = () => setPage((current) => (current - 1 + totalPages) % totalPages);

  return (
    <section id={sectionId} className="min-h-screen border-b border-[#1a1a1a] px-[60px] pb-[60px] pt-[120px] max-md:px-5 max-md:pb-10 max-md:pt-20">
      <div className="stagger visible">
        <h2 className="mb-[30px] text-4xl font-semibold uppercase tracking-[6px] text-white max-md:text-[22px] max-md:tracking-[4px]">
          {title}
        </h2>
      </div>

      <div className="mt-10">
        <div className={gridClass}>
          {visibleItems.map((item) => renderItem(item))}
        </div>

        <div className="mt-8 flex items-center gap-6">
          <button onClick={prev} className="slider-btn">
            ←
          </button>
          <span className="text-xs tracking-[3px] text-[#555]">
            {start + 1} — {end} / {items.length}
          </span>
          <button onClick={next} className="slider-btn">
            →
          </button>
        </div>
      </div>
    </section>
  );
}