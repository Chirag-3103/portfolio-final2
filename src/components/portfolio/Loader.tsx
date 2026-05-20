import { useEffect, useState } from "react";

export function Loader() {
  const [hidden, setHidden] = useState(false);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const f = setTimeout(() => setFading(true), 1200);
    const h = setTimeout(() => setHidden(true), 1800);
    return () => {
      clearTimeout(f);
      clearTimeout(h);
    };
  }, []);

  if (hidden) return null;
  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-background transition-opacity duration-500 ${
        fading ? "opacity-0" : "opacity-100"
      }`}
    >
      <div className="flex flex-col items-center gap-3" style={{ animation: "fade-in 0.6s ease-out" }}>
        <div className="text-xl font-semibold tracking-tight">
          Chirag Kumar<span className="text-[var(--accent)]">.</span>
        </div>
        <div className="h-px w-12 bg-border overflow-hidden relative">
          <div
            className="absolute inset-y-0 left-0 w-full bg-[var(--accent)]"
            style={{ animation: "fade-in 1.2s ease-out" }}
          />
        </div>
      </div>
    </div>
  );
}
