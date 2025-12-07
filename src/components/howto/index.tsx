// src/components/howto.tsx
"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Sora, DM_Sans } from "next/font/google";

import CARD1 from "@/lotties/card1/CARD-1.json";
import CARD2 from "@/lotties/card2/CARD-2.json";
import CARD3 from "@/lotties/card3/CARD-3.json";
import CARD4 from "@/lotties/card4/CARD-4.json";

const sora = Sora({ subsets: ["latin"], weight: ["300", "600", "700"] });
const dmSans = DM_Sans({ subsets: ["latin"], weight: ["600"] });

/* grid */
const GRID_COL_GAP = 88;
const GRID_ROW_GAP = 56;

/* width var */
const BIG_CARD_WIDTH = "var(--card-w)";

/* animações e assetsBase (sem "images/") */
const CARD_ANIMS = [CARD1, CARD2, CARD3, CARD4];
const ASSET_BASES = [
  "/lotties/card1/",
  "/lotties/card2/",
  "/lotties/card3/",
  "/lotties/card4/",
] as const;

/* mapeamento manual de arquivos por card (posição == número do image_X) */
const CARD_IMAGE_FILES: string[][] = [
  // card1 (agora só 0..1)
  ["img_0.png", "img_1.png"],
  // card2 (sem mudanças)
  ["img_0.png", "img_1.png"],
  // card3 (atenção ao JPG no índice 1)
  ["img_0.png", "img_1.jpg", "img_2.png"],
  // card4 (agora 0..8)
  [
    "img_0.png",
    "img_1.png",
    "img_2.png",
    "img_3.png",
    "img_4.png",
    "img_5.png",
    "img_6.png",
    "img_7.png",
    "img_8.png",
  ],
];

type HowToSectionProps = {
  onOpenModal?: () => void;
};

