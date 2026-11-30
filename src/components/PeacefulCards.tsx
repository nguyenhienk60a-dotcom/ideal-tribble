import React, { useEffect, useRef, useState } from 'react';
import { Shuffle, RotateCw, Sprout } from 'lucide-react';
import {
  PEACEFUL_CARDS,
  type CardCategory,
  type CardFilter,
  type PeacefulCard,
} from '../data/peacefulCards';

const CARD_BACK_IMG = '/src/assets/images/sprout_card_back_1795750051199.jpg';

const FILTER_OPTIONS: Array<{
  id: CardFilter;
  label: string;
  activeClass: string;
}> = [
  {
    id: 'random',
    label: 'Ngẫu nhiên',
    activeClass: 'bg-[#0284C7] text-white border-[#0284C7] shadow-[0_4px_12px_rgba(2,132,199,0.22)]',
  },
  {
    id: 'blue',
    label: 'Áp lực học tập & thi cử',
    activeClass: 'bg-[#0284C7] text-white border-[#0284C7] shadow-[0_4px_12px_rgba(2,132,199,0.22)]',
  },
  {
    id: 'warm',
    label: 'Mâu thuẫn bạn bè & gia đình',
    activeClass: 'bg-[#D97706] text-white border-[#D97706] shadow-[0_4px_12px_rgba(217,119,6,0.22)]',
  },
  {
    id: 'green',
    label: 'Tự chăm sóc & chữa lành',
    activeClass: 'bg-[#16A34A] text-white border-[#16A34A] shadow-[0_4px_12px_rgba(22,163,74,0.22)]',
  },
];

const CATEGORY_STYLES: Record<
  CardCategory,
  {
    surface: string;
    border: string;
    kicker: string;
    title: string;
    tipBox: string;
  }
> = {
  blue: {
    surface: 'bg-gradient-to-b from-[#F0F9FF] to-[#E0F2FE]',
    border: 'border-[#BAE6FD]',
    kicker: 'text-[#0369A1]',
    title: 'text-[#0C4A6E]',
    tipBox: 'bg-white/90 border-[#BAE6FD] text-[#1E293B]',
  },
  green: {
    surface: 'bg-gradient-to-b from-[#F0FDF4] to-[#DCFCE7]',
    border: 'border-[#BBF7D0]',
    kicker: 'text-[#166534]',
    title: 'text-[#14532D]',
    tipBox: 'bg-white/90 border-[#BBF7D0] text-[#1E293B]',
  },
  warm: {
    surface: 'bg-gradient-to-b from-[#FFFBEB] via-[#FFF7ED] to-[#FEF2F2]',
    border: 'border-[#FDE68A]',
    kicker: 'text-[#9A3412]',
    title: 'text-[#7C2D12]',
    tipBox: 'bg-white/90 border-[#FDE68A] text-[#1E293B]',
  },
};

const CONFETTI_PALETTES: Record<CardCategory, string[]> = {
  blue: ['#68BCE8', '#9BD8F8', '#52B788', '#FFD166', '#FFB3C6', '#E87A5D'],
  green: ['#3DA36A', '#74C69D', '#FFD166', '#68BCE8', '#FFB3C6', '#E87A5D'],
  warm: ['#E87A5D', '#F7B267', '#FFD166', '#F79BB5', '#52B788', '#89CFF0'],
};

interface ConfettiParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  width: number;
  height: number;
  color: string;
  rotation: number;
  rotationSpeed: number;
  tiltAngle: number;
  tiltSpeed: number;
  shape: 'rect' | 'circle';
  alpha: number;
}

