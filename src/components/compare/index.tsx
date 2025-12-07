// src/components/compare/index.tsx
"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { Sora, DM_Sans } from "next/font/google";

const sora = Sora({ subsets: ["latin"], weight: ["300", "400", "600", "700"] });
const dmSans = DM_Sans({ subsets: ["latin"], weight: ["600"] });

const MAX_W = 1420;
const TITLE_H = 76;

const CONTENT_PUSH_DOWN = 120;
const SECTION_FLOOR_SPACE = 64;

const COLUMN_PAD_Y = 24;
const COLUMN_PAD_X = 36;
const COLUMN_FOOTER_SPACE = 26;
const INNER_MAX_W = 600;
const ROW_GAP = 20;

const CARD_H_DESKTOP = 120;
const CARD_H_MANUAL = 176;
const ICON_W = 84;
const ICON_SIZE = 46;
const ICON_STROKE = 3.6;
const PADX = 18;
const GAP = 18;
const LINE_W = 1.5;
const PADY = 14;

const VERT_BG =
  "linear-gradient(268.23deg, rgba(0,0,0,0.45) -5.62%, rgba(1,98,50,0.28) 50.86%, rgba(0,0,0,0.53) 98.34%)";
const VERT_BORDER_COLOR = "rgba(151,151,151,0.18)";
const VERT_BORDER_WIDTH = 0.85;

const CARD_BG =
  "linear-gradient(93.98deg, #000701 -0.35%, rgba(0,66,10,0.30) 55.43%, #000000 98.11%)";
const CARD_BORDER_COLOR = "#016232";
const CARD_BORDER_WIDTH = 0.89;

const LINE_GRAD_GOOD_V = "linear-gradient(180deg, #0B1813 0%, #28E9A1 100%)";
const LINE_GRAD_GOOD_H = "linear-gradient(90deg, #0B1813 0%, #28E9A1 100%)";
const LINE_COLOR_BAD = "#FFFFFF";

const IMG_MAX_VW = 430;

