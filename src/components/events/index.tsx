// src/components/events.tsx
"use client";

import React from "react";
import { Sora } from "next/font/google";

const sora = Sora({ subsets: ["latin"], weight: ["400", "600", "700"] });

type EventItem = { image: string; title: string; text: string };
type EventsSectionProps = { items?: EventItem[]; className?: string };

export default function EventsSection({
  className,
  items = Array.from({ length: 3 }, (_, i) => ({
    image: `/events/div${i + 1}.jpg`,
    title:
      i % 3 === 0
        ? "1ª Edição da Naturals Run aconteceu em maio de 2024"
        : i % 3 === 1
        ? "Mr. Olympia 2024 aconteceu em setembro de 2024"
        : "Naturals Day with Army aconteceu em julho de 2024",
    text:
      i % 3 === 0
        ? "A comunidade Naturals Club promoveu um encontro que uniu corrida e troca de conhecimento."
        : i % 3 === 1
        ? "A Naturals Club marcou presença no maior evento de fisiculturismo do mundo."
        : "Um encontro exclusivo que reuniu atletas, treinos intensos e muito conhecimento.",
  })),
}: EventsSectionProps) {
  const trio = (items ?? []).slice(0, 3);

  return (
    <section id="events" className={`events relative overflow-hidden text-white w-full ${className ?? ""}`}>
      <div className="bg-layer" aria-hidden role="presentation">
        <picture className="bg-picture">
          <source media="(min-width: 1181px)" srcSet="/events/fundo.jpg" />
          <img src="/events/fundomobile.jpg" alt="" className="bg-img" draggable={false} />
        </picture>
      </div>

      <div className="overlay" aria-hidden />

      <div className="stage">
        <div className="cards">
          {trio.map((ev, i) => (
            <Card key={i} item={ev} />
          ))}
        </div>
      </div>

      <style jsx>{`
        .events {
          --bg-pos: center top;
          --cards: 3;
          --gap: 40px;
          --card-w: min(420px, 100%); /* centraliza sem estourar o padding */
          --card-h: 410px;
          --img-h: 240px;
          --pad: clamp(200px, 26vh, 460px);
          --content-pad: 1.5rem;
          min-height: max(150svh, calc((var(--card-h) * var(--cards)) + (var(--gap) * (var(--cards) - 1)) + (var(--pad) * 2) + 22vh));
          background-color: #0b0f0d;
        }

        .bg-layer { position: absolute; inset: 0; z-index: 0; }
        .bg-picture { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
        .bg-img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: var(--bg-pos); user-select: none; pointer-events: none; }

        .overlay { position: absolute; inset: 0; z-index: 1; background: rgba(0,0,0,0.10); }

        .stage {
          position: relative; z-index: 2;
          min-height: inherit;
          display: grid; place-items: center;
          padding-block: var(--pad);
          padding-inline: var(--content-pad);
          max-width: 1400px; margin-inline: auto;
          width: 100%;
        }

        .cards {
          display: flex; flex-direction: column;
          align-items: center; justify-content: center;
          gap: var(--gap);
          width: min(520px, 100%);
          margin-inline: auto; /* força centro */
        }

        @media (min-width: 820px) and (max-width: 1180px) {
          .events {
            --gap: 42px;
            --card-w: min(460px, 100%);
            --card-h: 430px;
            --img-h: 250px;
            --pad: clamp(220px, 28vh, 520px);
            min-height: max(165svh, calc((var(--card-h) * var(--cards)) + (var(--gap) * (var(--cards) - 1)) + (var(--pad) * 2) + 26vh));
          }
          .cards { width: min(560px, 100%); }
        }

        @media (min-width: 1181px) {
          .events {
            --bg-pos: center center;
            --pad: 104px;
            --gap: 26px;
            --card-w: 240px;
            --card-h: 300px;
            --img-h: 168px;
            min-height: calc(100svh + 6vh);
          }
          .cards { flex-direction: row; align-items: stretch; justify-content: center; width: 100%; }
          .bg-img { object-fit: cover; }
        }

        @media (min-width: 1440px) {
          .events { --card-w: 350px; --card-h: 390px; --img-h: 225px; }
        }

        /* iPhone 5 e menores */
        @media (max-width: 360px) {
          .events { --gap: 28px; --card-w: min(300px, 100%); --card-h: 360px; --img-h: 208px; }
          .cards { width: min(440px, 100%); }
        }
      `}</style>
    </section>
  );
}

function Card({ item }: { item: EventItem }) {
  return (
    <div
      className="relative overflow-hidden rounded-2xl bg-white/90 text-black shadow-xl backdrop-blur-sm"
      style={{ width: "var(--card-w)", height: "var(--card-h)", marginInline: "auto" }}
    >
      <div className="relative w-full" style={{ height: "var(--img-h)" }}>
        <img
          src={item.image}
          alt=""
          className="w-full h-full object-cover object-center select-none pointer-events-none block"
          draggable={false}
        />
      </div>

      <div className="flex flex-col" style={{ height: `calc(var(--card-h) - var(--img-h))` }}>
        <div className="border-t border-black/10" />
        <div className="p-4">
          <h3 className={`${sora.className} line-clamp-2 text-[15px] md:text-[16px] font-extrabold leading-tight text-black`}>
            {item.title}
          </h3>
          <p className="mt-2 line-clamp-3 text-[13.5px] md:text-[14px] leading-snug text-black/75">
            {item.text}
          </p>
        </div>
      </div>

      <div
        className="pointer-events-none absolute -inset-3 -z-10 rounded-3xl blur-2xl"
        style={{ background: "radial-gradient(40% 40% at 50% 20%, rgba(0,0,0,.25), transparent 70%)" }}
      />
    </div>
  );
}
