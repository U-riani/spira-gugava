// src/components/Stagger.jsx

import { useEffect, useRef, useState } from "react";

export default function Stagger({ children, className = "" }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.15 }
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`stagger ${visible ? "visible" : ""} ${className}`}>
      {children}
    </div>
  );
}