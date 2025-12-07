// src/components/bonuses.tsx
"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Sora } from "next/font/google";

import BONUS_ACADEMY from "@/lotties/academy/BONUS-ACADEMY.json";
import BONUS_ACADEMY_MOBILE from "@/lotties/academy/ACADEMY-MOBILE.json";
import BONUS_COMUNIDADE from "@/lotties/comunidade/BONUS-COMUNIDADE.json";
import BONUS_COMUNIDADE_MOBILE from "@/lotties/comunidade/BONUS-COMUNIDADE-MOBILE.json";
import BONUS_MANUAL from "@/lotties/manual/BONUS-MANUAL.json";
import BONUS_MANUAL_MOBILE from "@/lotties/manual/BONUS-MANUAL-MOBILE.json";

const sora = Sora({ subsets: ["latin"], weight: ["300", "400", "600", "700"] });

const MAX_W = 1480;
const FLOOR_SPACE = 64;

const LOTTIE_BASE = {
  comunidade: "/lotties/comunidade/",
  academy: "/lotties/academy/",
  manual: "/lotties/manual/",
} as const;

/* strip */
function removeLayersByName(data: any, hideBy: string[]) {
  if (!hideBy?.length) return data;
  const match = (nm?: string) =>
    !!nm && hideBy.some((s) => nm.toLowerCase().includes(s.toLowerCase()));
  const clone = JSON.parse(JSON.stringify(data));
  const walk = (n: any) => {
    if (Array.isArray(n?.layers)) n.layers = n.layers.filter((ly: any) => !match(ly?.nm));
    if (Array.isArray(n?.assets)) n.assets.forEach((a: any) => Array.isArray(a?.layers) && walk(a));
  };
  walk(clone);
  return clone;
}

/* lottie */
function LottieInline({
  animationData,
  assetsBase,
  width = "min(1320px, 92vw)",
  preserveAspectRatio = "xMidYMid meet",
  loop = true,
  autoplay = true,
  hideLayersByName = [],
}: {
  animationData: any;
  assetsBase: string;
  width?: string;
  preserveAspectRatio?: "xMidYMid meet" | "xMidYMid slice" | string;
  loop?: boolean;
  autoplay?: boolean;
  hideLayersByName?: string[];
}) {
  const hostRef = useRef<HTMLDivElement | null>(null);

  const cleanedData = useMemo(
    () => removeLayersByName(animationData, hideLayersByName ?? []),
    [animationData, hideLayersByName]
  );

  const computedAssetsPath = useMemo(() => {
    const base = assetsBase.endsWith("/") ? assetsBase : assetsBase + "/";
    return base + "images/";
  }, [assetsBase]);

  const aspect = useMemo(() => {
    const w = Number(cleanedData?.w) || 1080;
    const h = Number(cleanedData?.h) || 1080;
    return `${w}/${h}`;
  }, [cleanedData]);

  useEffect(() => {
    let anim: any;
    let mounted = true;
    (async () => {
      const lottie = (await import("lottie-web")).default;
      if (!mounted || !hostRef.current) return;
      anim = lottie.loadAnimation({
        container: hostRef.current,
        renderer: "svg",
        loop,
        autoplay,
        animationData: cleanedData,
        assetsPath: computedAssetsPath,
        rendererSettings: {
          progressiveLoad: true,
          preserveAspectRatio,
          hideOnTransparent: true,
        },
      });
    })();
    return () => {
      mounted = false;
      try {
        anim?.destroy?.();
      } catch {}
    };
  }, [cleanedData, computedAssetsPath, loop, autoplay, preserveAspectRatio]);

  return (
    <div className="relative" style={{ width, aspectRatio: aspect }}>
      <div ref={hostRef} className="absolute inset-0 lottie-host" />
    </div>
  );
}

/* tipos */
type Row = {
  title: string;
  bodyLines: string[];
  renderExternalText?: boolean;
  lottieData: any;
  lottieAssetsBase: string;
  lottieWidth?: string;
  lottiePAR?: "xMidYMid meet" | "xMidYMid slice" | string;
  lottieShiftClass?: string;
  lottieScale?: number;
};

type Props = {
  id?: string;
  className?: string;
  rowsDesktop?: Row[];
  rowsMobile?: Row[];
  sectionBg?: string;
  sectionBgScaleW?: number;
  sectionBgScaleH?: number;
};

