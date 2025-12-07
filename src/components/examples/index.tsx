// src/components/examples.tsx
"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { Sora } from "next/font/google";

const sora = Sora({ subsets: ["latin"], weight: ["300", "700"] });

type ExamplesProps = { images?: string[]; className?: string };

export default function Examples({
  images = Array.from({ length: 22 }, (_, i) => `/examples/${i + 1}.png`),
  className,
}: ExamplesProps) {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const firstCardRef = useRef<HTMLDivElement | null>(null);

  const [idx, setIdx] = useState(0);
  const [step, setStep] = useState(0);
  const [vpPx, setVpPx] = useState<number>(0);
  const [perView, setPerView] = useState<number>(4);
  const [winW, setWinW] = useState<number>(0);

  const ARROWS_MIN = 900;
  const showArrows = winW >= ARROWS_MIN;

  useEffect(() => {
    const apply = () => {
      const w = window.innerWidth;
      setWinW(w);
      setPerView(w <= 819 ? 2 : 4);
    };
    apply();
    window.addEventListener("resize", apply);
    return () => window.removeEventListener("resize", apply);
  }, []);

  const maxIdx = useMemo(() => Math.max(0, images.length - perView), [images.length, perView]);

  useEffect(() => setIdx((v) => Math.min(v, maxIdx)), [maxIdx]);

  useEffect(() => {
    const update = () => {
      if (!viewportRef.current || !firstCardRef.current) return;
      const cardW = firstCardRef.current.offsetWidth;
      const cs = getComputedStyle(viewportRef.current);
      const gap = parseFloat((cs as any).gap || (cs as any).columnGap || "20");
      setStep(cardW + gap);
      setVpPx(perView * cardW + Math.max(0, perView - 1) * gap);
    };
    update();
    const ro = new ResizeObserver(update);
    if (viewportRef.current) ro.observe(viewportRef.current);
    if (firstCardRef.current) ro.observe(firstCardRef.current);
    window.addEventListener("resize", update);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, [perView]);

  useEffect(() => {
    if (!viewportRef.current || !showArrows) return;
    viewportRef.current.scrollTo({ left: idx * step, behavior: "smooth" });
  }, [idx, step, showArrows]);

  useEffect(() => {
    const el = viewportRef.current;
    if (!el || step <= 0 || showArrows) return;
    const onScroll = () => {
      const newIdx = Math.round(el.scrollLeft / step);
      if (newIdx !== idx) setIdx(Math.max(0, Math.min(maxIdx, newIdx)));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [step, maxIdx, idx, showArrows]);

  // drag
  const dragging = useRef(false);
  const startX = useRef(0);
  const startScroll = useRef(0);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (showArrows || !viewportRef.current) return;
    dragging.current = true;
    startX.current = e.clientX;
    startScroll.current = viewportRef.current.scrollLeft;
    viewportRef.current.classList.add("dragging");
    (e.currentTarget as any).setPointerCapture?.(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (showArrows || !dragging.current || !viewportRef.current) return;
    const dx = e.clientX - startX.current;
    viewportRef.current.scrollLeft = startScroll.current - dx;
  };

  const endDrag = () => {
    if (!viewportRef.current) return;
    dragging.current = false;
    viewportRef.current.classList.remove("dragging");
  };

  const INDICATOR_SHRINK = 0.75;
  const widthPct = Math.max(5, (perView / images.length) * 100 * INDICATOR_SHRINK);
  const leftPct = maxIdx === 0 ? 0 : (idx / maxIdx) * (100 - widthPct);

  return (
    <section id="examples" className={`relative isolate overflow-hidden bg-[#0a0f0d] text-white py-24 md:py-32 ${className ?? ""}`}>
      <div className="absolute inset-0 -z-20">
        <Image src="/examples/fundo.jpg" alt="" fill sizes="100vw" className="object-cover" />
      </div>
      <div className="absolute inset-0 -z-10 bg-black/40" aria-hidden />

      <div className="mx-auto max-w-[1200px] px-6 text-center">
        <h1
          className={`${sora.className} examples-title font-bold text-transparent bg-clip-text mx-auto`}
          style={{
            lineHeight: "1.05",
            backgroundImage:
              "linear-gradient(180deg, #FFFFFF 50.01%, #383838 100.03%)," +
              "linear-gradient(85.25deg, rgba(0,0,0,0) 63.99%, rgba(40,162,99,0.55) 107.91%, rgba(0,0,0,0) 114.9%)," +
              "linear-gradient(82.38deg, rgba(0,0,0,0) -53.7%, rgba(40,162,99,0.5) -14.15%, rgba(0,0,0,0) 25.39%)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          <span className="block md:whitespace-nowrap">
            Mais de <span className="font-extrabold">8.000</span> alunos tiveram o
          </span>
          <span className="block md:whitespace-nowrap">corpo e a mente transformados com</span>
          <span className="block md:whitespace-nowrap">
            o Protocolo <span className="font-extrabold">NATURALS</span>!
          </span>
        </h1>
      </div>

      <div className="relative mx-auto mt-10 max-w-[1500px] px-6 overflow-visible">
        <div className="relative mx-auto" style={{ width: showArrows ? (vpPx || undefined) : undefined }}>
          <div
            ref={viewportRef}
            className="viewport flex w-full snap-x snap-mandatory"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onPointerLeave={endDrag}
          >
            {images.map((src, i) => (
              <Card key={i} src={src} ref={i === 0 ? firstCardRef : undefined} />
            ))}
          </div>

          {showArrows && (
            <>
              <Arrow
                dir="left"
                onClick={() => setIdx((v) => Math.max(0, v - 1))}
                disabled={idx === 0}
                className="arrow-btn absolute top-1/2 -translate-y-1/2 z-20 arrow-left"
              />
              <Arrow
                dir="right"
                onClick={() => setIdx((v) => Math.min(maxIdx, v + 1))}
                disabled={idx === maxIdx}
                className="arrow-btn absolute top-1/2 -translate-y-1/2 z-20 arrow-right"
              />
            </>
          )}
        </div>

        <div className="mx-auto mt-8 w-[66%] max-w-[720px]">
          <div
            className="relative h-2.5 rounded-full border"
            style={{
              background: "linear-gradient(90deg, #0B1914 0%, #02B44D 51.92%, #0B1914 100%)",
              borderColor: "#5DEFB9",
              borderWidth: 2,
            }}
          >
            <div
              className="absolute top-1/2 h-[7px] -translate-y-1/2 rounded-full border transition-[left] duration-150"
              style={{
                left: `${leftPct}%`,
                width: `${widthPct}%`,
                background: "linear-gradient(90deg, #0B1813 0%, #28E9A1 100%)",
                borderColor: "#5DEFB9",
                borderWidth: 1,
                boxShadow: "0 0 14px rgba(46,208,119,.35)",
                pointerEvents: "none",
              }}
            />
          </div>
        </div>
      </div>

      <style jsx global>{`
        /* base */
        #examples {
          --card-ratio: 1.6667;
          --card-w: 300px;
          --card-h: calc(var(--card-w) * var(--card-ratio));
          --gap: 20px;

          --arrow-size: 52px;
          --arrow-icon: 36px;
          --arrow-outset: 54px;
          --arrow-bump: 8px;
          --arrow-border: 2px;
        }

        #examples .examples-title {
          font-size: clamp(22px, 6.2vw, 56.4px);
          word-break: break-word;
          overflow-wrap: anywhere;
          text-wrap: balance;
        }

        @media (max-width: 360px) {
          #examples .examples-title { font-size: clamp(18px, 6.8vw, 48px); }
        }

        #examples .viewport { gap: var(--gap); }

        @media (min-width: 1800px) {
          #examples {
            --card-w: 320px;
            --gap: 22px;
            --arrow-size: 60px;
            --arrow-icon: 40px;
            --arrow-outset: 72px;
          }
        }

        @media (min-width: 1536px) and (max-width: 1799px) {
          #examples {
            --card-w: 300px;
            --gap: 20px;
            --arrow-size: 56px;
            --arrow-icon: 38px;
            --arrow-outset: 64px;
          }
        }

        @media (min-width: 1280px) and (max-width: 1535px) {
          #examples {
            --card-w: clamp(240px, 19.5vw, 300px);
            --gap: clamp(14px, 1.6vw, 20px);
            --arrow-size: clamp(44px, 3.2vw, 56px);
            --arrow-icon: clamp(24px, 2.2vw, 36px);
            --arrow-outset: clamp(38px, 4vw, 60px);
          }
        }

        @media (min-width: 1181px) and (max-width: 1279px) {
          #examples {
            --card-w: clamp(210px, 18vw, 260px);
            --gap: clamp(12px, 1.5vw, 18px);
            --arrow-size: clamp(40px, 3vw, 50px);
            --arrow-icon: clamp(22px, 2vw, 32px);
            --arrow-outset: clamp(32px, 3.6vw, 50px);
          }
        }

        @media (min-width: 900px) and (max-width: 1180px) {
          #examples {
            --card-w: clamp(180px, 17vw, 230px);
            --gap: clamp(10px, 1.4vw, 16px);
            --arrow-size: clamp(34px, 2.6vw, 44px);
            --arrow-icon: clamp(18px, 1.9vw, 28px);
            --arrow-outset: clamp(26px, 3.2vw, 38px);
          }
        }

        @media (max-width: 899.98px) {
          #examples .viewport {
            overflow-x: auto !important;
            -webkit-overflow-scrolling: touch;
            scroll-snap-type: x mandatory;
            scroll-snap-stop: always;
            touch-action: pan-x;
            overscroll-behavior-x: contain;
            cursor: grab;
          }
          #examples .viewport.dragging {
            scroll-snap-type: none;
            cursor: grabbing;
          }
          #examples .viewport::-webkit-scrollbar { display: none; }
        }

        @media (min-width: 900px) {
          #examples .viewport { overflow: hidden; }
          #examples .arrow-btn { width: var(--arrow-size); height: var(--arrow-size); }
          #examples .arrow-left  { left:  calc(-1 * (var(--arrow-outset) + var(--arrow-bump))); }
          #examples .arrow-right { right: calc(-1 * (var(--arrow-outset) + var(--arrow-bump))); }
          #examples .arrow-btn svg { width: var(--arrow-icon); height: var(--arrow-icon); }
        }

        #examples .no-drag, #examples .no-drag img {
          -webkit-user-drag: none;
          user-select: none;
        }
      `}</style>
    </section>
  );
}

const Card = React.forwardRef<HTMLDivElement, { src: string }>(({ src }, ref) => {
  const handleDragStart = (e: React.DragEvent) => e.preventDefault();
  return (
    <div
      ref={ref}
      className="relative snap-start shrink-0 overflow-hidden rounded-3xl border border-black no-drag"
      style={{ width: "var(--card-w)", height: "calc(var(--card-w) * var(--card-ratio))" }}
      draggable={false}
      onDragStart={handleDragStart}
    >
      <Image
        src={src}
        alt=""
        fill
        draggable={false}
        onDragStart={handleDragStart}
        sizes="(max-width: 819px) 42vw, (max-width: 1180px) 260px, 300px"
        className="object-cover select-none"
        priority={false}
      />
    </div>
  );
});
Card.displayName = "Card";

function Arrow({
  dir,
  onClick,
  disabled,
  className = "",
}: {
  dir: "left" | "right";
  onClick: () => void;
  disabled?: boolean;
  className?: string;
}) {
  const [hover, setHover] = useState(false);

  const bg = hover
    ? "linear-gradient(270deg, rgba(2,173,74,0.85) 0%, #06A24A 48.08%, rgba(2,173,74,0.85) 100%)"
    : "linear-gradient(270deg, rgba(2,173,74,0.7) 0%, #01471E 48.08%, rgba(2,173,74,0.7) 100%)";
  const borderColor = hover ? "#06A24A" : "#01471E";

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      onMouseEnter={() => !disabled && setHover(true)}
      onMouseLeave={() => setHover(false)}
      className={`grid place-items-center rounded-full transition disabled:opacity-40 disabled:cursor-not-allowed ${className}`}
      aria-label={dir === "left" ? "anterior" : "próximo"}
      style={{
        background: bg,
        border: `var(--arrow-border) solid ${borderColor}`,
        boxShadow: hover ? "0 0 14px rgba(46,208,119,.2)" : "none",
        cursor: disabled ? "not-allowed" : "pointer",
      }}
    >
      <svg viewBox="0 0 24 24" fill="none">
        {dir === "left" ? (
          <path d="M15 19L8 12L15 5" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" opacity={disabled ? 0.6 : 1} />
        ) : (
          <path d="M9 5L16 12L9 19" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" opacity={disabled ? 0.6 : 1} />
        )}
      </svg>
    </button>
  );
}