export const PeacefulCards: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<CardFilter>('random');
  const [drawnCard, setDrawnCard] = useState<PeacefulCard | null>(null);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isDrawing, setIsDrawing] = useState(false);
  const [seenIds, setSeenIds] = useState<number[]>([]);
  const [imgError, setImgError] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const cardStageRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const particlesRef = useRef<ConfettiParticle[]>([]);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  function launchConfetti(category: CardCategory) {
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Launch gracefully from the center-upper area of the card
    const rect = cardStageRef.current?.getBoundingClientRect();
    const originX = rect ? rect.left + rect.width / 2 : width / 2;
    const originY = rect ? rect.top + rect.height * 0.42 : height * 0.45;

    const palette = CONFETTI_PALETTES[category];
    const newParticles: ConfettiParticle[] = Array.from({ length: 68 }, (_, i) => {
      const spreadAngle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.15;
      const speed = 5.2 + Math.random() * 7.8;
      return {
        x: originX + (Math.random() - 0.5) * 44,
        y: originY + (Math.random() - 0.5) * 24,
        vx: Math.cos(spreadAngle) * speed,
        vy: Math.sin(spreadAngle) * speed - (1.8 + Math.random() * 2.2),
        width: 7 + Math.random() * 6,
        height: 4 + Math.random() * 4,
        color: palette[i % palette.length],
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.16,
        tiltAngle: Math.random() * Math.PI * 2,
        tiltSpeed: 0.08 + Math.random() * 0.1,
        shape: i % 4 === 0 ? 'circle' : 'rect',
        alpha: 1,
      };
    });

    particlesRef.current = [...particlesRef.current.slice(-40), ...newParticles];

    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
    }

    const startTime = performance.now();
    const maxDuration = 2400;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      ctx.clearRect(0, 0, width, height);

      const remaining: ConfettiParticle[] = [];
      for (const p of particlesRef.current) {
        p.vx *= 0.985;
        p.vy = p.vy * 0.985 + 0.22; // gentle airy gravity
        p.x += p.vx + Math.sin(p.tiltAngle) * 0.65;
        p.y += p.vy;
        p.rotation += p.rotationSpeed;
        p.tiltAngle += p.tiltSpeed;

        if (elapsed > 1400) {
          p.alpha = Math.max(0, p.alpha - 0.024);
        }

        if (p.alpha > 0.02 && p.y < height + 40) {
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.fillStyle = p.color;

          if (p.shape === 'circle') {
            ctx.beginPath();
            ctx.arc(0, 0, p.height * 0.68, 0, Math.PI * 2);
            ctx.fill();
          } else {
            const flutterScaleY = Math.max(0.25, Math.abs(Math.cos(p.tiltAngle)));
            ctx.scale(1, flutterScaleY);
            ctx.fillRect(-p.width / 2, -p.height / 2, p.width, p.height);
          }

          ctx.restore();
          remaining.push(p);
        }
      }

      particlesRef.current = remaining;

      if (remaining.length > 0 && elapsed < maxDuration) {
        rafRef.current = window.requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, width, height);
        particlesRef.current = [];
        rafRef.current = null;
      }
    };

    rafRef.current = window.requestAnimationFrame(tick);
  }

  function pickNextCard(filter: CardFilter): PeacefulCard {
    const pool =
      filter === 'random'
        ? PEACEFUL_CARDS
        : PEACEFUL_CARDS.filter((c) => c.category === filter);

    const candidates =
      drawnCard && pool.length > 1
        ? pool.filter((c) => c.id !== drawnCard.id)
        : pool;

    return candidates[Math.floor(Math.random() * candidates.length)];
  }

  function handleDrawCard() {
    if (isDrawing) return;

    if (isFlipped) {
      // Flip back gently, swap card while face-down, then flip open again
      setIsDrawing(true);
      setIsFlipped(false);
      window.setTimeout(() => {
        const next = pickNextCard(selectedFilter);
        setDrawnCard(next);
        setSeenIds((prev) => (prev.includes(next.id) ? prev : [...prev, next.id]));
        setIsFlipped(true);
        setIsDrawing(false);
        window.setTimeout(() => launchConfetti(next.category), 140);
      }, 340);
    } else {
      const next = pickNextCard(selectedFilter);
      setDrawnCard(next);
      setSeenIds((prev) => (prev.includes(next.id) ? prev : [...prev, next.id]));
      setIsFlipped(true);
      window.setTimeout(() => launchConfetti(next.category), 160);
    }
  }

  function handleSelectFilter(filter: CardFilter) {
    setSelectedFilter(filter);
  }

  const activeStyle = drawnCard ? CATEGORY_STYLES[drawnCard.category] : CATEGORY_STYLES.blue;

  return (
    <section
      aria-label="Rút lá bài bình yên"
      className="relative bg-white border border-[#BBF7D0] rounded-3xl shadow-[0_4px_20px_rgba(22,101,52,0.06)] p-6 sm:p-8"
    >
      {/* Celebratory Confetti Overlay Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-50"
      />
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="font-display text-xl sm:text-2xl font-bold text-[#166534]">
          Rút một lá bài bình yên cho hôm nay
        </h2>
        <p className="mt-2 text-sm sm:text-[15px] text-[#1E293B] leading-relaxed">
          Chọn chủ đề bạn đang cần hoặc để ngẫu nhiên, rồi rút một thẻ chữa lành dịu dàng giúp bạn lấy lại cân bằng.
        </p>

        {/* 4 Category Filter Buttons */}
        <div
          role="group"
          aria-label="Chọn nhóm thẻ chữa lành"
          className="mt-6 flex flex-wrap items-center justify-center gap-2.5"
        >
          {FILTER_OPTIONS.map((opt) => {
            const isActive = selectedFilter === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleSelectFilter(opt.id)}
                className={`min-h-[44px] px-4 py-2 rounded-xl border text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7] ${
                  isActive
                    ? opt.activeClass
                    : 'bg-white border-[#BAE6FD] text-[#1E293B] hover:bg-[#F0F9FF] hover:border-[#7DD3FC] hover:text-[#0369A1]'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        {/* Draw Button */}
        <div className="mt-6">
          <button
            type="button"
            onClick={handleDrawCard}
            disabled={isDrawing}
            className="min-h-[48px] px-7 py-3 rounded-2xl bg-[#16A34A] hover:bg-[#15803D] active:scale-[0.98] disabled:opacity-70 text-white font-bold text-base inline-flex items-center gap-2.5 shadow-[0_4px_14px_rgba(22,163,74,0.22)] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16A34A]"
          >
            {isFlipped ? (
              <RotateCw className="w-5 h-5" />
            ) : (
              <Shuffle className="w-5 h-5" />
            )}
            <span>Rút 1 lá bài hôm nay</span>
          </button>
        </div>
      </div>

      {/* 3D Flip Card Stage */}
      <div className="mt-8 flex flex-col items-center">
        <div
          ref={cardStageRef}
          onClick={handleDrawCard}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleDrawCard();
            }
          }}
          aria-label={
            drawnCard && isFlipped
              ? `Lá bài hiện tại: ${drawnCard.title}. Nhấn để rút lá bài khác`
              : 'Nhấn để rút một lá bài bình yên'
          }
          className="card-perspective w-full max-w-[340px] sm:max-w-[368px] h-[440px] sm:h-[460px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2E7DA3] rounded-3xl"
        >
          <div className={`card-inner ${isFlipped ? 'is-flipped' : ''}`}>
            {/* Card Back (Face Down) */}
            <div className="card-face card-face-back rounded-3xl overflow-hidden border border-[#D4E3DC] shadow-[0_12px_32px_rgba(38,56,62,0.09)] bg-[#F2F7F4] flex flex-col items-center justify-center">
              {!imgError ? (
                <div className="relative w-full h-full">
                  <img
                    src={CARD_BACK_IMG}
                    alt="Mặt sau lá bài bình yên"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#243840]/75 via-[#243840]/35 to-transparent p-6 text-center">
                    <p className="font-display text-lg font-bold text-white">
                      Chạm để mở lá bài
                    </p>
                    <p className="mt-1 text-xs text-white/90">
                      15 thông điệp dịu dàng đang chờ bạn
                    </p>
                  </div>
                </div>
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#EAF5FB] via-[#FAF8F4] to-[#E8F5EC] p-8 flex flex-col items-center justify-center text-center">
                  <div className="w-16 h-16 rounded-full bg-white/85 border border-[#D5E6DC] flex items-center justify-center text-[#387A56]">
                    <Sprout className="w-8 h-8" />
                  </div>
                  <p className="mt-5 font-display text-xl font-bold text-[#243840]">
                    Lá bài bình yên
                  </p>
                  <p className="mt-2 text-sm text-[#587179]">
                    Nhấn vào thẻ để mở một lời nhắn nhẹ nhàng cho hôm nay
                  </p>
                </div>
              )}
            </div>

            {/* Card Front (Revealed Content) */}
            <div
              className={`card-face card-face-front rounded-3xl border-2 ${activeStyle.surface} ${activeStyle.border} shadow-[0_14px_34px_rgba(38,56,62,0.1)] p-6 sm:p-7 flex flex-col justify-between text-left`}
            >
              {drawnCard && (
                <>
                  <div>
                    {/* Unboxed clean metadata (zero-pill discipline) */}
                    <div className={`text-xs font-bold tracking-wide ${activeStyle.kicker}`}>
                      <span>{drawnCard.categoryLabel}</span>
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        {String(drawnCard.id).padStart(2, '0')} / {PEACEFUL_CARDS.length}
                      </span>
                    </div>

                    <h3
                      className={`mt-4 font-display text-2xl font-bold leading-snug ${activeStyle.title}`}
                      style={{ textWrap: 'balance' }}
                    >
                      {drawnCard.title}
                    </h3>

                    <p className="mt-4 text-[15px] leading-relaxed text-[#1E293B]">
                      {drawnCard.guidance}
                    </p>
                  </div>

                  <div className={`mt-5 p-4 rounded-2xl border ${activeStyle.tipBox}`}>
                    <p className="text-xs font-bold mb-1">Hành động nhỏ:</p>
                    <p className="text-sm leading-relaxed">{drawnCard.tip}</p>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Quiet Progress Metadata */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#1E293B]">
          <span>Bộ thẻ gồm 15 lá chia theo 3 nhóm chữa lành</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums font-bold text-[#166534]">
            Đã mở {seenIds.length} / {PEACEFUL_CARDS.length} lá
          </span>
        </div>
      </div>
    </section>
  );
};
