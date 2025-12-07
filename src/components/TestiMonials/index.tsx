// src/components/testimonials.tsx
'use client'

import React, { useMemo, useRef, useState, useEffect, useCallback } from 'react'
import Image from 'next/image'
import { Sora } from 'next/font/google'

const sora = Sora({ subsets: ['latin'], weight: ['300', '600', '700', '800'] })

export type TestimonialVideo = {
  url: string
  poster?: string
  alt?: string
}

type Props = {
  videos: [TestimonialVideo, TestimonialVideo, TestimonialVideo]
  className?: string
  backgroundImage?: string
}

/* util: extrai ID do YouTube */
function getYouTubeId(input: string): string | null {
  try {
    const u = new URL(input)
    if (u.hostname.includes('youtu.be')) return u.pathname.replace('/', '') || null
    if (u.hostname.includes('youtube.com')) {
      const id = u.searchParams.get('v')
      if (id) return id
      const parts = u.pathname.split('/')
      const idx = parts.findIndex(p => p === 'embed')
      if (idx >= 0 && parts[idx + 1]) return parts[idx + 1]
    }
  } catch {}
  return null
}

/* hook simples de breakpoint */
function useViewport() {
  const [w, setW] = useState(0)
  useEffect(() => {
    const onR = () => setW(window.innerWidth)
    onR()
    window.addEventListener('resize', onR)
    return () => window.removeEventListener('resize', onR)
  }, [])
  const isDesktop = w >= 1024
  const isIpadAir = w >= 820 && w <= 1180
  return { width: w, isDesktop, isIpadAir }
}

/* gesto discreto (Pointer Events) – decide swipe vs tap */
function useDiscretePointer({
  onSwipeLeft,
  onSwipeRight,
  onTap,
  enabled = true,
  threshold = 50,
}: {
  onSwipeLeft: () => void
  onSwipeRight: () => void
  onTap: () => void
  enabled?: boolean
  threshold?: number
}) {
  const startX = useRef<number | null>(null)
  const startY = useRef<number | null>(null)
  const moved = useRef(false)

  const onPointerDown = useCallback((e: React.PointerEvent) => {
    if (!enabled) return
    ;(e.target as Element).setPointerCapture?.(e.pointerId)
    startX.current = e.clientX
    startY.current = e.clientY
    moved.current = false
  }, [enabled])

  const onPointerMove = useCallback((e: React.PointerEvent) => {
    if (!enabled || startX.current == null || startY.current == null) return
    const dx = e.clientX - startX.current
    const dy = e.clientY - startY.current
    if (Math.abs(dy) > Math.abs(dx)) return
    moved.current = true
  }, [enabled])

  const onPointerUp = useCallback((e: React.PointerEvent) => {
    if (!enabled || startX.current == null || startY.current == null) return
    const dx = e.clientX - startX.current
    const dy = e.clientY - startY.current
    startX.current = null
    startY.current = null

    if (Math.abs(dx) >= threshold && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) onSwipeLeft()
      else onSwipeRight()
      return
    }

    if (!moved.current || (Math.abs(dx) < 8 && Math.abs(dy) < 8)) onTap()
  }, [enabled, threshold, onSwipeLeft, onSwipeRight, onTap])

  return { onPointerDown, onPointerMove, onPointerUp }
}

