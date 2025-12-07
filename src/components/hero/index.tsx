// src/components/hero/Hero.tsx
"use client";

import Image from "next/image";
import { Sora, DM_Sans } from "next/font/google";
import React, { useLayoutEffect, useRef } from "react";
import NaturalsCanvas from "./NaturalsCanvas.jsx";

const sora = Sora({ subsets: ["latin"], weight: ["300", "700"] });
const dmSans = DM_Sans({ subsets: ["latin"], weight: ["600"] });

type HeroProps = { onOpenModal?: () => void };

/** Ajusta font-size (px) para caber exatamente N linhas (com <br/>), sem transform/translate. */
function useFontSizeToFitLines(
  hostRef: React.RefObject<HTMLElement | null>,
  opts?: {
    lines?: number;
    lineHeight?: number;
    minPx?: number;
    maxPx?: number | ((vw: number) => number);
    safety?: number | ((vw: number) => number);            // <1 reduz área útil p/ folga
    sidePadVirtualPx?: number | ((vw: number) => number);  // “respiro” virtual (não é padding real)
    iters?: number;
    epsilonPx?: number;
  }
) {
  const {
    lines = 2,
    lineHeight = 1.1,
    minPx = 16,
    maxPx = 36,
    safety = 0.92,
    sidePadVirtualPx = 60,
    iters = 16,
    epsilonPx = 1,
  } = opts || {};

  useLayoutEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const inner = host.querySelector<HTMLElement>("[data-fit-inner]");
    if (!inner) return;

    const getVal = (v: number | ((vw: number) => number)) =>
      typeof v === "function" ? v(window.innerWidth || 1024) : v;

    const fit = () => {
      const maxNow = getVal(maxPx);
      host.style.fontSize = `${maxNow}px`; // tenta o teto primeiro

      const cs = getComputedStyle(host);
      const padL = parseFloat(cs.paddingLeft || "0") || 0;
      const padR = parseFloat(cs.paddingRight || "0") || 0;

      // largura útil do content-box com respiro virtual + safety
      const contentAvail = Math.max(0, host.clientWidth - padL - padR);
      const avail = Math.max(
        0,
        (contentAvail - getVal(sidePadVirtualPx) * 2) * getVal(safety)
      );

      const need = () => inner.getBoundingClientRect().width;

      // já coube no teto?
      if (need() <= avail - epsilonPx) {
        const fs = parseFloat(getComputedStyle(host).fontSize) || maxNow;
        host.style.setProperty("--fit-height", `${lines * fs * lineHeight}px`);
        return;
      }

      // busca binária em [minPx, maxNow]
      let lo = minPx, hi = maxNow, best = lo;
      for (let i = 0; i < iters; i++) {
        const mid = (lo + hi) / 2;
        host.style.fontSize = `${mid}px`;
        const w = need();
        if (w <= avail - epsilonPx) { best = mid; lo = mid; } else { hi = mid; }
      }

      host.style.fontSize = `${Math.max(minPx, Math.min(best, maxNow))}px`;
      const fs = parseFloat(getComputedStyle(host).fontSize) || best;
      host.style.setProperty("--fit-height", `${lines * fs * lineHeight}px`);
    };

    fit();

    const ro = new ResizeObserver(fit);
    ro.observe(host);
    ro.observe(inner);

    const on = () => fit();
    window.addEventListener("resize", on);
    window.addEventListener("orientationchange", on);
    (document as any).fonts?.ready?.then(on).catch(() => {});

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", on);
      window.removeEventListener("orientationchange", on);
    };
  }, [hostRef, lines, lineHeight, minPx, maxPx, safety, sidePadVirtualPx, iters, epsilonPx]);
}

