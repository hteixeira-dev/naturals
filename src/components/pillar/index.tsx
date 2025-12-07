// src/components/pillars/index.tsx
"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { Sora } from "next/font/google";

import DIAGNOSTICO from "@/lotties/diagnostico/DIAGNOSTICO.json";
import DIETA from "@/lotties/dieta/CARD-DIETA.json";
import EXERCICIOS from "@/lotties/exercicios/CARD-EXERCICIOS-SECTION-2.json";
import WHATSAPP from "@/lotties/whatsapp/CARD-WHATSAPP-SECTION-2.json";

const ANIMS = [DIAGNOSTICO, DIETA, EXERCICIOS, WHATSAPP];
const ASSET_PATHS = [
  "/lotties/diagnostico/images/",
  "/lotties/dieta/images/",
  "/lotties/exercicios/images/",
  "/lotties/whatsapp/images/",
] as const;

type StepItem = { lines: string[] };
type Props = { items?: StepItem[]; className?: string };
type PillarsSectionProps = { onOpenModal?: () => void };

const sora = Sora({ subsets: ["latin"], weight: ["300", "400", "700"] });

const R = 22;
const G = 6;

/** Reduz a fonte apenas se o conteúdo ultrapassar a largura disponível (mobile/tablet). */
function useShrinkToFitOnceOverflow(hostRef: React.RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const inner = host.querySelector<HTMLElement>("[data-fit-inner]");
    if (!inner) return;

    const fit = () => {
      host.style.fontSize = ""; // deixa CSS base mandar
      const cs = getComputedStyle(host);
      const padL = parseFloat(cs.paddingLeft || "0") || 0;
      const padR = parseFloat(cs.paddingRight || "0") || 0;
      const avail = Math.max(0, host.clientWidth - padL - padR);
      const need = inner.getBoundingClientRect().width;
      if (need <= avail || avail === 0) return;

      const currentFS = parseFloat(cs.fontSize || "0") || 0;
      if (!currentFS) return;

      // redução mínima necessária (suave)
      const scale = avail / need; // 0..1
      const next = Math.max(12, currentFS * scale);
      host.style.fontSize = `${next}px`;
    };

    const ro = new ResizeObserver(fit);
    ro.observe(host);
    ro.observe(inner);

    const on = () => fit();
    window.addEventListener("resize", on);
    window.addEventListener("orientationchange", on);
    (document as any).fonts?.ready?.then(on).catch(() => {});
    fit();
    requestAnimationFrame(fit);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", on);
      window.removeEventListener("orientationchange", on);
    };
  }, [hostRef]);
}

