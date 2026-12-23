import React, { useEffect, useRef, useState } from 'react';
import { Heart } from 'lucide-react';

interface FavoriteHeartButtonProps {
  isFav: boolean;
  justFavorited: boolean;
  onClick: (e: React.MouseEvent) => void;
  className?: string;
}

interface BurstParticle {
  angleDeg: number;
  distancePx: number;
  sizePx: number;
  color: string;
  delayMs: number;
  shape: 'circle' | 'diamond' | 'heart';
}

interface FloatingParticle {
  driftX: number;
  riseY: number;
  sizePx: number;
  color: string;
  delayMs: number;
  durationMs: number;
  shape: 'heart' | 'sparkle' | 'dot';
}

const BURST_PARTICLES: BurstParticle[] = [
  { angleDeg: 0, distancePx: 30, sizePx: 6, color: '#A65B45', delayMs: 0, shape: 'heart' },
  { angleDeg: 32, distancePx: 25, sizePx: 5, color: '#F59E0B', delayMs: 25, shape: 'diamond' },
  { angleDeg: 64, distancePx: 32, sizePx: 4.5, color: '#E8BFA7', delayMs: 10, shape: 'circle' },
  { angleDeg: 95, distancePx: 28, sizePx: 6, color: '#F43F5E', delayMs: 35, shape: 'heart' },
  { angleDeg: 128, distancePx: 26, sizePx: 4.5, color: '#435B50', delayMs: 15, shape: 'diamond' },
  { angleDeg: 158, distancePx: 32, sizePx: 5, color: '#F59E0B', delayMs: 40, shape: 'circle' },
  { angleDeg: 192, distancePx: 28, sizePx: 6, color: '#A65B45', delayMs: 10, shape: 'heart' },
  { angleDeg: 222, distancePx: 25, sizePx: 4.5, color: '#E8BFA7', delayMs: 30, shape: 'diamond' },
  { angleDeg: 255, distancePx: 31, sizePx: 5, color: '#F43F5E', delayMs: 20, shape: 'circle' },
  { angleDeg: 286, distancePx: 27, sizePx: 6, color: '#F59E0B', delayMs: 45, shape: 'heart' },
  { angleDeg: 316, distancePx: 31, sizePx: 4.5, color: '#435B50', delayMs: 15, shape: 'circle' },
  { angleDeg: 342, distancePx: 24, sizePx: 5, color: '#E8BFA7', delayMs: 35, shape: 'diamond' }
];

const FLOATING_PARTICLES: FloatingParticle[] = [
  { driftX: -18, riseY: -54, sizePx: 10, color: '#F43F5E', delayMs: 60, durationMs: 1120, shape: 'heart' },
  { driftX: 14, riseY: -62, sizePx: 8.5, color: '#A65B45', delayMs: 130, durationMs: 1240, shape: 'heart' },
  { driftX: -6, riseY: -70, sizePx: 7.5, color: '#F59E0B', delayMs: 90, durationMs: 1180, shape: 'sparkle' },
  { driftX: 24, riseY: -46, sizePx: 6, color: '#E8BFA7', delayMs: 190, durationMs: 1060, shape: 'dot' },
  { driftX: -26, riseY: -44, sizePx: 7, color: '#F59E0B', delayMs: 220, durationMs: 1080, shape: 'heart' },
  { driftX: 4, riseY: -58, sizePx: 5.5, color: '#F43F5E', delayMs: 160, durationMs: 1150, shape: 'sparkle' }
];

