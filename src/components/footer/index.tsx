// src/components/footer.tsx
"use client";

import type React from "react";
import Image from "next/image";
import Link from "next/link";
import { Sora, DM_Sans } from "next/font/google";

const sora = Sora({ subsets: ["latin"], weight: ["300", "700"] });
const dmSans = DM_Sans({ subsets: ["latin"], weight: ["600"] });

type FooterProps = { onOpenModal?: () => void };

export default function Footer({ onOpenModal }: FooterProps) {
  const preventImgInteract = {
    draggable: false,
    onDragStart: (e: React.DragEvent) => e.preventDefault(),
    onContextMenu: (e: React.MouseEvent) => e.preventDefault(),
  };

  const borderColor = "#45FFB2";

  return (
    <footer id="footer" className="footer-section">
      <div className="wrap">
        <section className="card">
          <span className="corner-glow" aria-hidden />

          <div className="card-body">
            <h3
              className={`${sora.className} title text-center text-transparent bg-clip-text`}
              style={{ backgroundImage: "linear-gradient(180deg,#FFFFFF 50%,#B2B2B2 100%)" }}
            >
              Ainda está com dúvida?
            </h3>

            <p
              className={`${sora.className} desc text-center text-transparent bg-clip-text`}
              style={{ backgroundImage: "linear-gradient(180deg,#FFFFFF 85%,#9BA19D 160%)" }}
            >
              Fique tranquilo! Clique no botão abaixo para falar com um consultor do nosso time.
              Estamos prontos para te atender!
            </p>

            {/* CTA (abre modal) */}
            <button
              onClick={onOpenModal}
              className={`${dmSans.className} cta group rounded-2xl border transition-all duration-300 ease-out hover:scale-[1.02] hover:brightness-[1.06] active:scale-[0.995] select-none`}
              style={{
                marginTop: "72px",
                background:
                  "linear-gradient(87.97deg, rgba(0,192,74,0.30) 3.98%, rgba(0,90,34,0.30) 102.84%)",
                borderColor,
                boxShadow: "inset 0 0 24px rgba(0,0,0,0.35)",
              }}
              aria-label="Quero falar com um consultor"
              type="button"
            >
              <div className="cta-inner">
                <Image
                  src="/footer/whatsapp.png"
                  alt="WhatsApp"
                  width={30}
                  height={30}
                  className="select-none pointer-events-none"
                  {...preventImgInteract}
                />
                <span aria-hidden className="sep" />
                <span className="cta-text">Quero falar com um consultor</span>
                <svg className="cta-arrow" width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <defs>
                    <linearGradient id="gradArrow" x1="0" y1="24" x2="0" y2="0">
                      <stop offset="0%" stopColor="#136134" />
                      <stop offset="51.44%" stopColor="#9AEDBD" />
                      <stop offset="100%" stopColor="#136134" />
                    </linearGradient>
                  </defs>
                  <path d="M9 6l6 6-6 6" stroke="url(#gradArrow)" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </button>

            {/* mobile: Instagram centralizado abaixo do botão */}
            <div className="brand-mobile-ig mobile-only">
              <Link
                href="https://www.instagram.com/naturals.club/?hl=en"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Abrir Instagram Naturals Club"
              >
                <Image
                  src="/footer/insta.png"
                  alt="Instagram"
                  width={28}
                  height={28}
                  className="opacity-90 transition-opacity duration-200 hover:opacity-100 select-none"
                  {...preventImgInteract}
                />
              </Link>
            </div>

            {/* desktop: Naturals | IG | Voltar topo */}
            <div className="brand-row desktop-only">
              <div className="brand-left">
                <Image
                  src="/footer/logo.png"
                  alt="NaturalsClub"
                  width={230}
                  height={56}
                  className="logo-naturals select-none opacity-90"
                  {...preventImgInteract}
                />
              </div>

              <div className="brand-center">
                <Link
                  href="https://www.instagram.com/naturals.club/?hl=en"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Abrir Instagram Naturals Club"
                >
                  <Image
                    src="/footer/insta.png"
                    alt="Instagram"
                    width={28}
                    height={28}
                    className="opacity-90 transition-opacity duration-200 hover:opacity-100 select-none"
                    {...preventImgInteract}
                  />
                </Link>
              </div>

              <div className="brand-right">
                <Link href="#hero" className="top-link" aria-label="Voltar ao topo">
                  <span className="top-label">Voltar ao topo</span>
                  <svg className="top-svg" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M6 15l6-6 6 6" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>

          {/* legal */}
          <div className="legal-bar">
            <div className="legal-left">
              <p>Naturals Club © {new Date().getFullYear()}. Todos os direitos reservados.</p>
              <p><strong>Naturals Produtos Digitais LTDA. CNPJ: 50.619.367/0001-66</strong></p>
            </div>
            <div className="legal-right desktop-only">
              <Link href="#" className="hover:underline">Política de privacidade</Link>
              <Link href="#" className="hover:underline">Termos e condições de serviço</Link>
            </div>
          </div>

          {/* mobile: voltar topo central */}
          <div className="mobile-bottom mobile-only">
            <Link href="#hero" className="top-center" aria-label="Voltar ao topo">
              <svg className="top-center-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M6 15l6-6 6 6" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>Voltar ao topo</span>
            </Link>
          </div>
        </section>
      </div>

      <style jsx>{`
        /* base */
        .footer-section { background: #0b0f0d; }
        .wrap { width: 100%; margin: 0 auto; }
        .card {
          position: relative; border-radius: 28px; overflow: hidden; display: flex; flex-direction: column;
          background:
            radial-gradient(120% 80% at 50% -20%, rgba(39,201,114,0.22), transparent 60%),
            linear-gradient(180deg,#123926 0%,#0c251c 40%,#0a1713 100%);
          outline: 1px solid rgba(255,255,255,0.06);
          box-shadow: 0 28px 80px rgba(0,0,0,0.55), inset 0 0 0 1px rgba(255,255,255,0.03);
          padding-bottom: 0;
        }
        .corner-glow { position:absolute; inset:0; pointer-events:none; }

        .card-body { padding: 52px 36px 0; display:flex; flex-direction:column; align-items:center; }
        .title { font-size: clamp(30px, 3.2vw, 40px); font-weight: 700; margin: 0; }
        .desc { font-size: clamp(15px, 1.25vw, 18px); line-height: 1.5; max-width: 720px; opacity: .95; margin-top: 14px; }

        /* CTA */
        .cta { color: #e8fff4; width: clamp(280px, 92vw, 520px); }
        .cta-inner { display: grid; grid-template-columns: 34px 2px 1fr auto; align-items: center; column-gap: 16px; padding: 15px 28px; }
        .sep { width: 2px; height: 26px; background: ${borderColor}; border-radius: 2px; }
        .cta-text { font-size: clamp(14px, 1.2vw, 17px); }

        /* desktop row */
        .desktop-only { display: grid; }
        .mobile-only { display: none; }

        .brand-row {
          margin-top: 72px;
          width: 100%;
          display: grid;
          grid-template-columns: 1fr auto 1fr;
          align-items: center;
          padding: 0 36px;
          box-sizing: border-box;
        }
        .brand-left  { justify-self: start; }
        .brand-center{ justify-self: center; }
        .brand-right  { justify-self: end; min-width: max-content; }

        .top-link {
          display: inline-flex !important;
          align-items: center;
          gap: 12px;
          color: #e9fff5;
          font-size: 14px;
          line-height: 1;
          white-space: nowrap !important;
        }
        .top-svg { flex: 0 0 auto; display: inline-block; }

        /* mobile */
        @media (max-width: 1279.98px) {
          .desktop-only { display: none; }
          .mobile-only { display: flex; }

          .card-body { padding: 34px 18px 0; }
          .desc { font-size: clamp(14px, 3.8vw, 16px); margin-top: 16px; }

          .cta { width: clamp(300px, 94vw, 520px); }
          .cta-inner { padding: 15px 28px; }

          /* Instagram centralizado abaixo do botão */
          .brand-mobile-ig {
            margin-top: 22px;
            width: 100%;
            display: flex;
            justify-content: center;
          }
        }

        /* legal */
        .legal-bar {
          margin-top: 36px;
          background: linear-gradient(180deg, rgba(0,0,0,0.20) 0%, rgba(0,0,0,0.36) 100%);
          border-top: 1px solid rgba(255,255,255,0.06);
          padding: 18px 36px;
          display: grid; grid-template-columns: 1fr auto; align-items: center; gap: 12px;
        }
        .legal-left { color: rgba(255,255,255,0.92); font-size: 12.5px; line-height: 1.6; }
        .legal-right { display: flex; flex-direction: column; align-items: flex-end; gap: 8px; color: rgba(255,255,255,0.85); font-size: 12.5px; }

        @media (min-width: 1280px) { .card { padding-bottom: 56px; } }

        /* mobile back-to-top */
        .mobile-bottom { display: none; padding: 16px 36px 18px; }
        .top-center { display: inline-flex; flex-direction: column; align-items: center; gap: 6px; color: #e9fff5; font-size: 14px; }
        .top-center-icon { display: block; margin: 0 auto; }
        @media (max-width: 1279.98px) { .mobile-bottom { display: flex; justify-content: center; margin-top: 16px; } }
      `}</style>
    </footer>
  );
}
