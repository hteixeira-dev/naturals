// src/components/faq.tsx
"use client";

import React, { useMemo, useRef, useState, useEffect } from "react";
import { Sora, DM_Sans } from "next/font/google";

const sora = Sora({ subsets: ["latin"], weight: ["300", "700"] });
const dmSans = DM_Sans({ subsets: ["latin"], weight: ["600"] });

type FaqItem = { question: string; answerLines: string[] };

const ITEMS: FaqItem[] = [
  {
    question: "Terei mais algum custo depois de entrar?",
    answerLines: [
      "Os únicos investimentos que você fará é na academia (que você provavelmente já paga) e na sua alimentação.",
      "Sempre sugerimos alimentos de fácil acesso, para que você não enfrente dificuldade de seguir a dieta.",
    ],
  },
  {
    question: "Preciso pagar os aplicativos?",
    answerLines: [
      "Não, o aplicativo é gratuito e configurado por nós.",
      "Você não tem que se preocupar, nosso suporte te dará toda a orientação necessária.",
    ],
  },
  {
    question: "Caso eu não consiga assistir as aulas ao vivo,\nelles ficarão gravadas?",
    answerLines: [
      'Sim! Todos os encontros realizados ficam armazenados em nossa área de membros "Naturals Academy".',
      "Porém, a vantagem de assistir ao vivo é que você pode interagir com nosso time de profissionais e tirar dúvidas com eles.",
    ],
  },
  {
    question: "Quais as formas de pagamento?",
    answerLines: [
      "Aceitamos pix e cartão de crédito, com possibilidade de parcelamento em até 3x no trimestral, 6x no semestral e 12x no anual.",
      "Importante: os pagamentos feitos via cartão de crédito são renovados.",
    ],
  },
  {
    question: "Tem grupo de aluno ou comunidade?",
    answerLines: [
      "Sim! Temos uma comunidade no WhatsApp exclusiva para todos os alunos interagirem.",
      "Além disso, os alunos do Naturals Elite Team (o plano anual) têm direito a um grupo exclusivo no WhatsApp.",
    ],
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="relative bg-[rgb(11,24,15)] text-white py-20 md:py-28">
      <div className="mx-auto w-full max-w-3xl px-6">
        <h2
          className={`${sora.className} font-bold text-center text-transparent bg-clip-text tracking-[0]`}
          style={{
            fontSize: "clamp(28px, 5.2vw, 44px)",
            lineHeight: "1.3",
            backgroundImage:
              "linear-gradient(180deg, #FFFFFF 50.01%, #383838 100.03%)," +
              "linear-gradient(85.25deg, rgba(0,0,0,0) 63.99%, rgba(40,162,99,0.55) 107.91%, rgba(0,0,0,0) 114.9%)," +
              "linear-gradient(82.38deg, rgba(0,0,0,0) -53.7%, rgba(40,162,99,0.5) -14.15%, rgba(0,0,0,0) 25.39%)",
            WebkitBackgroundClip: "text",
          }}
        >
          Perguntas Frequentes
        </h2>

        <div className="mt-8 md:mt-10 flex flex-col gap-4 md:gap-5">
          {ITEMS.map((it, i) => (
            <FaqRow key={i} item={it} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FaqRow({ item }: { item: FaqItem }) {
  const [open, setOpen] = useState(false);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const [maxH, setMaxH] = useState(0);

  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;
    const measure = () => setMaxH(el.scrollHeight);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const qLines = useMemo(() => item.question.split("\n"), [item.question]);

  return (
    <div
      className="rounded-2xl border-[3px] transition-all duration-300"
      style={{
        background:
          "linear-gradient(180deg, rgba(1, 178, 76, 0.4) 0%, rgba(0, 76, 32, 0.01) 100%)",
        borderColor: "#59EDB4",
        boxShadow: "inset 0 0 24px rgba(0,0,0,0.25)",
      }}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="group w-full flex items-center justify-between px-5 md:px-6 py-4 md:py-5 min-h-[92px]"
      >
        <p
          className={`${sora.className} text-left text-[15px] md:text-[17px] leading-snug text-transparent bg-clip-text`}
          style={{ backgroundImage: "linear-gradient(180deg, #FFFFFF 0%, #999999 100%)" }}
        >
          {qLines.map((l, i) => (
            <span key={i} className="block">
              {l}
            </span>
          ))}
        </p>

        <div
          className={`${dmSans.className} shrink-0 grid place-items-center w-11 h-11 md:w-12 md:h-12 rounded-xl border-2 transition-transform duration-300 group-hover:scale-[1.08]`}
          style={{
            transform: open ? "rotate(90deg)" : "rotate(0deg)",
            background:
              "linear-gradient(180deg, rgba(255, 255, 255, 0.21) 0%, rgba(153, 153, 153, 0.07) 100%)",
            borderColor: "#02A748",
            boxShadow: "inset 0 0 18px rgba(0,0,0,0.35)",
          }}
          aria-hidden
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path
              d="M9 6l6 6-6 6"
              stroke="white"
              strokeOpacity="0.9"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </button>

      <div
        style={{
          maxHeight: open ? maxH : 0,
          transition: "max-height 320ms ease",
        }}
        className="overflow-hidden"
      >
        <div ref={contentRef} className="px-5 md:px-6 pt-2 pb-5 md:pb-6">
          <div
            className="rounded-xl border px-4 md:px-5 py-3 md:py-4"
            style={{
              background:
                "linear-gradient(180deg, rgba(255,255,255,0.06) 0%, rgba(153,153,153,0.04) 100%)",
              borderColor: "rgba(2, 167, 72, 0.45)",
              boxShadow: "inset 0 0 14px rgba(0,0,0,0.28)",
            }}
          >
            <p className={`${sora.className}`} style={{ fontSize: 14.5, lineHeight: 1.45, color: "#EDEDED" }}>
              {item.answerLines.map((l, i) => (
                <span key={i} className="block">
                  {l}
                </span>
              ))}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
