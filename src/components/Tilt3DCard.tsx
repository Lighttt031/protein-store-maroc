import React, { useRef } from 'react';

interface Tilt3DCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  glareOpacity?: number;
  scaleOnHover?: number;
}

export function Tilt3DCard({
  children,
  className = '',
  maxTilt = 7,
  glareOpacity = 0.14,
  scaleOnHover = 1.015,
}: Tilt3DCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || typeof window === 'undefined') return;

    // Disable 3D mouse tracking on touch devices or reduced-motion preference
    if (
      !window.matchMedia('(pointer: fine)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const rx = ((0.5 - py) * 2 * maxTilt).toFixed(2);
    const ry = ((px - 0.5) * 2 * maxTilt).toFixed(2);
    const gx = (px * 100).toFixed(1);
    const gy = (py * 100).toFixed(1);

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      el.setAttribute('data-tilting', 'true');
      el.style.setProperty('--rx', `${rx}deg`);
      el.style.setProperty('--ry', `${ry}deg`);
      el.style.setProperty('--gx', `${gx}%`);
      el.style.setProperty('--gy', `${gy}%`);
      el.style.setProperty('--glare-opacity', String(glareOpacity));
      el.style.setProperty('--scale', String(scaleOnHover));
    });
  };

  const handleMouseLeave = () => {
    const el = ref.current;
    if (!el) return;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    el.removeAttribute('data-tilting');
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
    el.style.setProperty('--glare-opacity', '0');
    el.style.setProperty('--scale', '1');
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`tilt-3d-root relative ${className}`}
    >
      {children}
      <div
        aria-hidden="true"
        className="tilt-3d-glare pointer-events-none absolute inset-0 rounded-[inherit] z-20"
      />
    </div>
  );
}