export default function PillarsSection({
  items = [
    {
      lines: [
        "Realizamos um Diagnóstico 360° da sua vida para",
        "criar um Protocolo Naturals personalizado, levamos",
        "em consideração o seu tempo disponível para treinar,",
        "suas preferências alimentares, histórico e objetivos",
        "para um plano sob medida para você.",
      ],
    },
    {
      lines: [
        "Uma dieta que cabe no seu bolso e de fácil adesão",
        "com muitas opções de substituição, personalizada",
        "aos seus gostos e objetivos, disponível em um",
        "aplicativo para acessar quando quiser.",
      ],
    },
    {
      lines: [
        "O protocolo de exercícios é ajustado ao seu tempo",
        "disponível, incluindo vídeos para execução correta e",
        "informações sobre descanso, séries e repetições.",
        "Acesse tudo pelo app MFit, onde e quando quiser.",
      ],
    },
    {
      lines: [
        "Oferecemos suporte individual e acompanhamento",
        "constante via WhatsApp para evitar que você desista,",
        'garantindo sua evolução com nosso "Protocolo Anti-',
        'desistência".',
      ],
    },
  ],
  className,
  onOpenModal,
}: Props & PillarsSectionProps) {
  const listRef = useRef<HTMLUListElement | null>(null);
  const rowRefs = useRef<(HTMLLIElement | null)[]>([]);
  const setRowRef = (i: number) => (el: HTMLLIElement | null) => { rowRefs.current[i] = el; };

  const numRefs = useRef<(HTMLDivElement | null)[]>([]);
  const paraRefs = useRef<(HTMLDivElement | null)[]>([]);
  const setNumRef = (i: number) => (el: HTMLDivElement | null) => { numRefs.current[i] = el; };
  const setParaRef = (i: number) => (el: HTMLDivElement | null) => { paraRefs.current[i] = el; };

  const [segmentsDesktop, setSegmentsDesktop] = useState<{ top: number; height: number }[]>([]);
  const [segmentsStack, setSegmentsStack] = useState<{ top: number; height: number }[]>([]);

  const [hydrated, setHydrated] = useState(false);
  useEffect(() => { setHydrated(true); }, []);

  const [vw, setVw] = useState<number>(typeof window === "undefined" ? 1200 : window.innerWidth);
  useEffect(() => {
    const onRes = () => setVw(window.innerWidth);
    window.addEventListener("resize", onRes);
    onRes();
    return () => window.removeEventListener("resize", onRes);
  }, []);
  const isTablet = vw >= 820 && vw < 1181;
  const isPhablet = vw >= 481 && vw < 820;
  const isMidPhone = vw >= 361 && vw < 481;

  const GAP_ABOVE_NUM_BASE = 14;
  const GAP_BELOW_PARA_BASE = 14;
  const GAP_ABOVE_NUM = isTablet ? 36 : isPhablet ? 32 : isMidPhone ? 28 : GAP_ABOVE_NUM_BASE;
  const GAP_BELOW_PARA = isTablet ? 22 : isPhablet ? 18 : isMidPhone ? 16 : GAP_BELOW_PARA_BASE;

  const NUM_TO_LOTTIE_SM = [-104, -106, -106, -110];
  const LOTTIE_TO_PARA_SM = -90;
  const NUM_TO_LOTTIE_MD = [-92, -94, -94, -98];
  const LOTTIE_TO_PARA_MD = -78;
  const NUM_TO_LOTTIE_PH = [-46, -48, -48, -52];
  const LOTTIE_TO_PARA_PH = -22;
  const NUM_TO_LOTTIE_TB = [-32, -34, -34, -38];
  const LOTTIE_TO_PARA_TB = -16;

  const measureSafely = (fn: () => void) => {
    fn();
    requestAnimationFrame(() => requestAnimationFrame(fn));
    setTimeout(fn, 120);
    setTimeout(fn, 300);
  };

  useEffect(() => {
    const update = () => {
      if (!listRef.current) return;
      const listBox = listRef.current.getBoundingClientRect();

      const centers = rowRefs.current.filter(Boolean).map((el) => {
        const r = el!.getBoundingClientRect();
        return r.top - listBox.top + r.height / 2;
      });
      const gapR = R + G;
      const nextDesktop: { top: number; height: number }[] = [];
      for (let i = 0; i < centers.length - 1; i++) {
        const start = centers[i] + gapR;
        const end = centers[i + 1] - gapR;
        nextDesktop.push({ top: Math.round(start), height: Math.max(0, Math.round(end - start)) });
      }
      setSegmentsDesktop(nextDesktop);

      const nextStack: { top: number; height: number }[] = [];
      for (let i = 0; i < items.length - 1; i++) {
        const p = paraRefs.current[i];
        const n = numRefs.current[i + 1];
        if (!p || !n) continue;

        const rp = p.getBoundingClientRect();
        const rn = n.getBoundingClientRect();

        const start = Math.round(rp.bottom - listBox.top + GAP_BELOW_PARA);
        const end = Math.round(rn.top - listBox.top - GAP_ABOVE_NUM);
        const height = Math.max(8, end - start);
        nextStack.push({ top: start, height });
      }
      setSegmentsStack(nextStack);
    };

    const ro = new ResizeObserver(() => measureSafely(update));
    if (listRef.current) ro.observe(listRef.current);
    rowRefs.current.forEach((el) => el && ro.observe(el));
    paraRefs.current.forEach((el) => el && ro.observe(el));
    numRefs.current.forEach((el) => el && ro.observe(el));

    const onResize = () => measureSafely(update);
    const onScroll = () => measureSafely(update);
    const onLoad = () => measureSafely(update);

    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("load", onLoad);

    measureSafely(update);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("load", onLoad);
    };
  }, [items.length, vw, GAP_ABOVE_NUM, GAP_BELOW_PARA]);

  /** H1 MOBILE/TABLET: shrink-to-fit quando necessário */
  const mobileH1Ref = useRef<HTMLHeadingElement | null>(null);
  useShrinkToFitOnceOverflow(mobileH1Ref);

  return (
    <section
      id="pillars"
      className={`relative isolate overflow-hidden bg-[#0a0f0d] text-white py-20 md:py-12 ${className ?? ""}`}
      style={
        {
          ["--h1-size" as any]: "52.4px",
          ["--h1-lh" as any]: "1",
          ["--h1-maxw" as any]: "28ch",
          ["--para-size" as any]: "24.2px",
          ["--para-maxw" as any]: "62ch",
          ["--gap" as any]: "8rem",
          ["--lottie-w" as any]: "min(100%, 560px)",
          ["--lottie-h" as any]: "500px",
          ["--glow-blur" as any]: "72px",
          ["--glow-opacity" as any]: "0.34",
          ["--glow-radius" as any]: "52%",
          ["--glow-left-x" as any]: "29%",
          ["--glow-right-x" as any]: "71%",
        } as React.CSSProperties}
    >
      <div className="absolute inset-0 -z-20">
        <Image src="/pillar/fundo.jpg" alt="" fill sizes="100vw" className="object-cover" />
      </div>
      <div className="absolute inset-0 -z-10 bg-black/40" aria-hidden />

      {/* DESKTOP */}
      <div className="mx-auto max-w-6xl px-6 text-center relative only-desktop">
        <h1
          className={`${sora.className} font-bold text-center text-transparent bg-clip-text h1-balance`}
          style={{
            fontSize: "var(--h1-size)",
            lineHeight: "var(--h1-lh)",
            letterSpacing: "0",
            maxWidth: "var(--h1-maxw)",
            marginInline: "auto",
            backgroundImage:
              "linear-gradient(180deg, #FFFFFF 50.01%, #383838 100.03%)," +
              "linear-gradient(85.25deg, rgba(0,0,0,0) 63.99%, rgba(40,162,99,0.55) 107.91%)," +
              "linear-gradient(82.38deg, rgba(0,0,0,0) -53.7%, rgba(40,162,99,0.5) -14.15%)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          <span className="block">Os 4 Pilares do Shape de Elite</span>
          <span className="block">com o Protocolo da Naturals</span>
        </h1>
      </div>

      {/* MOBILE/TABLET */}
      <div className="mx-auto max-w-6xl px-6 text-center relative only-mobile">
        <h1
          ref={mobileH1Ref}
          className={`${sora.className} font-bold text-center text-transparent bg-clip-text h1-mobile`}
          style={{
            lineHeight: 1.08,
            letterSpacing: "-0.0125em",
            width: "100%",            // CENTRALIZAÇÃO DO H1 — FIX
            marginInline: "auto",     // CENTRALIZAÇÃO DO H1 — FIX
            paddingInline: 2,         // micro safety contra clipping sub-pixel
            backgroundImage:
              "linear-gradient(180deg,#FFFFFF 50.01%,#383838 100.03%)," +
              "linear-gradient(85.25deg,rgba(0,0,0,0) 63.99%,rgba(40,162,99,0.55) 107.91%)," +
              "linear-gradient(82.38deg,rgba(0,0,0,0) -53.7%,rgba(40,162,99,0.5) -14.15%)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            WebkitTextFillColor: "transparent",
            textAlign: "center",      // CENTRALIZAÇÃO DO H1 — FIX
          }}
        >
          <span
            data-fit-inner
            className="inline-block w-auto"       // CENTRALIZAÇÃO DO H1 — FIX (mede o conteúdo real)
            style={{ textAlign: "center" }}
          >
            <span className="block h1-line" style={{ whiteSpace: "nowrap" }}>
              Os 4 Pilares do Shape de Elite
            </span>
            <span className="block h1-line" style={{ whiteSpace: "nowrap" }}>
              com o Protocolo da Naturals
            </span>
          </span>
        </h1>
      </div>

      {/* ==== resto da seção ==== */}
      <div className="relative mt-40 mx-auto max-w-8xl px-6">
        <div className="line-desktop pointer-events-none absolute left-1/2 top-0 hidden h-full -translate-x-1/2 min-[1181px]:block">
          {segmentsDesktop.map((s, i) => (
            <div key={i} className="absolute left-1/2 w-px -translate-x-1/2 bg-white/80" style={{ top: s.top, height: s.height }} />
          ))}
        </div>

        <div className="line-stack pointer-events-none absolute left-1/2 top-0 block h-full -translate-x-1/2 min-[1181px]:hidden" style={{ zIndex: 15 }}>
          {segmentsStack.map((s, i) => (
            <div key={i} className="absolute left-1/2 w-px -translate-x-1/2 bg-white/80" style={{ top: s.top, height: s.height }} />
          ))}
        </div>

        <ul ref={listRef} role="list" className="grid" style={{ gap: "var(--gap)" } as React.CSSProperties}>
          {items.map((it, i, arr) => {
            const isLast = i === arr.length - 1;
            const leftHasLottie = i === 0 || i === 2;
            const anim = ANIMS[i];
            const assetsBase = ASSET_PATHS[i];
            const mobileText = it.lines.join(" ").replace(/\s+/g, " ").trim();

            const numMb = isTablet
              ? NUM_TO_LOTTIE_TB[i]
              : isPhablet
              ? NUM_TO_LOTTIE_PH[i]
              : isMidPhone
              ? NUM_TO_LOTTIE_MD[i]
              : NUM_TO_LOTTIE_SM[i];

            const paraMt = isTablet
              ? LOTTIE_TO_PARA_TB
              : isPhablet
              ? LOTTIE_TO_PARA_PH
              : isMidPhone
              ? LOTTIE_TO_PARA_MD
              : LOTTIE_TO_PARA_SM;

            return (
              <li key={i} ref={setRowRef(i)} className="relative overflow-visible">
                <div className="is-not-desktop">
                  <div className="flex flex-col items-center text-center">
                    <div
                      ref={setNumRef(i)}
                      className="relative z-20 grid h-11 w-11 place-items-center rounded-full border border-white bg-white text-[20px] font-extrabold text-black"
                      style={hydrated ? { marginBottom: numMb } : undefined}
                      suppressHydrationWarning
                    >
                      {i + 1}
                    </div>

                    <div className="relative z-10 w-full flex justify-center">
                      <LottieOnly
                        src={anim}
                        assetsPath={assetsBase}
                        className=""
                        boostBottom={isLast}
                      />
                    </div>

                    <div
                      ref={setParaRef(i)}
                      className="relative z-20 w-full"
                      style={hydrated ? { maxWidth: "var(--para-maxw)", marginTop: paraMt } : { maxWidth: "var(--para-maxw)" }}
                      suppressHydrationWarning
                    >
                      <p
                        className={`${sora.className} text-white pillars-lines mobile-para`}
                        style={{ fontWeight: 400, fontSize: "var(--para-size)", lineHeight: "147%", letterSpacing: 0, marginInline: "auto" }}
                      >
                        {mobileText}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="is-desktop">
                  <div className="grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_0px_minmax(0,1fr)] items-center gap-12 md:gap-16">
                    <div className="sm:col-start-1">
                      {leftHasLottie ? (
                        <LottieOnly src={anim} assetsPath={assetsBase} className="ml-auto" boostBottom={isLast} />
                      ) : (
                        <Para lines={it.lines} side="left" className="mr-auto sm:pr-0 md:pr-0 lg:pr-0" />
                      )}
                    </div>
                    <div className="sm:col-start-3">
                      {leftHasLottie ? (
                        <Para lines={it.lines} side="right" className="ml-auto sm:pl-4 md:pl-6 lg:pl-8" />
                      ) : (
                        <LottieOnly src={anim} assetsPath={assetsBase} className="mr-auto" boostBottom={isLast} />
                      )}
                    </div>
                  </div>

                    <div className="pointer-events-none absolute left-1/2 top-1/2 z-20 hidden -translate-x-1/2 -translate-y-1/2 sm:block">
                      <div className="grid h-11 w-11 place-items-center rounded-full border border-white bg-white text-[20px] font-extrabold text-black">
                        {i + 1}
                      </div>
                    </div>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="is-not-desktop mt-14 w-full text-center">
          <button
            onClick={onOpenModal}
            className="cta-mobile group relative inline-flex items-center justify-center rounded-full font-semibold leading-[1.2] px-6 py-3 transition-all duration-300 ease-out hover:scale-[1.045] mx-auto"
            style={{
              fontSize: "clamp(14px, 3.7vw, 17px)",
              background: "linear-gradient(91.55deg, #28A263 -31.95%, #0F3C25 104.03%)",
              border: "4.1px solid #005127",
              boxShadow: "inset 0 0 25.54px 0 #0000006E, 0 0 38px 0 rgba(29,93,60,0.06)",
              color: "#FFFFFF",
            }}
          >
            Quero meter o shape
          </button>
        </div>

        <div aria-hidden className="is-not-desktop h-[3px]" />
      </div>

      <style jsx global>{`
        @media (min-width: 1181px) { .is-desktop { display:block; } .is-not-desktop { display:none; } .only-desktop{display:block} .only-mobile{display:none} }
        @media (max-width: 1180px) { .is-desktop { display:none; } .is-not-desktop { display:block; } .only-desktop{display:none} .only-mobile{display:block} }

        .h1-balance { text-wrap: balance; }
        .mobile-para { text-wrap: pretty; hyphens: auto; }
        .line-stack { z-index: 15; }

        /* ===== H1 MOBILE/TABLET ===== */
        .h1-mobile { width: 100% !important; max-width: none !important; }
        .h1-mobile .h1-line { white-space: nowrap; }

        /* Faixas com micro-ajustes — começa no iPhone 12 Pro pra baixo */
        @media (min-width: 391px) and (max-width: 414px) {
          .h1-mobile { font-size: clamp(23px, 6.2vw, 38px); letter-spacing: -0.012em; }
          #pillars { --gap: 12rem !important; }
        }
        @media (min-width: 361px) and (max-width: 390px) {
          .h1-mobile { font-size: clamp(21px, 5.8vw, 34px); letter-spacing: -0.0125em; }
          #pillars { --gap: 12rem !important; }
        }
        @media (min-width: 321px) and (max-width: 360px) {
          .h1-mobile { font-size: clamp(19px, 5.4vw, 31px); letter-spacing: -0.013em; }
          #pillars { --gap: 10.8rem !important; }
        }
        @media (max-width: 320px) {
          .h1-mobile { font-size: clamp(18px, 5.2vw, 28px); letter-spacing: -0.0135em; }
          #pillars { --gap: 9.8rem !important; }
        }

        /* Parágrafos sob as animações — leve redução no mobile */
        @media (max-width: 360px) {
          #pillars { --para-size: clamp(10.8px, 3.0vw, 12.6px) !important; }
          #pillars .mobile-para { line-height: 1.47 !important; }
        }
        @media (min-width: 361px) and (max-width: 480px) {
          #pillars { --para-size: clamp(12.1px, 2.55vw, 14.8px) !important; }
          #pillars .mobile-para { line-height: 1.5 !important; }
        }

        /* Phablets / Tab S7 portrait (mantido) */
        @media (min-width: 481px) and (max-width: 819.98px) {
          .h1-mobile { font-size: clamp(30px, 5.6vw, 72px); letter-spacing: -0.01em; }
        }
        /* iPad Air e tablets (mantido) */
        @media (min-width: 820px) and (max-width: 1180px) {
          .h1-mobile { font-size: clamp(34px, 4.4vw, 92px); letter-spacing: -0.01em; }
        }

        @media (min-width: 1181px) and (max-width: 1440px) {
          #pillars { --para-size: clamp(16px, 1.35vw, 18.8px) !important; --para-maxw: 56ch !important; }
        }

        html, body { overflow-x: clip; }
        #pillars { overflow-x: clip; }
      `}</style>
    </section>
  );
}

/* Lottie + glow */
function LottieOnly({
  src,
  assetsPath,
  className = "",
  boostBottom = false,
}: {
  src: any;
  assetsPath: string;
  className?: string;
  boostBottom?: boolean;
}) {
  const hostRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let anim: any, mounted = true;
    (async () => {
      const lottie = (await import("lottie-web")).default;
      if (!mounted || !hostRef.current) return;
      anim = lottie.loadAnimation({
        container: hostRef.current,
        renderer: "svg",
        loop: true,
        autoplay: true,
        animationData: src,
        assetsPath,
        rendererSettings: {
          progressiveLoad: true,
          preserveAspectRatio: "xMidYMid meet",
          hideOnTransparent: true,
        },
      });
    })();
    return () => { mounted = false; try { anim?.destroy(); } catch {} };
  }, [src, assetsPath]);

  return (
    <div
      className={`relative ${className}`}
      style={{ width: "var(--lottie-w)", height: "var(--lottie-h)", overflow: "visible" }}
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0" style={{ overflow: "visible" }}>
        <div
          className="absolute"
          style={{
            inset: 0,
            background: `radial-gradient(circle at var(--glow-left-x) ${boostBottom ? "58%" : "52%"},
              rgba(192,244,151,0.92) 0%,
              rgba(192,244,151,0.72) 18%,
              rgba(192,244,151,0) var(--glow-radius))`,
            filter: `blur(var(--glow-blur))`,
            opacity: `var(--glow-opacity)`,
          }}
        />
        <div
          className="absolute"
          style={{
            inset: 0,
            background: `radial-gradient(circle at var(--glow-right-x) ${boostBottom ? "60%" : "56%"},
              rgba(45,219,129,0.86) 0%,
              rgba(45,219,129,0.66) 16%,
              rgba(45,219,129,0) var(--glow-radius))`,
            filter: `blur(var(--glow-blur))`,
            opacity: `var(--glow-opacity)`,
          }}
        />
        <div
          className="absolute"
          style={{
            left: "-10%",
            right: "-10%",
            top: "55%",
            bottom: boostBottom ? "-30%" : "-18%",
            background: `radial-gradient(60% 80% at 50% 80%,
              rgba(45,219,129,0.28) 0%,
              rgba(45,219,129,0.12) 45%,
              rgba(45,219,129,0) 100%)`,
            filter: "blur(calc(var(--glow-blur) * 1.1))",
            opacity: boostBottom ? 0.38 : 0.32,
          }}
        />
      </div>

      <div ref={hostRef} className="relative z-10 w-full h-full" />
    </div>
  );
}

function Para({
  lines,
  side,
  className = "",
}: {
  lines: string[];
  side: "left" | "right";
  className?: string;
}) {
  const align = side === "left" ? "text-left sm:text-right" : "text-left";
  return (
    <div data-side={side} className={`max-w-[820px] sm:max-w-[860px] ${align} ${className}`}>
      <p
        className={`${sora.className} text-white pillars-lines`}
        style={{ fontWeight: 400, fontStyle: "normal", fontSize: "var(--para-size)", lineHeight: "147%", letterSpacing: 0 }}
      >
        {lines.map((l, idx) => (
          <span key={idx} className="block">
            {l}
          </span>
        ))}
      </p>
    </div>
  );
}
