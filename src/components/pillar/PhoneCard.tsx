"use client";

import dynamic from "next/dynamic";
import React, { useMemo } from "react";

const Lottie = dynamic(() => import("lottie-react"), { ssr: false });

type Props = {
  /** JSON importado da animação */
  src: any;
  /** deslocamento para casar com o layout */
  side?: "left" | "right";
  /** caminho base em /public onde ficam os assets dessa animação (sem o `u`) */
  assetsPath?: string; // ex.: "/lotties/dieta/"
  className?: string;
};

export default function PhoneCard({
  src,
  side = "left",
  assetsPath,
  className = "",
}: Props) {
  // auto-fix do assetsPath conforme o "u" do JSON
  const finalAssetsPath = useMemo(() => {
    if (!assetsPath) return undefined;
    const u: string =
      Array.isArray(src?.assets)
        ? (src.assets.find((a: any) => typeof a?.u === "string")?.u ?? "")
        : "";
    // normaliza barra final
    const base = assetsPath.endsWith("/") ? assetsPath : assetsPath + "/";
    // Se o JSON já tem u="images/", devolvemos apenas a base.
    // Se o JSON tem u="", adicionamos "images/" porque seus arquivos estão nessa subpasta.
    return u ? base : base + "images/";
  }, [assetsPath, src]);

  return (
    <div
      className={[
        "relative",
        side === "left"
          ? "sm:-translate-x-8 md:-translate-x-12 lg:-translate-x-14"
          : "",
        className,
      ].join(" ")}
    >
      {/* glow */}
      <div className="absolute -inset-5 -z-10 rounded-[28px] bg-emerald-400/10 blur-2xl" />

      {/* moldura do aparelho */}
      <div className="relative mx-auto w-[300px] max-w-[80vw] aspect-[300/520] rounded-[28px] border border-white/15 bg-zinc-800/40 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.6)] backdrop-blur">
        {/* notch */}
        <div className="absolute left-1/2 top-2 h-5 w-28 -translate-x-1/2 rounded-full bg-black/70" />

        {/* tela */}
        <div
          className="absolute inset-0 rounded-[28px] overflow-hidden"
          style={{ padding: "18px 12px 22px" }}
        >
          <div className="h-full w-full rounded-[22px] bg-black/30 overflow-hidden">
          <Lottie
            animationData={src}
            loop
            autoplay
            assetsPath={assetsPath}                
            renderer="svg"
            rendererSettings={{ preserveAspectRatio: "xMidYMid slice" }}
/>  
          </div>
        </div>
      </div>
    </div>
  );
}