export default function HowToSection({ onOpenModal }: HowToSectionProps) {
  return (
    <section
      id="howto"
      className="howto relative isolate overflow-hidden text-white py-28 md:py-36"
      style={{
        backgroundColor: "#0a0f0d",
        backgroundImage: "url('/howto/fundo.jpg')",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center top",
        backgroundSize: "100% 100%",
        minHeight: "140vh",
      }}
    >
      <div className="absolute inset-0 -z-10 bg-black/40" aria-hidden />

      {/* head */}
      <div className="relative z-10 text-center max-w-3xl mx-auto px-6">
        <h1
          className={`${sora.className} font-bold text-transparent bg-clip-text`}
          style={{
            fontSize: "var(--h1-size)",
            lineHeight: 1.16,
            backgroundImage:
              "linear-gradient(180deg,#FFFFFF 50.01%,#383838 100.03%)," +
              "linear-gradient(85.25deg,rgba(0,0,0,0) 63.99%,rgba(40,162,99,0.55) 107.91%,rgba(0,0,0,0) 114.9%)," +
              "linear-gradient(82.38deg,rgba(0,0,0,0) -53.7%,rgba(40,162,99,0.5) -14.15%,rgba(0,0,0,0) 25.39%)",
            WebkitBackgroundClip: "text",
          }}
        >
          <span className="block">Como faço para</span>
          <span className="block">assinar a Naturals Club</span>
        </h1>
        <p
          className={`${sora.className} mt-3 text-transparent bg-clip-text`}
          style={{
            fontSize: "var(--p-size)",
            lineHeight: 1.3,
            backgroundImage:
              "linear-gradient(180deg,#FFFFFF 89.47%,#6C6C6C 172.11%)",
            WebkitBackgroundClip: "text",
          }}
        >
          e receber meu planejamento individualizado?
        </p>
      </div>

      {/* grid 1..4 */}
      <div className="relative z-10 mt-20 px-6 flex justify-center">
        <div
          className="grid w-full max-w-7xl"
          style={{
            gridTemplateColumns: "var(--grid-cols)",
            columnGap: "var(--col-gap)",
            rowGap: "var(--row-gap)",
            placeContent: "center",
          }}
        >
          {CARD_ANIMS.map((data, idx) => (
            <CardLottie
              key={idx}
              data={data}
              assetsBase={ASSET_BASES[idx]}
              assetFiles={CARD_IMAGE_FILES[idx]}
            />
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="relative z-10 mt-14 flex justify-center">
        <button
          onClick={onOpenModal}
          className={`${dmSans.className} group relative inline-flex items-center justify-center rounded-full font-semibold
                      text-[15px] md:text-[17px] lg:text-[20px] leading-[1.2]
                      px-9 md:px-10 lg:px-11 py-2.5 md:py-3
                      transition-all duration-300 ease-out
                      hover:px-10 md:hover:px-11 lg:hover:px-12
                      hover:py-3 md:hover:py-3.5 lg:hover:py-4
                      hover:scale-[1.045]`}
          style={{
            background:
              "linear-gradient(91.55deg,#28A263 -31.95%,#0F3C25 104.03%)",
            border: "4.1px solid #005127",
            boxShadow:
              "inset 0 0 25.54px #0000006E, 0 0 38px rgba(29,93,60,0.06)",
            color: "#FFFFFF",
          }}
        >
          Quero meter o shape
        </button>
      </div>

      {/* css */}
      <style jsx>{`
        .howto {
          --grid-cols: 1fr;
          --col-gap: 28px;
          --row-gap: 32px;
          --card-w: min(520px, 92vw);
          --h1-size: clamp(28px, 7vw, 40px);
          --p-size: clamp(14px, 3.5vw, 18px);
        }
        @media (min-width: 820px) and (max-width: 1180px) {
          .howto {
            --grid-cols: 1fr;
            --col-gap: 32px;
            --row-gap: 40px;
            --card-w: min(660px, 86vw);
            --h1-size: clamp(30px, 4.8vw, 48px);
            --p-size: clamp(16px, 2.6vw, 19px);
          }
        }
        @media (min-width: 1024px) {
          .howto {
            --grid-cols: repeat(2, minmax(320px, 1fr));
            --col-gap: ${GRID_COL_GAP}px;
            --row-gap: ${GRID_ROW_GAP}px;
            --card-w: min(640px, 45vw);
            --h1-size: clamp(32px, 5vw, 52px);
            --p-size: clamp(16px, 2.2vw, 20px);
          }
        }
      `}</style>
    </section>
  );
}

/* card */
function CardLottie({
  data,
  assetsBase,
  assetFiles,
}: {
  data: any;
  assetsBase: string; // ex.: "/lotties/card1/"
  assetFiles: string[]; // ["img_0.png", ...]
}) {
  return (
    <div
      className="relative overflow-visible"
      style={{
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "center",
        padding: "8px 6px",
      }}
    >
      <LottieInline
        animationData={data}
        assetsBase={assetsBase}
        width={BIG_CARD_WIDTH}
        preserveAspectRatio="xMidYMid meet"
        assetFiles={assetFiles}
      />
    </div>
  );
}

/* player */
function LottieInline({
  animationData,
  assetsBase,
  width = "min(640px, 45vw)",
  preserveAspectRatio = "xMidYMid meet",
  loop = true,
  autoplay = true,
  assetFiles = [],
}: {
  animationData: any;
  assetsBase: string; // SEM "images/"
  width?: string;
  preserveAspectRatio?: "xMidYMid meet" | "xMidYMid slice" | string;
  loop?: boolean;
  autoplay?: boolean;
  assetFiles?: string[]; // map image_X -> arquivo
}) {
  const hostRef = useRef<HTMLDivElement | null>(null);

  // aplica mapa manual de arquivos por image_X
  const patchedData = useMemo(() => {
    const clone = JSON.parse(JSON.stringify(animationData));
    if (Array.isArray(clone?.assets)) {
      clone.assets.forEach((a: any) => {
        if (typeof a?.id === "string" && a.id.startsWith("image_")) {
          const idx = Number(a.id.split("_")[1]);
          const file = assetFiles[idx];
          if (file) {
            a.u = "images/"; // mantém a pasta
            a.p = file; // força o nome do arquivo
          }
        }
      });
    }
    return clone;
  }, [animationData, assetFiles]);

  // assetsPath final = "/lotties/cardX/images/"
  const computedAssetsPath = useMemo(() => {
    const base = assetsBase.endsWith("/") ? assetsBase : assetsBase + "/";
    return base + "images/";
  }, [assetsBase]);

  // aspect
  const aspect = useMemo(() => {
    const w = Number(patchedData?.w) || 1080;
    const h = Number(patchedData?.h) || 1080;
    return `${w}/${h}`;
  }, [patchedData]);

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
        animationData: patchedData,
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
  }, [patchedData, computedAssetsPath, loop, autoplay, preserveAspectRatio]);

  return (
    <div className="relative" style={{ width, aspectRatio: aspect }}>
      <div ref={hostRef} className="absolute inset-0" />
    </div>
  );
}