const DESK_WIDTH = "min(1320px, 92vw)";
const MOBILE_WIDTH = "min(1320px, 100vw)";

/* desktop rows */
const ROWS_DESKTOP: Row[] = [
  { title: "Comunidade dos Naturais", bodyLines: [], renderExternalText: false, lottieData: BONUS_COMUNIDADE, lottieAssetsBase: LOTTIE_BASE.comunidade, lottieWidth: DESK_WIDTH, lottiePAR: "xMidYMid meet", lottieShiftClass: "" },
  { title: "Naturals Academy", bodyLines: [], renderExternalText: false, lottieData: BONUS_ACADEMY, lottieAssetsBase: LOTTIE_BASE.academy, lottieWidth: DESK_WIDTH, lottiePAR: "xMidYMid meet", lottieShiftClass: "" },
  { title: "Manual de Boas-Vindas", bodyLines: [], renderExternalText: false, lottieData: BONUS_MANUAL, lottieAssetsBase: LOTTIE_BASE.manual, lottieWidth: DESK_WIDTH, lottiePAR: "xMidYMid meet", lottieShiftClass: "" },
];

/* mobile rows */
const ROWS_MOBILE: Row[] = [
  // mobile 1
  { title: "Comunidade (Mobile)", bodyLines: [], renderExternalText: false, lottieData: BONUS_COMUNIDADE_MOBILE, lottieAssetsBase: "/lotties/comunidade-mobile/", lottieWidth: MOBILE_WIDTH, lottiePAR: "xMidYMid meet", lottieShiftClass: "", lottieScale: 1.55 },
  // mobile 2 (meio)
  { title: "Academy (Mobile)", bodyLines: [], renderExternalText: false, lottieData: BONUS_ACADEMY_MOBILE, lottieAssetsBase: "/lotties/academy-mobile/", lottieWidth: MOBILE_WIDTH, lottiePAR: "xMidYMid meet", lottieShiftClass: "", lottieScale: 1.34 },
  // mobile 3
  { title: "Manual (Mobile)", bodyLines: [], renderExternalText: false, lottieData: BONUS_MANUAL_MOBILE, lottieAssetsBase: "/lotties/manual-mobile/", lottieWidth: MOBILE_WIDTH, lottiePAR: "xMidYMid meet", lottieShiftClass: "", lottieScale: 1.58  },
];

