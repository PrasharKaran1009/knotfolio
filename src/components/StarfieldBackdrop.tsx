import React from 'react';

const STARS = [
  { x: 6, y: 12, s: 1.5, d: 4.2, delay: 0.2 },
  { x: 14, y: 28, s: 1.2, d: 5.5, delay: 1.1 },
  { x: 22, y: 8, s: 2, d: 3.8, delay: 0.5 },
  { x: 31, y: 19, s: 1.2, d: 6.0, delay: 2.0 },
  { x: 42, y: 7, s: 1.5, d: 4.8, delay: 0.7 },
  { x: 54, y: 14, s: 1.2, d: 5.2, delay: 1.6 },
  { x: 66, y: 9, s: 2, d: 4.4, delay: 0.4 },
  { x: 77, y: 21, s: 1.5, d: 5.8, delay: 2.3 },
  { x: 88, y: 11, s: 1.2, d: 4.1, delay: 0.9 },
  { x: 94, y: 27, s: 1.8, d: 5.0, delay: 1.4 },
  { x: 9, y: 48, s: 1.4, d: 5.4, delay: 0.3 },
  { x: 18, y: 62, s: 1.8, d: 4.6, delay: 1.9 },
  { x: 27, y: 42, s: 1.2, d: 6.2, delay: 0.8 },
  { x: 73, y: 44, s: 1.5, d: 4.9, delay: 1.2 },
  { x: 84, y: 58, s: 1.2, d: 5.6, delay: 2.5 },
  { x: 92, y: 51, s: 1.8, d: 4.3, delay: 0.6 },
  { x: 7, y: 82, s: 1.6, d: 5.1, delay: 1.7 },
  { x: 19, y: 91, s: 1.2, d: 4.5, delay: 0.1 },
  { x: 34, y: 84, s: 1.5, d: 5.9, delay: 2.1 },
  { x: 63, y: 88, s: 1.4, d: 4.7, delay: 1.3 },
  { x: 79, y: 79, s: 1.8, d: 5.3, delay: 0.5 },
  { x: 91, y: 89, s: 1.2, d: 4.0, delay: 1.8 },
] as const;

export default function StarfieldBackdrop() {
  return (
    <div aria-hidden="true" className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {STARS.map((star, idx) => (
        <span
          key={idx}
          className="absolute rounded-full bg-[#F2EFFA] animate-star-twinkle"
          style={
            {
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.s}px`,
              height: `${star.s}px`,
              '--twinkle-duration': `${star.d}s`,
              '--twinkle-delay': `${star.delay}s`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
