import { useEffect, useState } from 'react';

interface TrailDot {
  id: number;
  x: number;
  y: number;
}

/**
 * Subtle desktop-only Azalea & Soft Lilac beauty sparkle cursor accent.
 */
export function BeautyCursor() {
  const [enabled, setEnabled] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100, visible: false });
  const [trail, setTrail] = useState<TrailDot[]>([]);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const evaluate = () => {
      setEnabled(finePointer.matches && !reducedMotion.matches);
    };

    evaluate();
    finePointer.addEventListener('change', evaluate);
    reducedMotion.addEventListener('change', evaluate);

    return () => {
      finePointer.removeEventListener('change', evaluate);
      reducedMotion.removeEventListener('change', evaluate);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let lastTrailTime = 0;
    let idCounter = 0;

    const handleMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY, visible: true });

      const now = Date.now();
      if (now - lastTrailTime > 55) {
        lastTrailTime = now;
        idCounter += 1;
        const newDot = { id: idCounter, x: e.clientX, y: e.clientY };
        setTrail((prev) => [...prev.slice(-5), newDot]);
      }
    };

    const handleLeave = () => {
      setPos((prev) => ({ ...prev, visible: false }));
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [enabled]);

  if (!enabled || !pos.visible) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      {trail.map((dot, idx) => (
        <span
          key={dot.id}
          style={{
            transform: `translate3d(${dot.x - 3}px, ${dot.y - 3}px, 0) scale(${0.4 + idx * 0.12})`,
            opacity: 0.2 + idx * 0.08,
          }}
          className={`absolute top-0 left-0 w-1.5 h-1.5 rounded-full transition-opacity duration-300 ${
            idx % 2 === 0 ? 'bg-[#f5bccb]' : 'bg-[#c3abd8]'
          }`}
        />
      ))}

      <svg
        viewBox="0 0 24 24"
        style={{
          transform: `translate3d(${pos.x + 10}px, ${pos.y + 10}px, 0)`,
        }}
        className="absolute top-0 left-0 w-4 h-4 text-[#c80d62] opacity-80 drop-shadow-[0_2px_6px_rgba(200,13,98,0.3)]"
      >
        <path
          d="M12 1 C13 8 16 11 23 12 C16 13 13 16 12 23 C11 16 8 13 1 12 C8 11 11 8 12 1 Z"
          fill="currentColor"
        />
      </svg>
    </div>
  );
}