export default function Hero({ onOpenModal }: HeroProps) {
  const handleWheelCapture = (e: React.WheelEvent<HTMLDivElement>) => {
    if (!e.shiftKey) e.stopPropagation();
  };

  /** H1 — 2 linhas; iPhone 5 conservador; Galaxy Tab S7 (800px) já pega tetos maiores */
  const h1Ref = useRef<HTMLHeadingElement | null>(null);
  useFontSizeToFitLines(h1Ref, {
    lines: 2,
    lineHeight: 1.1,
    minPx: 15,
    maxPx: (vw) => {
      if (vw <= 320) return 18;   // iPhone 5/SE → menor p/ não “beliscar”
      if (vw <= 360) return 20;
      if (vw <= 414) return 23;
      if (vw <= 480) return 26;
      if (vw <  800) return 30;   // < 800 mantém menor
      if (vw <  1024) return 48;  // 800–1023 (Galaxy Tab S7 já entra aqui) ↑
      if (vw <  1180) return 54;  // iPad Air / 11" ↑
      if (vw <  1440) return 60;  // laptops médios ↑
      if (vw <  1920) return 66;  // desktop Full HD ↑
      return 72;                  // 2K/4K ↑
    },
    safety: (vw) => (vw <= 320 ? 0.9 : 0.92),               // mais folga só no iPhone 5
    sidePadVirtualPx: (vw) => (vw <= 320 ? 70 : 60),        // respiro extra no iPhone 5
    iters: 18,
    epsilonPx: 1,
  });

  /** Parágrafo — 2 linhas; sempre menor que o H1, e S7+ sobe bem também */
  const pRef = useRef<HTMLParagraphElement | null>(null);
  useFontSizeToFitLines(pRef, {
    lines: 2,
    lineHeight: 1.22,
    minPx: 11,
    maxPx: (vw) => {
      if (vw <= 320) return 11;   // iPhone 5/SE
      if (vw <= 360) return 12;
      if (vw <= 414) return 13;
      if (vw <= 480) return 14;
      if (vw <  800) return 16;   // < 800 mantém menor
      if (vw <  1024) return 24;  // 800–1023 (S7) ↑
      if (vw <  1180) return 28;  // iPad Air / 11" ↑
      if (vw <  1440) return 30;  // laptops médios ↑
      if (vw <  1920) return 32;  // desktop Full HD ↑
      return 34;                  // 2K/4K ↑
    },
    safety: (vw) => (vw <= 320 ? 0.9 : 0.93),
    sidePadVirtualPx: (vw) => (vw <= 320 ? 58 : 50),
    iters: 16,
    epsilonPx: 0.8,
  });

  return (
    <section id="hero" className="hero-section relative bg-[#0a0f0d] text-white isolate">
      <div className="pointer-events-none absolute left-6 top-[calc(6px+env(safe-area-inset-top))] hidden xl:block z-[5]">
        <Image src="/hero/logo.png" alt="NaturalsClub" width={152} height={36} className="opacity-95" priority />
      </div>

      <div className="relative z-[10] w-full pt-[calc(24px+env(safe-area-inset-top))] xl:pt-28">
        {/* Centralização por layout em TODAS as larguras (sem left/translate) */}
        <div className="relative w-full px-4 sm:px-6">
          <div className="flex flex-col items-center text-center gap-4 xl:gap-6">
            <Image src="/hero/symbol.png" alt="Símbolo Naturals" width={36} height={36} className="opacity-95 xl:w-10 xl:h-10" priority />

            {/* === H1 — 2 linhas fixas, centralizado, sem cortes === */}
            <div className="w-full flex justify-center">
              <h1
                ref={h1Ref}
                className={`${sora.className} hero-title font-bold text-transparent bg-clip-text tracking-[0] text-center mx-auto`}
                style={{
                  lineHeight: 1.1,
                  height: "var(--fit-height, auto)",
                  marginInline: "auto",
                  backgroundImage:
                    "linear-gradient(180deg,#FFF 50.01%,#383838 100.03%)," +
                    "linear-gradient(85.25deg,rgba(0,0,0,0) 63.99%,rgba(40,162,99,0.55) 107.91%,rgba(0,0,0,0) 114.9%)," +
                    "linear-gradient(82.38deg,rgba(0,0,0,0) -53.7%,rgba(40,162,99,0.5) -14.15%,rgba(0,0,0,0) 25.39%)",
                  WebkitBackgroundClip: "text",
                  wordBreak: "keep-all",
                  overflow: "visible",
                }}
              >
                <span
                  data-fit-inner
                  className="block mx-auto text-center"
                  style={{ whiteSpace: "nowrap" }}
                >
                  <span data-fit-line>Alcance resultados reais com o método</span>
                  <br />
                  <span data-fit-line>
                    que transformou mais de <span className="font-extrabold">8.000</span> físicos.
                  </span>
                </span>
              </h1>
            </div>

            {/* === Parágrafo — 2 linhas, menor que o H1 === */}
            <div className="w-full flex justify-center">
              <p
                ref={pRef}
                className={`${sora.className} text-transparent bg-clip-text tracking-[0] text-center mx-auto`}
                style={{
                  lineHeight: 1.22,
                  height: "var(--fit-height, auto)",
                  marginInline: "auto",
                  backgroundImage: "linear-gradient(180deg,#FFF 89.47%,#6C6C6C 172.11%)",
                  WebkitBackgroundClip: "text",
                  wordBreak: "keep-all",
                  overflow: "visible",
                }}
              >
                <span
                  data-fit-inner
                  className="block mx-auto text-center"
                  style={{ whiteSpace: "nowrap" }}
                >
                  <span data-fit-line>
                    O Protocolo <span className="font-semibold">NATURALS</span> combina treino eficaz,
                  </span>
                  <br />
                  <span data-fit-line>dieta simples e acompanhamento ativo.</span>
                </span>
              </p>
            </div>

            <button
              onClick={onOpenModal}
              className={`${dmSans.className} group relative inline-flex items-center justify-center rounded-full font-semibold leading-[1.2] px-5 md:px-6 xl:px-7 py-2.5 md:py-3 transition-all duration-300 ease-out hover:px-7 md:hover:px-8 xl:hover:px-9 hover:py-3 md:hover:py-3.5 xl:hover:py-4 hover:scale-[1.045]`}
              style={{
                fontSize: "clamp(13px, 3.4vw, 15px)",
                background: "linear-gradient(91.55deg,#28A263 -31.95%,#0F3C25 104.03%)",
                border: "4.1px solid #005127",
                boxShadow: "inset 0 0 25.54px 0 #0000006E, 0 0 38px 0 rgba(29,93,60,0,06)",
                color: "#FFFFFF",
              }}
            >
              Quero meter o shape
            </button>

              {/* Cena 3D */}
              <NaturalsCanvas />

          </div>
        </div>
      </div>

      <section style={{ height: "150vh" }} />

      <style jsx>{`
        .hero-section {
          --stageH: 90svh;
          --padTop: -60vh;
          --padBottom: 0.6vh;
          --viewportShiftY: 64vh;
          --canvasW: 300vw;
          --contentScale: 0.45;
        }
        .hero-title { display: block; }
        @media (min-width: 1440px) {
          .hero-section {
            --stageH: 148svh;
            --padTop: -6vh;
            --padBottom: 12vh;
            --viewportShiftY: 20vh;
            --canvasW: 110vw;
            --contentScale: 0.84;
          }
        }
        @media (max-height: 700px) {
          .hero-section { --stageH: 94svh; }
        }
      `}</style>

      {/* Ajustes finos de centralização extrema em ≤360px */}
      <style jsx global>{`
        /* iPhone 5 / telas muito estreitas:
           - sem left/translate no wrapper
           - garante centralização real por layout
        */
        @media (max-width: 360px) {
          #hero h1, #hero p { margin-left: auto !important; margin-right: auto !important; }
          #hero [data-fit-inner] { margin-left: auto !important; margin-right: auto !important; }
        }

        html, body { overflow-x: hidden; }
        #hero { overflow-x: hidden; }
      `}</style>
    </section>
  );
}