/* H1 shrink */
function useShrinkToFitOnceOverflow(hostRef: React.RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const inner = host.querySelector<HTMLElement>("[data-fit-inner]");
    if (!inner) return;

    const fit = () => {
      host.style.fontSize = "";
      const cs = getComputedStyle(host);
      const padL = parseFloat(cs.paddingLeft || "0") || 0;
      const padR = parseFloat(cs.paddingRight || "0") || 0;
      const avail = Math.max(0, Math.min(host.clientWidth, window.innerWidth) - padL - padR);
      if (avail === 0) return;
      const need = inner.getBoundingClientRect().width;
      if (need <= avail) return;

      const currentFS = parseFloat(cs.fontSize || "0") || 0;
      if (!currentFS) return;

      let next = Math.max(10, currentFS * (avail / need));
      host.style.fontSize = `${next}px`;

      const need2 = inner.getBoundingClientRect().width;
      if (need2 > avail) {
        next = Math.max(10, next * (avail / need2) - 0.5);
        host.style.fontSize = `${next}px`;
      }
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

/* tipos */
type Item = { lines: string[]; first?: boolean };
type Column = { titleLines: string[]; kind: "bad" | "good"; items: Item[] };

const LEFT_DEFAULT: Column = {
  titleLines: ["Outras consultorias", "online"],
  kind: "bad",
  items: [
    { first: true, lines: ["Você fica perdido sem", "acompanhamento."] },
    {
      lines: [
        "Dieta genérica e igual para todos.",
        "Os alunos, que não muda, difícil de",
        "fazer, cara e que tem coisas que",
        "você não gosta de comer.",
      ],
    },
    {
      lines: [
        "Treino complexo, com técnicas",
        "avançadas e que não dá resultado",
        "nenhum.",
      ],
    },
    { lines: ["Exercícios enviados por e-mail", "ou disponibilizado em planilha."] },
    { lines: ["Zero possibilidade de tirar dúvidas."] },
    { lines: ["Suporte lento ou inexistente."] },
  ],
};

const RIGHT_DEFAULT: Column = {
  titleLines: ["A Naturals Club"],
  kind: "good",
  items: [
    {
      first: true,
      lines: [
        "A equipe te chama!",
        "Acompanhamento ativo no",
        "WhatsApp com a equipe de",
        "Personais e nutricionistas.",
      ],
    },
    {
      lines: [
        "Dieta feita sob medida, com o que",
        "você gosta de comer e fácil de",
        "aderir.",
      ],
    },
    {
      lines: [
        "Treino feito para naturais, com",
        "exercícios simples, efetivos e que",
        "dão resultados.",
      ],
    },
    {
      lines: [
        "Aplicativo com visualização em",
        "vídeo de cada exercício e como",
        "executar corretamente.",
      ],
    },
    {
      lines: [
        "Suporte disponível via WhatsApp",
        "para tirar dúvidas e solicitar",
        "alterações quando quiser.",
      ],
    },
    {
      lines: [
        "Comunidade de alunos, para",
        "interagir e fazer novas conexões.",
      ],
    },
  ],
};

type CompareSectionProps = { onOpenModal?: () => void };

export default function CompareSection({ onOpenModal }: CompareSectionProps) {
  const left = LEFT_DEFAULT;
  const right = RIGHT_DEFAULT;

  const [vw, setVw] = useState<number>(1024);
  useEffect(() => {
    const onRes = () => setVw(window.innerWidth);
    onRes();
    window.addEventListener("resize", onRes);
    return () => window.removeEventListener("resize", onRes);
  }, []);

  const isImagesMode = vw <= IMG_MAX_VW;
  const isDesktop = vw >= 1024;
  const isManual = !isImagesMode && !isDesktop;

  const mobileH1Ref = useRef<HTMLHeadingElement | null>(null);
  useShrinkToFitOnceOverflow(mobileH1Ref);

  return (
    <section
      id="compare"
      lang="pt-BR"
      className="compare relative isolate overflow-hidden bg-[#0a0f0d] text-white"
      style={{
        paddingTop: "var(--pad-top)",
        paddingBottom: "var(--pad-bottom)",
        ["--h1-size" as any]: "52.4px",
        ["--h1-lh" as any]: "1",
        ["--h1-maxw" as any]: "28ch",
      }}
    >
      <div className="absolute inset-0 -z-20">
        <Image src="/compare/fundo.jpg" alt="" fill sizes="100vw" className="object-cover" priority />
      </div>
      <div className="absolute inset-0 -z-10 bg-black/40" aria-hidden />

      {/* h1 desktop */}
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
          <span className="block">Quer ter grandes resultados?</span>
          <span className="block">Então esteja com os melhores!</span>
        </h1>
      </div>

      {/* h1 mobile */}
      <div className="relative only-mobile">
        <div className="h1-bleed">
          <div className="h1-center">
            <h1
              ref={mobileH1Ref}
              className={`${sora.className} font-bold text-center text-transparent bg-clip-text h1-mobile`}
              style={{
                lineHeight: 1.08,
                letterSpacing: "-0.0125em",
                width: "100%",
                marginInline: "auto",
                backgroundImage:
                  "linear-gradient(180deg,#FFFFFF 50.01%,#383838 100.03%)," +
                  "linear-gradient(85.25deg,rgba(0,0,0,0) 63.99%,rgba(40,162,99,0.55) 107.91%)," +
                  "linear-gradient(82.38deg,rgba(0,0,0,0) -53.7%,rgba(40,162,99,0.5) -14.15%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                WebkitTextFillColor: "transparent",
                textAlign: "center",
                overflow: "visible",
              }}
            >
              <span data-fit-inner className="inline-block w-auto" style={{ textAlign: "center" }}>
                <span className="block h1-line" style={{ whiteSpace: "nowrap" }}>
                  Quer ter grandes resultados?
                </span>
                <span className="block h1-line" style={{ whiteSpace: "nowrap" }}>
                  Então esteja com os melhores!
                </span>
              </span>
            </h1>
          </div>
        </div>
      </div>

      {/* conteúdo */}
      <div className="mx-auto px-6" style={{ maxWidth: MAX_W, marginTop: "var(--content-push)" }}>
        {isImagesMode ? (
          <MobileCardsImages left={left} right={right} />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch">
            {isDesktop ? (
              <>
                <DesktopColumnPanel>
                  <ColumnWithTitle data={left} className="col-left" withBox />
                </DesktopColumnPanel>

                <MobileDivider />

                <DesktopColumnPanel>
                  <ColumnWithTitle data={right} className="col-right" withBox />
                </DesktopColumnPanel>
              </>
            ) : (
              <>
                {/* manual esquerda */}
                <ColumnWithTitle data={left} className="col-left" />
                <ManualColumn data={left} />
                <MobileDivider />
                {/* manual direita */}
                <ColumnWithTitle data={right} className="col-right" />
                <ManualColumn data={right} />
              </>
            )}
          </div>
        )}

        <div className="mt-10 flex justify-center lg:hidden">
          <button
            onClick={onOpenModal}
            className={`${dmSans.className} group relative inline-flex items-center justify-center rounded-full font-semibold leading-[1.2]
                        px-9 md:px-10 py-2.5 md:py-3 transition-all duration-300 ease-out
                        hover:px-10 md:hover:px-11 hover:py-3 md:hover:py-3.5 hover:scale-[1.045]`}
            style={{
              fontSize: "clamp(15px,3.4vw,18px)",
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
      </div>

      <div style={{ height: "var(--floor-space)" }} />

      {/* css local */}
      <style jsx>{`
        .compare {
          --pad-top: clamp(3rem, 6vw, 4rem);
          --pad-bottom: clamp(3.25rem, 7vw, 4.75rem);
          --content-push: ${CONTENT_PUSH_DOWN}px;
          --floor-space: ${SECTION_FLOOR_SPACE}px;
        }
        @media (max-width: 1180px) {
          .compare {
            --pad-top: clamp(3rem, 12vw, 4.5rem);
            --pad-bottom: clamp(3rem, 10vw, 4.5rem);
            --content-push: 96px;
            --floor-space: 72px;
          }
        }
        @media (max-width: 480px) {
          .compare { --content-push: 88px; --floor-space: 68px; }
        }
        @media (max-width: 414px) {
          .compare { --content-push: 80px; --floor-space: 62px; }
        }
        @media (max-width: 360px) {
          .compare {
            --pad-top: clamp(3.25rem, 14vw, 4.75rem);
            --pad-bottom: clamp(2.75rem, 12vw, 4.25rem);
            --content-push: 72px;
            --floor-space: 56px;
          }
        }

        .col-panel { display: none; }
        @media (min-width: 1024px) {
          .col-panel {
            display: block;
            position: relative;
            border-radius: 22px;
            padding: 22px;
            background:
              linear-gradient(
                263.78deg,
                rgba(0, 0, 0, 0.58) 11.77%,
                rgba(1, 98, 50, 0.26) 31.96%,
                rgba(15, 28, 23, 0.24) 98.52%,
                rgba(82, 142, 121, 0.54) 115.11%
              ) padding-box,
              linear-gradient(
                247.62deg,
                rgba(151, 151, 151, 0.15) 10.96%,
                #FDFDFD 36.71%,
                rgba(151, 151, 151, 0.15) 76.35%
              ) border-box;
            border: 1px solid transparent;
            box-shadow: 0 16px 44px -18px rgba(0,0,0,0.55);
          }
          .col-panel-inner {
            position: relative;
            border-radius: 18px;
            background: rgba(3, 24, 16, 0.45);
            backdrop-filter: blur(6px);
            padding: 18px 16px 20px;
          }

          .column-box {
            background: ${VERT_BG};
            border-style: solid;
            border-width: ${VERT_BORDER_WIDTH}px;
            border-color: ${VERT_BORDER_COLOR};
            padding-top: ${COLUMN_PAD_Y}px;
            padding-bottom: ${COLUMN_PAD_Y + COLUMN_FOOTER_SPACE}px;
            padding-left: ${COLUMN_PAD_X}px;
            padding-right: ${COLUMN_PAD_X}px;
            border-radius: 18px;
            backdrop-filter: blur(10px);
          }
          .column-box-inner { margin: 0 auto; max-width: ${INNER_MAX_W}px; }
        }

        #compare, #compare * { max-width: 100%; box-sizing: border-box; }

        .h1-bleed { position: relative; left: 50%; transform: translateX(-50%); width: 100vw; }
        .h1-center {
          margin: 0 auto; width: 100%; max-width: 100vw;
          padding-left: max(env(safe-area-inset-left, 0px), 12px);
          padding-right: max(env(safe-area-inset-right, 0px), 12px);
          display: flex; justify-content: center; align-items: center; text-align: center;
        }
      `}</style>

      {/* css global */}
      <style jsx global>{`
        @media (min-width: 1181px) { .only-desktop{display:block} .only-mobile{display:none} }
        @media (max-width: 1180px) { .only-desktop{display:none} .only-mobile{display:block} }

        .h1-balance { text-wrap: balance; }
        .h1-mobile { width: 100% !important; max-width: none !important; }
        .h1-mobile .h1-line { white-space: nowrap; }

        @media (min-width: 391px) and (max-width: 414px) {
          .h1-mobile { font-size: clamp(22px, 5.7vw, 36px) !important; letter-spacing: -0.0125em; padding-inline: 10px !important; }
          .h1-center { padding-left: 14px; padding-right: 14px; }
        }
        @media (min-width: 361px) and (max-width: 390px) {
          .h1-mobile { font-size: clamp(20px, 5.5vw, 33px) !important; letter-spacing: -0.013em; padding-inline: 10px !important; }
          .h1-center { padding-left: 14px; padding-right: 14px; }
        }
        @media (min-width: 321px) and (max-width: 360px) {
          .h1-mobile { font-size: clamp(19px, 5.4vw, 31px); letter-spacing: -0.013em; }
        }
        @media (max-width: 320px) {
          .h1-mobile { font-size: clamp(18px, 5.2vw, 28px); letter-spacing: -0.0135em; }
        }
        @media (min-width: 481px) and (max-width: 819.98px) {
          .h1-mobile { font-size: clamp(30px, 5.6vw, 72px); letter-spacing: -0.01em; }
        }
        @media (min-width: 820px) and (max-width: 1180px) {
          .h1-mobile { font-size: clamp(34px, 4.4vw, 92px); letter-spacing: -0.01em; }
        }
      `}</style>
    </section>
  );
}

/* painel desktop */
function DesktopColumnPanel({ children }: { children: React.ReactNode }) {
  return (
    <div className="col-panel">
      <div className="col-panel-inner">{children}</div>
    </div>
  );
}

/* título alinhado (manual/intermediário) */
function TitleBlock({ data }: { data: Column }) {
  const green = "#02B14C";
  const isGood = data.kind === "good";
  return (
    <div style={{ height: TITLE_H, display: "flex", alignItems: "center" }}>
      <div
        style={{
          width: "min(680px, 92vw)",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "14px 1fr",
          columnGap: 10,
          alignItems: "start",
        }}
      >
        <span
          aria-hidden
          style={{
            width: 10,
            height: 10,
            marginTop: 4, /* ↓ antes: 2 */
            borderRadius: 9999,
            background: isGood ? green : "#FFFFFF",
            boxShadow: isGood ? "0 0 8px rgba(2,177,76,0.6)" : "none",
          }}
        />
        <h2
          className={`${sora.className} font-bold`}
          style={{
            textAlign: "left",
            fontSize: "clamp(18px,4.6vw,24px)",
            lineHeight: 1.08,
            color: isGood ? green : "transparent",
            backgroundImage: isGood
              ? undefined
              : "linear-gradient(180deg,#FFFFFF 50.01%,#6d6d6d 100.03%)",
            WebkitBackgroundClip: isGood ? undefined : "text",
            backgroundClip: isGood ? undefined : "text",
          }}
        >
          {data.titleLines.map((t, i) => (
            <span key={i} className="block">
              {t}
            </span>
          ))}
        </h2>
      </div>
    </div>
  );
}

/* título (desktop central) ou (manual à esquerda) */
function ColumnWithTitle({
  data,
  className = "",
  withBox = false,
}: {
  data: Column;
  className?: string;
  withBox?: boolean;
}) {
  if (!withBox) {
    return (
      <div className={`flex h-full flex-col ${className}`}>
        <TitleBlock data={data} />
      </div>
    );
  }

  return (
    <div className={`flex h-full flex-col ${className}`}>
      <div className="grid place-items-center" style={{ height: TITLE_H }}>
        <h2
          className={`${sora.className} title-text text-center font-bold text-transparent bg-clip-text`}
          style={{
            fontSize: "clamp(18px,2.3vw,26px)",
            lineHeight: "1.08",
            backgroundImage:
              "linear-gradient(180deg,#FFFFFF 50.01%,#6d6d6d 100.03%)",
            WebkitBackgroundClip: "text",
          }}
        >
          {data.titleLines.map((t, i) => (
            <span key={i} className="block">
              {t}
            </span>
          ))}
        </h2>
      </div>

      {withBox && <ColumnBox data={data} className="flex-1" isManual={false} />}
    </div>
  );
}

/* box */
function ColumnBox({
  data,
  className = "",
  isManual = false,
}: {
  data: Column;
  className?: string;
  isManual?: boolean;
}) {
  return (
    <div className={`column-box ${className}`}>
      <div className="column-box-inner w-full">
        <ul className="flex flex-col" style={{ gap: ROW_GAP }}>
          {data.items.map((it, i) => (
            <li key={i}>
              <Row
                kind={data.kind}
                lines={it.lines}
                isFirst={!!it.first}
                index={i}
                isManual={isManual}
              />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* manual (431–1023) */
function ManualColumn({ data }: { data: Column }) {
  return <ColumnBox data={data} className="mt-2" isManual />;
}

/* divider */
function MobileDivider() {
  return (
    <div className="lg:hidden my-8 w-full flex justify-center">
      <div
        aria-hidden
        style={{
          width: "min(680px, 92vw)",
          height: 2,
          background: LINE_GRAD_GOOD_H,
          borderRadius: 2,
          opacity: 0.95,
        }}
      />
    </div>
  );
}

/* mobile imagens (≤430px) */
function MobileCardsImages({ left, right }: { left: Column; right: Column }) {
  const BAD_OVERLAP = 35;
  const GOOD_SPACING = 12;

  const stackStyle: React.CSSProperties = {
    width: "100%",
    maxWidth: "680px",
    margin: "0 auto",
  };

  const baseImgStyle: React.CSSProperties = {
    display: "block",
    width: "100%",
    maxWidth: "100%",
    height: "auto",
    margin: "0 auto",
    userSelect: "none",
    pointerEvents: "none",
    imageRendering: "auto",
  };

  /* título mobile */
  const Title = ({ lines, variant }: { lines: string[]; variant: "bad" | "good" }) => {
    const green = "#02B14C";
    const isGood = variant === "good";
    return (
      <div style={{ height: TITLE_H, display: "flex", alignItems: "center" }}>
        <div
          style={{
            width: "min(680px, 92vw)",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "14px 1fr",
            columnGap: 10,
            alignItems: "start",
          }}
        >
          <span
            aria-hidden
            style={{
              width: 10,
              height: 10,
              marginTop: 4, /* ↓ antes: 2 */
              borderRadius: 9999,
              background: isGood ? green : "#FFFFFF",
              boxShadow: isGood ? "0 0 8px rgba(2,177,76,0.6)" : "none",
            }}
          />
          <h2
            className={`${sora.className} font-bold`}
            style={{
              textAlign: "left",
              fontSize: "clamp(18px,4.6vw,24px)",
              lineHeight: 1.08,
              color: isGood ? green : "transparent",
              backgroundImage: isGood
                ? undefined
                : "linear-gradient(180deg,#FFFFFF 50.01%,#6d6d6d 100.03%)",
              WebkitBackgroundClip: isGood ? undefined : "text",
              backgroundClip: isGood ? undefined : "text",
            }}
          >
            {lines.map((t, i) => (
              <span key={i} className="block">
                {t}
              </span>
            ))}
          </h2>
        </div>
      </div>
    );
  };

  return (
    <div className="w-full" onDragStart={(e) => e.preventDefault()}>
      {/* título X */}
      <Title lines={left.titleLines} variant="bad" />
      <div style={stackStyle}>
        {[1, 2, 3, 4, 5, 6].map((n, idx) => (
          <img
            key={n}
            src={`/compare/card${n}.png`}
            alt=""
            loading="lazy"
            draggable={false}
            style={{ ...baseImgStyle, marginTop: idx === 0 ? 0 : -BAD_OVERLAP }}
          />
        ))}
      </div>

      <MobileDivider />

      {/* título ✓ */}
      <Title lines={right.titleLines} variant="good" />
      <div style={stackStyle}>
        {[7, 8, 9, 10, 11, 12].map((n, idx) => (
          <img
            key={n}
            src={`/compare/card${n}.png`}
            alt=""
            loading="lazy"
            draggable={false}
            style={{ ...baseImgStyle, marginTop: idx === 0 ? 0 : GOOD_SPACING }}
          />
        ))}
      </div>
    </div>
  );
}

/* row */
function Row({
  lines,
  kind,
  isFirst,
  index,
  isManual = false,
}: {
  lines: string[];
  kind: "bad" | "good";
  isFirst: boolean;
  index: number;
  isManual?: boolean;
}) {
  const isGood = kind === "good";

  const padX = PADX;
  const gap = GAP;
  const iconW = ICON_W;
  const lineW = LINE_W;
  const padY = isManual ? PADY - 2 : PADY;

  const lineLeft = padX + iconW + gap;
  const textPadLeft = gap + lineW + gap;

  const isLongBad = !isGood && (index === 1 || index === 2 || index === 3);
  const manualFont = isLongBad
    ? "clamp(12.2px, 1.6vw, 14.2px)"
    : "clamp(13.2px, 1.8vw, 15.2px)";
  const manualLH = isLongBad ? 1.24 : 1.27;

  const desktopFont = 15.6;
  const desktopLH = 1.32;

  const cardH: number | string = isManual ? CARD_H_MANUAL : CARD_H_DESKTOP;

  return (
    <div
      className="relative rounded-[18px] max-w-full"
      style={{
        height: cardH,
        background: CARD_BG,
        borderStyle: "solid",
        borderWidth: CARD_BORDER_WIDTH,
        borderColor: CARD_BORDER_COLOR,
        boxShadow: "0 10px 40px -14px rgba(0,0,0,0.5)",
        paddingTop: padY,
        paddingBottom: padY,
        paddingLeft: padX,
        paddingRight: padX,
        display: "grid",
        gridTemplateColumns: `${iconW}px 1fr`,
        alignItems: "center",
        columnGap: `${GAP}px`,
        overflow: "hidden",
      }}
    >
      <div className="flex items-center justify-center">
        {isGood ? <CheckIcon size={ICON_SIZE} stroke={ICON_STROKE} /> : <XIcon size={ICON_SIZE} stroke={ICON_STROKE} red />}
      </div>

      <div
        aria-hidden
        className="absolute"
        style={{
          top: 0,
          bottom: 0,
          left: lineLeft,
          width: LINE_W,
          background: isGood ? LINE_GRAD_GOOD_V : LINE_COLOR_BAD,
          borderRadius: 1,
          opacity: isGood ? 1 : 0.9,
        }}
      />

      <div
        className={`${sora.className} item-text min-w-0`}
        style={{
          color: "#EDEDED",
          paddingLeft: textPadLeft,
          fontSize: isManual ? (undefined as any) : desktopFont,
          lineHeight: isManual ? manualLH : desktopLH,
          maxWidth: "100%",
          overflowWrap: "anywhere",
          wordBreak: "normal",
        }}
      >
        <div style={{ fontSize: isManual ? manualFont : desktopFont }}>
          {lines.map((l, i) => (
            <span key={i} className="block">
              {l}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ícones */
function XIcon({ red, size = 46, stroke = 3.6 }: { red?: boolean; size?: number; stroke?: number }) {
  const gradId = red ? "gradXRed" : "gradXWhite";
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden style={{ filter: "0px 0px 5.36px rgba(0,0,0,1)" }}>
      <defs>
        <linearGradient id="gradXRed" x1="0" y1="0" x2="0" y2="24">
          <stop offset="0%" stopColor="#FF0000" />
          <stop offset="100%" stopColor="#610000" />
        </linearGradient>
        <linearGradient id="gradXWhite" x1="0" y1="0" x2="0" y2="24">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#E9E9E9" />
        </linearGradient>
      </defs>
      <path d="M7 7l10 10M17 7L7 17" stroke={`url(#${gradId})`} strokeWidth={stroke} strokeLinecap="round" />
    </svg>
  );
}

function CheckIcon({ size = 46, stroke = 3.6 }: { size?: number; stroke?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
      style={{ filter: "0px 0px 10.46px rgba(0,0,0,1), 0px 0px 34.52px #1ACC64, 0px 0px 3.4px #1AD668" }}
    >
      <defs>
        <linearGradient id="gradCheck" x1="24" y1="0" x2="0" y2="0">
          <stop offset="0%" stopColor="#1EF97A" />
          <stop offset="100%" stopColor="#014E21" />
        </linearGradient>
      </defs>
      <path d="M20 6L9 17l-5-5" stroke="url(#gradCheck)" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
