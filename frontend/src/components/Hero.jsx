import React, { useRef } from 'react';
import { Package, RotateCcw, Clock3 } from 'lucide-react';
import { AppButton, WhatsAppLink } from './site/Buttons';
import { useReducedMotion } from '../hooks/useReveal';

const STEPS = [
  { id: 'envie', text: 'Envie', icon: Package },
  { id: 'devolva', text: 'Devolva', icon: RotateCcw },
  { id: 'tempo', text: 'Ganhe tempo', icon: Clock3 },
];

// Trajeto da caixa até o locker (coordenadas em centésimos da largura do locker).
const TRAIL = 'M34 27 C52 70 86 70 125 13';

// Apresentação do locker: título, itens que piscam em sequência e caixa seguindo até o locker.
// Posições e animações em App.css (.hero-showcase); sem movimento, tudo aparece parado.
const LockerStage = () => {
  const tiltRef = useRef(null);
  const reduce = useReducedMotion();

  const onMove = (e) => {
    if (reduce || !window.matchMedia('(min-width: 1024px) and (pointer: fine)').matches) return;
    const el = tiltRef.current;
    if (!el) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(1400px) rotateY(${(x * 8).toFixed(2)}deg) rotateX(${(-y * 4).toFixed(2)}deg)`;
  };
  const onLeave = () => { if (tiltRef.current) tiltRef.current.style.transform = ''; };

  return (
    <div className="hero-showcase hero-in mx-auto w-full min-w-0 max-w-2xl" style={{ '--hero-delay': '150ms' }}>
      <p className="showcase-title">Envio e devolução no condomínio</p>

      <div className="locker-stage" onMouseMove={onMove} onMouseLeave={onLeave}>
        <div aria-hidden="true" className="locker-backlight" />
        <div aria-hidden="true" className="locker-ring" />
        <div aria-hidden="true" className="locker-particles">
          {Array.from({ length: 8 }).map((_, i) => <span key={i} style={{ '--i': i }} />)}
        </div>
        <div aria-hidden="true" className="locker-base">
          <span className="locker-base-glow" />
          <span className="locker-base-ring" />
          <span className="locker-base-shadow" />
        </div>

        <div className="locker-figure">
          <div ref={tiltRef} className="locker-tilt">
            <div className="locker-float">
              <span aria-hidden="true" className="locker-shine" />
              <img
                src="/locker-3d-560.webp"
                srcSet="/locker-3d-360.webp 360w, /locker-3d-560.webp 560w"
                sizes="(min-width: 640px) 220px, 140px"
                width="560"
                height="1218"
                alt="Locker TROCAENVIO preto com a logo da marca e a assinatura “logística inteligente para sua rotina”"
                fetchpriority="high"
                decoding="async"
                className="locker-img"
              />
            </div>
          </div>
        </div>

        <ul className="stage-list" aria-label="Com a TROCAENVIO você">
          {STEPS.map((s, i) => (
            <li key={s.id} className="stage-item" style={{ '--d': `${1000 + i * 650}ms` }}>
              <span className="stage-item-icon" aria-hidden="true">
                <s.icon strokeWidth={1.75} />
              </span>
              <span>{s.text}</span>
            </li>
          ))}
        </ul>

        <div aria-hidden="true" className="stage-trail">
          <img src="/caixa-envio.webp" width="309" height="223" alt="" className="stage-box" decoding="async" />
          <svg viewBox="0 0 127 65" preserveAspectRatio="xMidYMid meet" className="stage-trail-svg">
            <path d={TRAIL} className="trail-glow" pathLength="1" />
            <path id="hero-trail" d={TRAIL} className="trail-line" pathLength="1" />
            <path d="M0-2.5L2.5 0 0 2.5M3.6-2.5L6.1 0 3.6 2.5" transform="translate(52 48.5) rotate(10)" className="trail-chevrons" />
            <path d="M0-2.5L2.5 0 0 2.5M3.6-2.5L6.1 0 3.6 2.5" transform="translate(99 31) rotate(-42)" className="trail-chevrons trail-chevrons--2" />
            {reduce ? (
              <g className="trail-dot" transform="translate(71.6 57.5)">
                <circle r="5" className="trail-dot-halo" />
                <circle r="2.1" className="trail-dot-core" />
              </g>
            ) : (
              <g className="trail-dot" opacity="0">
                <circle r="5" className="trail-dot-halo" />
                <circle r="2.1" className="trail-dot-core" />
                <animateMotion dur="2.6s" begin="3.9s" repeatCount="indefinite" calcMode="spline" keyTimes="0;1" keySplines="0.45 0 0.55 1">
                  <mpath href="#hero-trail" />
                </animateMotion>
                <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.12;0.82;1" dur="2.6s" begin="3.9s" repeatCount="indefinite" />
              </g>
            )}
          </svg>
        </div>
      </div>

      <p className="showcase-tagline">
        <span aria-hidden="true" className="showcase-tagline-line" />
        A logística segue. Sua rotina também.
      </p>
    </div>
  );
};

const Hero = () => {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-brand pt-[72px] lg:pt-[88px]"
    >
      {/* Fundo: azul com curvas e faixas verdes discretas */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brand to-brand-deep" />
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-px left-0 h-16 w-full text-white sm:h-20"
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
      >
        <path fill="currentColor" d="M0 80h1440V36C1180 76 860 80 600 56 380 36 170 30 0 54z" />
      </svg>

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 pb-20 pt-10 sm:px-6 sm:pb-24 sm:pt-14 lg:grid-cols-[1.05fr_1fr] lg:gap-12 lg:px-8 lg:pb-28 lg:pt-16">
        <div className="min-w-0 max-w-[640px] text-white">
          <p
            className="hero-in mb-5 inline-flex items-center gap-2 rounded-full border border-brand-green/30 bg-white/10 px-3 py-2 text-[12px] min-[360px]:gap-2.5 min-[360px]:px-4 min-[360px]:text-[13px] font-extrabold uppercase leading-tight tracking-[0.01em] text-brand-green shadow-[0_0_24px_-6px_rgba(24,184,121,0.55)] min-[380px]:text-[15px] min-[420px]:text-[16px] sm:gap-3 sm:px-5 sm:py-2.5 sm:text-[19px] lg:text-[16px] xl:text-[19px]"
            style={{ '--hero-delay': '0ms' }}
          >
            <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
              <span className="eyebrow-ping absolute inset-0 rounded-full bg-brand-green" />
              <span className="relative h-2.5 w-2.5 rounded-full bg-brand-green" />
            </span>
            A sua agência de envios chegou!!!
          </p>
          <h1
            id="hero-title"
            className="hero-in text-[1.8rem] min-[360px]:text-[2.05rem] min-[380px]:text-[2.25rem] font-extrabold leading-[1.04] tracking-[-0.025em] sm:text-6xl lg:text-[2.9rem] xl:text-[4.1rem]"
            style={{ '--hero-delay': '80ms' }}
          >
            <span className="whitespace-nowrap">Sua encomenda vai.</span>{' '}
            <span className="block">Você fica.</span>
          </h1>
          <p
            className="hero-in mt-5 text-lg leading-relaxed text-white/90 sm:text-xl"
            style={{ '--hero-delay': '160ms' }}
          >
            Envie e devolva encomendas sem sair do seu condomínio.
          </p>
          <p
            className="hero-in mt-3 text-base leading-relaxed text-white/75"
            style={{ '--hero-delay': '220ms' }}
          >
            No “quintal” de casa: sem filas, sem estacionamento e em poucos cliques.
          </p>
          <div
            className="hero-in mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
            style={{ '--hero-delay': '300ms' }}
          >
            <AppButton className="sm:min-w-[180px]" />
            <WhatsAppLink message="Olá! Quero a TROCAENVIO no meu condomínio. Podem me passar mais informações?">Quero a TROCAENVIO no meu condomínio</WhatsAppLink>
          </div>
        </div>

        <LockerStage />
      </div>
    </section>
  );
};

export default Hero;
