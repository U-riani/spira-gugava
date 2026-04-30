// rc/components/Curtain.jsx

import { useEffect, useState } from "react";

export default function Curtain() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setOpen(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={`fixed left-0 top-0 z-[99999] h-full w-full origin-top bg-black transition-transform duration-[1200ms] ease-[cubic-bezier(0.77,0,0.18,1)] ${
        open ? "origin-bottom scale-y-0" : "scale-y-100"
      }`}
    />
  );
}