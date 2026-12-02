import React, { useEffect, useState } from 'react';

export default function CustomCursor() {
  const [ripples, setRipples] = useState([]);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timeouts = new Set();

    const onPointerDown = (e) => {
      const id = Date.now() + Math.random();
      const x = e.clientX;
      const y = e.clientY;

      setRipples((prev) => [...prev.slice(-5), { id, x, y }]);

      const timer = setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
        timeouts.delete(timer);
      }, 680);
      timeouts.add(timer);
    };

    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', onPointerDown);
      timeouts.forEach((t) => clearTimeout(t));
    };
  }, []);

  if (ripples.length === 0) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
      aria-hidden="true"
    >
      {ripples.map((r) => (
        <React.Fragment key={r.id}>
          {/* Primary expanding ripple ring */}
          <span
            style={{
              left: `${r.x}px`,
              top: `${r.y}px`,
              animation: 'kuruClickRippleOuter 0.62s cubic-bezier(0.16, 1, 0.3, 1) forwards',
            }}
            className="fixed rounded-full border-2 border-[#FE5A00] will-change-transform"
          />
          {/* Secondary softer amber echo ring */}
          <span
            style={{
              left: `${r.x}px`,
              top: `${r.y}px`,
              animation: 'kuruClickRippleInner 0.52s cubic-bezier(0.16, 1, 0.3, 1) 0.05s forwards',
            }}
            className="fixed rounded-full border border-[#FAAD36]/90 bg-[#FE5A00]/15 will-change-transform opacity-0"
          />
        </React.Fragment>
      ))}
      <style>{`
        @keyframes kuruClickRippleOuter {
          0% {
            width: 12px;
            height: 12px;
            opacity: 0.95;
            transform: translate(-50%, -50%) scale(0.5);
          }
          100% {
            width: 68px;
            height: 68px;
            opacity: 0;
            transform: translate(-50%, -50%) scale(1.15);
          }
        }
        @keyframes kuruClickRippleInner {
          0% {
            width: 8px;
            height: 8px;
            opacity: 0.85;
            transform: translate(-50%, -50%) scale(0.4);
          }
          100% {
            width: 44px;
            height: 44px;
            opacity: 0;
            transform: translate(-50%, -50%) scale(1.05);
          }
        }
      `}</style>
    </div>
  );
}