export default function TestimonialsSection({
  videos,
  className,
  backgroundImage = '/testimonials/fundo.jpg',
}: Props) {
  const [active, setActive] = useState<0 | 1 | 2>(1) // começa no do meio
  const { isDesktop, isIpadAir } = useViewport()
  const order = useMemo(() => [0, 1, 2] as const, [])

  const singleMode = !isDesktop // mobile + tablets (inclui iPad Air)

  const next = useCallback(() => setActive(a => (a === 2 ? 2 : ((a + 1) as 0 | 1 | 2))), [])
  const prev = useCallback(() => setActive(a => (a === 0 ? 0 : ((a - 1) as 0 | 1 | 2))), [])

  return (
    <section
      id="testimonials"
      tabIndex={-1}
      className={`relative isolate overflow-hidden bg-[#0a0f0d] text-white py-20 md:py-28 ${className ?? ''}`}
      aria-label="Depoimentos"
    >
      <div className="absolute inset-0 -z-20">
        <Image src={backgroundImage} alt="" fill sizes="100vw" className="object-cover" />
      </div>
      <div className="absolute inset-0 -z-10 bg-black/35" aria-hidden />

      <div className="mx-auto max-w-[1200px] px-6">
        <h1
          className={`${sora.className} text-center font-extrabold text-transparent bg-clip-text mx-auto`}
          style={{
            fontSize: 'clamp(26px, 4vw, 44px)',
            lineHeight: 1.05,
            backgroundImage:
              'linear-gradient(180deg, #FFFFFF 45%, #A0A0A0 100%),' +
              'linear-gradient(82deg, rgba(0,0,0,0) 0%, rgba(40,162,99,.55) 80%)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          <span className="block">Conheça alguns</span>
          <span className="block">depoimentos dos nossos alunos</span>
        </h1>

        <p className={`${sora.className} mx-auto mt-3 max-w-[780px] text-center text-[15px] md:text-base text-white/80`}>
          que fazem parte da comunidade Naturals Club
        </p>

        <div className="mt-[84px] md:mt-[96px]">
          {/* MOBILE/TABLET: um card central com gesto em toda a área */}
          {singleMode ? (
            <div
              className="mx-auto flex max-w-[1200px] items-center justify-center"
              style={{ WebkitTapHighlightColor: 'transparent' }}
            >
              <VideoCard
                item={videos[active]}
                active
                onSelect={() => {}}
                mode="single"
                isIpadAir={isIpadAir}
                onSwipeLeft={next}
                onSwipeRight={prev}
              />
            </div>
          ) : (
            // DESKTOP: grid original
            <div className="mx-auto flex max-w-[1200px] items-center justify-center gap-6 md:gap-10">
              {order.map((i) => (
                <VideoCard
                  key={i}
                  item={videos[i]}
                  active={active === i}
                  onSelect={() => setActive(i as 0 | 1 | 2)}
                  mode="grid"
                />
              ))}
            </div>
          )}

          {/* Dots */}
          <div className="mt-[100px] md:mt-[116px] flex items-center justify-center gap-4">
            {[0, 1, 2].map((i) => (
              <button
                key={i}
                aria-label={`Ir para depoimento ${i + 1}`}
                onClick={() => setActive(i as 0 | 1 | 2)}
                className="rounded-full transition-transform focus:outline-none"
                style={{
                  width: active === i ? 18 : 8,
                  height: active === i ? 18 : 8,
                  background:
                    active === i
                      ? 'linear-gradient(204.84deg, #1AD668 7.62%, #123624 90.62%)'
                      : '#B4B4B4',
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ====== CARD ====== */
function VideoCard({
  item,
  active,
  onSelect,
  mode,
  isIpadAir = false,
  onSwipeLeft,
  onSwipeRight,
}: {
  item: TestimonialVideo
  active: boolean
  onSelect: () => void
  mode: 'single' | 'grid'
  isIpadAir?: boolean
  onSwipeLeft?: () => void
  onSwipeRight?: () => void
}) {
  const RIM = 12 // borda externa
  const [mounted, setMounted] = useState(false) // iframe montado?
  const [isPlaying, setIsPlaying] = useState(false) // estado lógico p/ toggle play/pause
  const iframeRef = useRef<HTMLIFrameElement | null>(null)

  const ytId = useMemo(() => getYouTubeId(item.url) ?? '', [item.url])
  const posterSrc = useMemo(
    () => item.poster || (ytId ? `https://img.youtube.com/vi/${ytId}/hqdefault.jpg` : ''),
    [item.poster, ytId]
  )
  const embedUrl = useMemo(() => {
    if (!ytId) return ''
    // enablejsapi=1 para poder pausar/reproduzir via postMessage
    return `https://www.youtube.com/embed/${ytId}?autoplay=1&rel=0&modestbranding=1&playsinline=1&enablejsapi=1`
  }, [ytId])

  /* desmonta iframe quando sai do ativo no grid */
  useEffect(() => {
    if (mode === 'grid' && !active && mounted) {
      setMounted(false)
      setIsPlaying(false)
    }
  }, [active, mounted, mode])

  /* util: controlar player via postMessage */
  const ytCmd = useCallback((func: 'playVideo' | 'pauseVideo') => {
    const win = iframeRef.current?.contentWindow
    if (!win) return
    win.postMessage(JSON.stringify({ event: 'command', func, args: [] }), '*')
  }, [])

  // TAP no overlay de gesto → play/pause ou montar e dar play
  const onTap = useCallback(() => {
    if (mode === 'grid') { onSelect(); return }
    if (!mounted) {
      setMounted(true)
      setIsPlaying(true)
      return
    }
    if (isPlaying) {
      ytCmd('pauseVideo')
      setIsPlaying(false)
    } else {
      ytCmd('playVideo')
      setIsPlaying(true)
    }
  }, [mode, onSelect, mounted, isPlaying, ytCmd])

  // SWIPE/TAP combinados — sempre ativos no mobile/tablet, cobrindo toda a área
  const gestureHandlers = useDiscretePointer({
    onSwipeLeft: () => { if (mode === 'single') onSwipeLeft?.() },
    onSwipeRight: () => { if (mode === 'single') onSwipeRight?.() },
    onTap,
    enabled: mode === 'single',
    threshold: 48,
  })

  const handlePlayClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (mode === 'grid') onSelect()
    if (!mounted) {
      setMounted(true)
      setIsPlaying(true)
    }
  }

  const width =
    mode === 'single'
      ? isIpadAir
        ? 'min(720px, 84vw)'   // largura menor (mantida)
        : 'min(600px, 84vw)'
      : active
      ? 'min(640px, 86vw)'
      : 'min(320px, 40vw)'

  return (
    <div
      className={`relative overflow-hidden transition-all duration-300 ${
        active || mode === 'single' ? '' : 'opacity-90'
      }`}
      style={{
        width,
        aspectRatio: '16/9',
        transform: active || mode === 'single' ? 'scale(1)' : 'scale(.92)',
        userSelect: 'none',
        borderRadius: '21.64px',
        background: 'linear-gradient(251.72deg, #FFFFFF -15.82%, #999999 129.34%)',
        boxShadow: '0px 8.95px 53.7px 0px #000000',
      }}
      aria-label={item.alt || 'Depoimento em vídeo'}
    >
      {/* OVERLAY DE GESTO — cobre TUDO no mobile (frame + borda), pausado OU tocando */}
      {mode === 'single' && (
        <button
          type="button"
          {...gestureHandlers}
          className="absolute inset-0 z-20 focus:outline-none"
          style={{
            borderRadius: '21.64px',
            touchAction: 'pan-y' as any, // permite swipe horizontal e scroll vertical
            WebkitTapHighlightColor: 'transparent',
            background: 'transparent',
          }}
          aria-label={item.alt || 'Gestos: tocar ou arrastar'}
        />
      )}

      {/* Conteúdo do player dentro do “rim” */}
      <div className="absolute" style={{ inset: RIM, borderRadius: '21.64px', overflow: 'hidden' }}>
        {!mounted && (
          <>
            {posterSrc && (
              <Image
                src={posterSrc}
                alt={item.alt || 'Poster do vídeo'}
                fill
                sizes={mode === 'single' ? '(max-width: 1180px) 84vw, 720px' : '(max-width: 768px) 86vw, 640px'}
                className="object-cover"
                priority={mode === 'single'}
              />
            )}
            <div className="absolute inset-0" style={{ background: 'rgba(0,0,0,0.20)' }} />
          </>
        )}

        {mounted && embedUrl && (
          <iframe
            ref={iframeRef}
            key={embedUrl}
            src={embedUrl}
            title={item.alt || 'YouTube video player'}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen; web-share"
            allowFullScreen
            className="w-full h-full"
            loading="lazy"
          />
        )}
      </div>

      {/* Play (quando poster visível) */}
      {!mounted && (
        <div className="absolute inset-0 pointer-events-none">
          <PlayButton onPlay={handlePlayClick} />
        </div>
      )}
    </div>
  )
}

function PlayButton({ onPlay }: { onPlay: (e: React.MouseEvent) => void }) {
  return (
    <div
      onClick={onPlay}
      role="button"
      tabIndex={0}
      aria-label="Assistir depoimento"
      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 grid place-items-center outline-none transition-transform duration-300 ease-out hover:scale-105 cursor-pointer pointer-events-auto"
      style={{ WebkitTapHighlightColor: 'transparent' }}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onPlay(e as any)
        }
      }}
    >
      <div
        className="grid place-items-center transition-colors duration-300 ease-out hover:bg-white/70"
        style={{
          width: '72px',
          height: '72px',
          borderRadius: '9999px',
          background: 'linear-gradient(180deg, rgba(135, 135, 135, 0.4) 2.2%, #FFFFFF 100%)',
          border: '1.72px solid rgba(255, 255, 255, 0.77)',
          boxShadow: '0px 18.09px 12.84px 0px rgba(20,0,0,0.29)',
        }}
      >
        <svg
          width="56"
          height="56"
          viewBox="0 0 24 24"
          aria-hidden
          style={{
            filter:
              'drop-shadow(0px 1.79px 18.71px #000000) drop-shadow(0px 7.25px 40.72px rgba(172, 164, 164, 0.77)) drop-shadow(0px 2.18px 0px #767676) drop-shadow(0px 0.97px 0px #177848)',
          }}
        >
          <defs>
            <linearGradient id="triFill" x1="0%" y1="0%" x2="100%" y2="0%" gradientTransform="rotate(23.62)">
              <stop offset="10.67%" stopColor="#016232" />
              <stop offset="64.57%" stopColor="#0CB461" />
              <stop offset="90.83%" stopColor="#1A2B22" />
              <stop offset="116.38%" stopColor="#FFFFFF" />
            </linearGradient>
          </defs>
          <path d="M8 5v14l11-7-11-7z" fill="url(#triFill)" />
        </svg>
      </div>
    </div>
  )
}
