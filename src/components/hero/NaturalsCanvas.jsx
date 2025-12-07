"use client";
import { Canvas } from "@react-three/fiber";
import NaturalsScene from "./NaturalsScene";
import { Suspense, useEffect, useMemo, useState } from "react";
import { useProgress } from "@react-three/drei";
import Image from "next/image";

export default function NaturalsCanvas() {
  const { progress, active, errors } = useProgress();
  const [isReady, setIsReady] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);
  const [firstFrame, setFirstFrame] = useState(false);
  const [startedAt] = useState(() => Date.now());
  const pct = Math.floor(Math.min(100, progress));
  
  useEffect(() => {
    if (typeof document !== "undefined") {
      const html = document.documentElement; const body = document.body;
      html.style.overflowX = "hidden"; body.style.overflowX = "hidden";
      return () => { html.style.overflowX = "hidden"; body.style.overflowX = "hidden"; };
    }
  }, []);

  useEffect(() => {
    if (!active && progress >= 100 && sceneReady && firstFrame) {
      const minVisible = 600;
      const elapsed = Date.now() - startedAt;
      const wait = Math.max(180, minVisible - elapsed);
      const id = setTimeout(() => setIsReady(true), wait);
      return () => clearTimeout(id);
    }
  }, [active, progress, sceneReady, firstFrame, startedAt]);

  const dprRange = useMemo(() => [1, typeof window !== "undefined" ? Math.min(1.5, window.devicePixelRatio || 1.5) : 1.5], []);

  return (
    <div className={isReady ? "fixed inset-0 overflow-visible" : "fixed inset-0 overflow-hidden"}>
      {!isReady && (
        <div className="absolute inset-0 z-50 grid place-items-center bg-black/85 backdrop-blur-sm">
          <div className="pointer-events-none absolute left-6 top-[calc(6px+env(safe-area-inset-top))] hidden xl:block z-[60]">
            <Image src="/hero/logo.png" alt="NaturalsClub" width={152} height={36} className="opacity-95" priority />
          </div>
          <div className="w-[92vw] max-w-[480px] rounded-3xl border border-white/15 p-6 shadow-2xl bg-white/5 relative overflow-hidden">
            <div className="absolute inset-0 pointer-events-none" style={{
              background: "radial-gradient(120px 60px at 50% 20%, rgba(40,162,99,0.35), transparent 70%)"
            }} />
            <div className="flex items-center justify-center mb-3">
              <Image src="/hero/logo.png" alt="NaturalsClub" width={132} height={30} className="opacity-95" priority />
            </div>
            <div role="status" aria-live="polite" className="mb-3 text-center text-white text-sm tracking-wide">CARREGANDO EXPERIÊNCIA</div>
            <div className="mb-4 text-center text-white/80 text-xs">{pct}%</div>
            <div className="bar-track">
              <div className="bar-fill" style={{ width: `${pct}%` }}>
                <div className="bar-stripes" />
                <div className="bar-head" />
              </div>
            </div>
            {errors && errors.length > 0 && (
              <div className="mt-3 text-center text-red-300 text-xs">Falha ao carregar assets</div>
            )}
          </div>
        </div>
      )}

      <Canvas dpr={dprRange} gl={{ antialias: true, alpha: true }} camera={{ fov: 45 }}>
        <Suspense fallback={null}>
          <NaturalsScene onReady={() => setSceneReady(true)} onFirstFrame={() => setFirstFrame(true)} />
        </Suspense>
      </Canvas>

      <style jsx>{`
        .bar-track { position: relative; width: 100%; height: 10px; border-radius: 9999px; background: linear-gradient(180deg, rgba(255,255,255,0.12), rgba(0,0,0,0.4)); box-shadow: inset 0 1px 0 rgba(255,255,255,0.08); overflow: hidden; }
        .bar-fill { position: absolute; left: 0; top: 0; height: 100%; border-radius: 9999px; background: linear-gradient(90deg, #1AD668 0%, #0F3C25 100%); filter: drop-shadow(0 0 10px rgba(26,214,104,0.25)); }
        .bar-stripes { position: absolute; inset: 0; background-image: repeating-linear-gradient(135deg, rgba(40,162,99,0.35) 0px, rgba(40,162,99,0.35) 18px, rgba(26,214,104,0.15) 18px, rgba(26,214,104,0.15) 36px); background-size: 200% 100%; animation: stripesMove 1.6s linear infinite; mix-blend-mode: screen; }
        .bar-head { position: absolute; right: -8px; top: 50%; transform: translateY(-50%); width: 18px; height: 18px; border-radius: 9999px; background: radial-gradient(closest-side, rgba(26,214,104,0.85), rgba(26,214,104,0.3) 70%, transparent 75%); box-shadow: 0 0 18px rgba(26,214,104,0.6); animation: pulse 2s ease-in-out infinite; }
        @keyframes stripesMove { to { background-position: -200% 0; } }
        @keyframes pulse { 0%, 100% { opacity: 0.8; } 50% { opacity: 1; } }
      `}</style>
    </div>
  );
}