export default function BonusesSection({
  id = "bonuses",
  className,
  rowsDesktop = ROWS_DESKTOP,
  rowsMobile = ROWS_MOBILE,
  sectionBg = "/bonuses/fundo.jpg",
  sectionBgScaleW = 100,
  sectionBgScaleH = 100,
}: Props) {
  return (
    <section
      id={id}
      className={`relative isolate overflow-visible text-white ${className ?? ""} lottie-zone`}
      style={{
        backgroundImage: `url('${sectionBg}')`,
        backgroundRepeat: "no-repeat",
        backgroundPosition: "right top",
        backgroundSize: `${sectionBgScaleW}% ${sectionBgScaleH}%`,
        minHeight: "82vh",
      }}
    >
      {/* head */}
      <div className="mx-auto px-6 head-wrap" style={{ maxWidth: MAX_W }}>
        <h1
          className={`${sora.className} font-bold text-transparent bg-clip-text tracking-tight head-desktop head-desktop--offset`}
          style={{
            backgroundImage:
              "linear-gradient(180deg,#FFFFFF 50.01%,#383838 100.03%)," +
              "linear-gradient(85.25deg,rgba(0,0,0,0) 63.99%,rgba(40,162,99,0.55) 107.91%,rgba(0,0,0,0) 114.9%)," +
              "linear-gradient(82.38deg,rgba(0,0,0,0) -53.7%,rgba(40,162,99,0.5) -14.15%,rgba(0,0,0,0) 25.39%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            fontSize: "clamp(28px,4.6vw,44px)",
            lineHeight: 1.06,
            position: "relative",
            top: "clamp(140px, 12vw, 220px)",
            zIndex: 3,
          }}
        >
          <span className="block">Tenha acesso a bônus exclusivos</span>
          <span className="block">para facilitar a sua jornada!</span>
        </h1>

        <h1
          className={`${sora.className} font-bold text-transparent bg-clip-text tracking-tight head-mobile text-center`}
          style={{
            backgroundImage:
              "linear-gradient(180deg,#FFFFFF 50.01%,#383838 100.03%)," +
              "linear-gradient(85.25deg,rgba(0,0,0,0) 63.99%,rgba(40,162,99,0.55) 107.91%,rgba(0,0,0,0) 114.9%)," +
              "linear-gradient(82.38deg,rgba(0,0,0,0) -53.7%,rgba(40,162,99,0.5) -14.15%,rgba(0,0,0,0) 25.39%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            fontSize: "clamp(26px,5.2vw,38px)",
            lineHeight: 1.08,
          }}
        >
          <span className="block">Tenha acesso</span>
          <span className="block">a bônus exclusivos</span>
          <span className="block">para facilitar a sua jornada!</span>
        </h1>
      </div>

      {/* rows-d */}
      <div className="mx-auto px-6 mt-28 md:mt-32 rows-desktop lottie-block" style={{ maxWidth: MAX_W }}>
        <div className="flex flex-col gap-12 md:gap-14 rows-desktop-stack">
          {rowsDesktop.map((row, i) => (
            <BonusRow key={`desk-${i}`} row={row} index={i} />
          ))}
        </div>
      </div>

      {/* rows-m */}
      <div className="mx-auto px-6 mt-20 rows-mobile lottie-block" style={{ maxWidth: MAX_W }}>
        <div className="flex flex-col gap-12">
          {rowsMobile.map((row, i) => (
            <BonusRow key={`mob-${i}`} row={row} />
          ))}
        </div>
      </div>

      <div style={{ height: FLOOR_SPACE }} />

      <style jsx>{`
        .head-desktop { display: block; }
        .rows-desktop { display: block; }
        .head-mobile { display: none; }
        .rows-mobile { display: none; }
        .head-wrap { padding-top: clamp(0.25rem, 1vw, 0.75rem); }
        section#${id}.lottie-zone,
        section#${id}.lottie-zone * { scroll-snap-type: none !important; }
        section#${id}.lottie-zone { overscroll-behavior: auto !important; touch-action: pan-y !important; }
        .lottie-block, .lottie-block * { pointer-events: none !important; -webkit-user-select: none !important; user-select: none !important; }
        .lottie-host, .lottie-host * { pointer-events: none !important; touch-action: auto !important; }

        @media (min-width: 1181px) {
          .head-desktop--offset { transform: translateX(clamp(56px, 4.2vw, 96px)) translateY(22px); }
          .rows-desktop-stack > :global(*)[data-row-idx="1"] { margin-top: -200px; }
          .rows-desktop-stack > :global(*)[data-row-idx="2"] { margin-top: -110px; }
          .rows-desktop-stack { gap: 1.5rem !important; }
          section#${id} { min-height: 82vh; }
        }

        @media (max-width: 1180px) {
          .head-wrap { padding-top: clamp(3rem, 12vw, 4.5rem); }
          section#${id} { min-height: 90vh; }
          .head-desktop { display: none !important; }
          .rows-desktop { display: none; }
          .head-mobile { display: block; }
          .rows-mobile { display: block; }
          .rows-mobile { padding-left: 0; padding-right: 0; overflow-x: hidden; }
          .rows-mobile .lottie-frame { border: 1.5px solid rgba(236,240,245,0.9); border-radius: 16px; overflow: hidden; }
        }
      `}</style>
    </section>
  );
}

/* row */
function BonusRow({ row, index }: { row: Row; index?: number }) {
  const scale = row.lottieScale ?? 1;
  return (
    <div className="relative overflow-visible rounded-[20px] bonus-row" data-row-idx={typeof index === "number" ? index : undefined}>
      <div className="relative rounded-[20px]" style={{ padding: 0 }}>
        <div className="grid grid-cols-1 items-end overflow-visible" style={{ padding: "12px 0" }}>
          <div
            className="col-span-1"
            style={{
              minHeight: 240,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "visible",
              paddingLeft: 0,
              paddingRight: 0,
            }}
          >
            <figure className={`lottie-frame ${row.lottieShiftClass ?? ""}`} style={{ width: row.lottieWidth ?? DESK_WIDTH }} inert>
              <div style={{ transform: `scale(${scale})`, transformOrigin: "center" }}>
                <LottieInline
                  animationData={row.lottieData}
                  assetsBase={row.lottieAssetsBase}
                  width="100%"
                  preserveAspectRatio={row.lottiePAR ?? "xMidYMid meet"}
                  hideLayersByName={[]}
                />
              </div>
            </figure>
          </div>
        </div>
      </div>
    </div>
  );
}