export const FavoriteHeartButton: React.FC<FavoriteHeartButtonProps> = ({
  isFav,
  justFavorited,
  onClick,
  className = ''
}) => {
  const prevFavRef = useRef(isFav);
  const [justUnfavorited, setJustUnfavorited] = useState(false);

  useEffect(() => {
    if (prevFavRef.current && !isFav) {
      setJustUnfavorited(true);
      const t = window.setTimeout(() => setJustUnfavorited(false), 360);
      prevFavRef.current = isFav;
      return () => window.clearTimeout(t);
    }
    prevFavRef.current = isFav;
  }, [isFav]);

  return (
    <button
      type="button"
      onClick={onClick}
      className={`group/fav absolute top-3 right-3 z-20 p-2.5 rounded-full backdrop-blur-md shadow-md hover:-translate-y-0.5 hover:scale-110 active:scale-90 transition-all duration-200 ease-out cursor-pointer ${
        isFav
          ? 'bg-[#A65B45] text-white shadow-[#A65B45]/35 fav-button-glow'
          : 'bg-white/88 dark:bg-black/65 text-gray-600 dark:text-gray-300 hover:text-[#A65B45] hover:shadow-lg'
      } ${className}`}
      title={isFav ? 'Remover dos favoritos' : 'Salvar nos favoritos'}
      aria-label={isFav ? 'Remover dos favoritos' : 'Salvar nos favoritos'}
      aria-pressed={isFav}
    >
      {/* Subtle breathing aura wave when saved */}
      {isFav && !justFavorited && (
        <span
          className="absolute inset-0 rounded-full border border-[#A65B45]/60 pointer-events-none fav-aura-wave"
          aria-hidden="true"
        />
      )}

      {justFavorited && (
        <>
          <span
            className="absolute inset-0 rounded-full border-2 border-[#A65B45] pointer-events-none heart-ring-burst"
            aria-hidden="true"
          />
          <span
            className="absolute inset-0 rounded-full border-2 border-[#F59E0B]/85 pointer-events-none heart-ring-burst-delayed"
            aria-hidden="true"
          />

          {/* 12 Radial burst micro-particles */}
          <span className="pointer-events-none absolute inset-0" aria-hidden="true">
            {BURST_PARTICLES.map((p, idx) => {
              const rad = (p.angleDeg * Math.PI) / 180;
              const tx = Math.cos(rad) * p.distancePx;
              const ty = Math.sin(rad) * p.distancePx;
              const style = {
                '--tx': `${tx.toFixed(1)}px`,
                '--ty': `${ty.toFixed(1)}px`,
                '--delay': `${p.delayMs}ms`,
                width: `${p.sizePx}px`,
                height: `${p.sizePx}px`,
                color: p.color,
                backgroundColor: p.shape === 'heart' ? 'transparent' : p.color
              } as React.CSSProperties;

              if (p.shape === 'heart') {
                return (
                  <svg
                    key={`b-${idx}`}
                    viewBox="0 0 16 16"
                    className="fav-burst-particle"
                    style={style}
                    fill="currentColor"
                  >
                    <path d="M8 14.2s-5.7-3.6-7.2-6.8C-.2 5.2.9 2.4 3.6 2.1c1.6-.2 3.1.6 4.4 2.1 1.3-1.5 2.8-2.3 4.4-2.1 2.7.3 3.8 3.1 2.8 5.3-1.5 3.2-7.2 6.8-7.2 6.8z" />
                  </svg>
                );
              }

              return (
                <span
                  key={`b-${idx}`}
                  className={`fav-burst-particle ${p.shape === 'diamond' ? 'fav-burst-diamond' : 'rounded-full'}`}
                  style={style}
                />
              );
            })}
          </span>

          {/* 6 Upward-drifting S-curve floating hearts & sparkles */}
          <span className="pointer-events-none absolute inset-0 overflow-visible" aria-hidden="true">
            {FLOATING_PARTICLES.map((p, idx) => {
              const style = {
                '--drift-x': `${p.driftX}px`,
                '--rise-y': `${p.riseY}px`,
                '--delay': `${p.delayMs}ms`,
                '--dur': `${p.durationMs}ms`,
                width: `${p.sizePx}px`,
                height: `${p.sizePx}px`,
                color: p.color,
                backgroundColor: p.shape === 'dot' ? p.color : 'transparent'
              } as React.CSSProperties;

              if (p.shape === 'heart') {
                return (
                  <svg
                    key={`f-${idx}`}
                    viewBox="0 0 16 16"
                    className="fav-float-particle"
                    style={style}
                    fill="currentColor"
                  >
                    <path d="M8 14.2s-5.7-3.6-7.2-6.8C-.2 5.2.9 2.4 3.6 2.1c1.6-.2 3.1.6 4.4 2.1 1.3-1.5 2.8-2.3 4.4-2.1 2.7.3 3.8 3.1 2.8 5.3-1.5 3.2-7.2 6.8-7.2 6.8z" />
                  </svg>
                );
              }

              if (p.shape === 'sparkle') {
                return (
                  <svg
                    key={`f-${idx}`}
                    viewBox="0 0 16 16"
                    className="fav-float-particle"
                    style={style}
                    fill="currentColor"
                  >
                    <path d="M8 0.5l1.9 5.6L15.5 8l-5.6 1.9L8 15.5l-1.9-5.6L0.5 8l5.6-1.9L8 0.5z" />
                  </svg>
                );
              }

              return (
                <span
                  key={`f-${idx}`}
                  className="fav-float-particle rounded-full"
                  style={style}
                />
              );
            })}
          </span>
        </>
      )}

      <Heart
        className={`relative z-10 w-4 h-4 transition-all duration-200 group-hover/fav:scale-110 ${
          isFav ? 'fill-white text-white' : 'group-hover/fav:stroke-[#A65B45]'
        } ${
          justFavorited
            ? 'heart-pop-active'
            : justUnfavorited
              ? 'heart-unfav-tap'
              : isFav
                ? 'heart-soft-pulse'
                : ''
        }`}
      />
    </button>
  );
};
