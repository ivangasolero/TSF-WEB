"use client";

import { useEffect, useRef, useState } from "react";
import { track } from "@vercel/analytics";
import { defaultWhatsApp, getAffiliate, whatsappUrl } from "@/data/affiliates";

const videoId = "oAE2CpgxyWY";

function VideoPlayer() {
  const mountRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<any>(null);
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const w = window as any;
    const create = () => {
      if (cancelled || !mountRef.current || !w.YT?.Player) return;
      playerRef.current = new w.YT.Player(mountRef.current, {
        videoId,
        playerVars: { rel: 0, modestbranding: 1, playsinline: 1 },
        events: {
          onReady: () => setReady(true),
          onStateChange: (event: any) => {
            if (event.data === 1) track("institutional_video_play");
            if (event.data === 0) track("institutional_video_complete");
          }
        }
      });
    };
    if (w.YT?.Player) create();
    else {
      const existing = document.querySelector<HTMLScriptElement>('script[src="https://www.youtube.com/iframe_api"]');
      if (!existing) {
        const script = document.createElement("script");
        script.src = "https://www.youtube.com/iframe_api";
        document.head.appendChild(script);
      }
      const previous = w.onYouTubeIframeAPIReady;
      w.onYouTubeIframeAPIReady = () => {
        previous?.();
        create();
      };
    }
    const timer = window.setInterval(() => {
      const player = playerRef.current;
      if (!player?.getDuration || !player?.getCurrentTime) return;
      const duration = player.getDuration();
      if (duration > 0) setProgress(Math.min(100, (player.getCurrentTime() / duration) * 100));
    }, 500);
    return () => {
      cancelled = true;
      window.clearInterval(timer);
      try { playerRef.current?.destroy?.(); } catch {}
    };
  }, []);

  return (
    <div className="video-shell">
      <div className="video-frame"><div ref={mountRef} id="tsf-youtube-player" /></div>
      <div className="video-meta">
        <span>{ready ? "PRESENTACIÓN INSTITUCIONAL" : "VIDEO INSTITUCIONAL"}</span>
        <span>{Math.round(progress)}% visto</span>
      </div>
      <div className="progress-track"><div className="progress-fill" style={{ width: progress + "%" }} /></div>
    </div>
  );
}

const stages = [
  { number: "01", title: "Fundamentos y base operativa", text: "Comprendé cómo funcionan los mercados financieros, sus instrumentos, plataformas y conceptos esenciales. Construí una base técnica y una metodología de trabajo antes de pasar a la ejecución." },
  { number: "02", title: "Análisis y lectura del mercado", text: "Profundizá en estructura, tendencia, liquidez, zonas de interés, acción del precio y herramientas de análisis. Aprendé a construir escenarios y reconocer contextos operativos." },
  { number: "03", title: "Ejecución profesional, sistemas y algoritmos", text: "Trabajá sobre planificación, gestión del riesgo, evaluación de estrategias, automatización, indicadores y desarrollo de sistemas aplicados a los mercados." }
];

const areas = [
  ["Análisis técnico y estructura", "Lectura de tendencias, soportes, resistencias, acción del precio, liquidez y contexto."],
  ["Gestión del riesgo", "Planificación de operaciones, exposición, relación riesgo-beneficio y disciplina operativa."],
  ["Psicología y proceso", "Hábitos, toma de decisiones, registro, revisión y mejora continua."],
  ["Tecnología y automatización", "Indicadores, herramientas propias, asistentes de IA y aproximación a sistemas algorítmicos."]
];

export default function Landing({ affiliateSlug }: { affiliateSlug: string | null }) {
  const affiliate = getAffiliate(affiliateSlug ?? undefined);
  const message = "Hola, quiero recibir información sobre los programas de formación de Trading Sin Fronteras.";
  const phone = affiliate?.whatsapp || defaultWhatsApp;
  const href = whatsappUrl(phone, affiliateSlug ? message + " Llegué a través del enlace de " + affiliateSlug + "." : message);

  function contact(source: string) {
    track("whatsapp_cta_click", { affiliate: affiliateSlug ?? "directo", source });
    window.open(href, "_blank", "noopener,noreferrer");
  }

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="/" aria-label="Trading Sin Fronteras">
          <span className="brand-orbit"><span>TSF</span></span>
          <span className="brand-copy"><strong>TRADING <i>SIN FRONTERAS</i></strong><small>CENTRO DE FORMACIÓN DE OPERADORES DE MERCADO</small></span>
        </a>
        <nav><a href="#modelo">Modelo formativo</a><a href="#metodologia">Metodología</a><a href="#admision">Admisiones</a></nav>
        <button className="button button-small" onClick={() => contact("header")}>Solicitar información <span>↗</span></button>
      </header>

      <section className="hero">
        <div className="hero-grid" />
        <div className="hero-content">
          <div className="eyebrow"><span className="live-dot" /> FORMACIÓN · TECNOLOGÍA · MERCADOS</div>
          <h1>Formación para comprender los mercados. <em>Preparación para operar con criterio.</em></h1>
          <p className="hero-lead">Un modelo de formación progresivo que integra conocimiento técnico, práctica, gestión del riesgo y tecnología aplicada a los mercados financieros.</p>
          <div className="hero-actions"><a className="button" href="#modelo">Conocé nuestro modelo <span>↓</span></a><button className="button button-ghost" onClick={() => contact("hero")}>Consultar admisiones <span>↗</span></button></div>
          <div className="hero-proof"><div><strong>3 etapas</strong><span>de formación progresiva</span></div><div><strong>En vivo</strong><span>práctica y acompañamiento</span></div><div><strong>Tecnología</strong><span>herramientas aplicadas</span></div></div>
        </div>
        <div className="hero-art" aria-hidden="true"><div className="world"><div className="world-lines" /><div className="orbit orbit-a" /><div className="orbit orbit-b" /><div className="globe-core">TSF</div></div><div className="candle c1" /><div className="candle c2" /><div className="candle c3" /><div className="candle c4" /><div className="chart-line" /></div>
        <div className="hero-bottom"><span>01 / FORMACIÓN CON MÉTODO</span><span>ARGENTINA · FORMACIÓN ONLINE</span></div>
      </section>

      <section className="intro section-wrap">
        <div className="section-kicker">01 — LA INSTITUCIÓN</div>
        <div className="intro-copy"><h2>El mercado exige más que información. <em>Exige preparación.</em></h2><p>Trading Sin Fronteras es un centro de formación orientado al desarrollo de operadores de mercado. Nuestra propuesta combina contenidos estructurados, acompañamiento humano, práctica guiada y recursos tecnológicos para que cada alumno construya un proceso de aprendizaje sólido y progresivo.</p><p>No buscamos transmitir fórmulas mágicas ni prometer resultados. Buscamos desarrollar conocimientos, criterio, disciplina y herramientas para comprender mejor los mercados y tomar decisiones responsables.</p></div>
      </section>

      <section className="video-section section-wrap">
        <div className="video-heading"><div><div className="section-kicker">02 — CONOCÉ TSF</div><h2>Una visión global. <em>Una formación sin fronteras.</em></h2></div><p>Conocé nuestra propuesta, nuestra metodología y la visión que impulsa a Trading Sin Fronteras.</p></div>
        <VideoPlayer />
      </section>

      <section className="model-section" id="modelo">
        <div className="section-wrap">
          <div className="section-kicker">03 — MODELO ACADÉMICO</div>
          <div className="model-heading"><h2>Un recorrido formativo.<br/><em>Tres etapas de desarrollo.</em></h2><p>Un camino organizado para avanzar desde los fundamentos hasta el análisis, la ejecución y la comprensión de sistemas aplicados al mercado.</p></div>
          <div className="stage-list">{stages.map((stage) => <article className="stage" key={stage.number}><div className="stage-number">{stage.number}</div><div><h3>{stage.title}</h3><p>{stage.text}</p></div><span className="stage-arrow">↗</span></article>)}</div>
        </div>
      </section>

      <section className="areas-section section-wrap" id="metodologia">
        <div className="section-kicker">04 — ÁREAS DE FORMACIÓN</div>
        <div className="areas-heading"><h2>Conocimiento técnico.<br/><em>Visión integral.</em></h2><p>La formación de un operador requiere integrar distintas dimensiones. Por eso trabajamos sobre el análisis, la gestión, la psicología y la tecnología.</p></div>
        <div className="area-grid">{areas.map(([title, text], i) => <article className="area-card" key={title}><span>0{i + 1} / ÁREA</span><h3>{title}</h3><p>{text}</p></article>)}</div>
      </section>

      <section className="experience-section">
        <div className="section-wrap experience-grid">
          <div><div className="section-kicker">05 — EXPERIENCIA FORMATIVA</div><h2>Aprender, practicar, revisar y <em>evolucionar.</em></h2><p>La formación no termina en una clase. Se construye con continuidad, práctica, intercambio y evaluación del propio proceso.</p></div>
          <div className="experience-items"><div><b>01</b><span><strong>Clases y sesiones en vivo</strong><small>Espacios de análisis y seguimiento de los mercados.</small></span></div><div><b>02</b><span><strong>Mentoría y acompañamiento</strong><small>Orientación para ordenar el proceso de aprendizaje.</small></span></div><div><b>03</b><span><strong>Comunidad y recursos</strong><small>Material de estudio, clases grabadas y espacios de intercambio.</small></span></div><div><b>04</b><span><strong>Herramientas tecnológicas</strong><small>Indicadores y recursos desarrollados para apoyar el análisis y la planificación.</small></span></div></div>
        </div>
      </section>

      <section className="technology-section section-wrap">
        <div className="tech-visual"><div className="tech-ring">TSF<span>LAB</span></div><div className="tech-caption">RESEARCH · SYSTEMS · TOOLS</div></div>
        <div className="tech-copy"><div className="section-kicker">06 — INNOVACIÓN Y TECNOLOGÍA</div><h2>La tecnología como parte del <em>proceso formativo.</em></h2><p>Integramos recursos tecnológicos para acompañar el análisis y la planificación operativa. El ecosistema TSF incluye indicadores, herramientas de gestión, asistentes basados en inteligencia artificial y exploración de sistemas automatizados.</p><p>La tecnología no reemplaza el criterio del operador: lo complementa y permite trabajar con procesos más ordenados.</p></div>
      </section>

      <section className="admission-section" id="admision">
        <div className="admission-glow" />
        <div className="section-wrap admission-content">
          <div className="section-kicker">07 — ADMISIONES</div>
          <div className="admission-label">CONVOCATORIA · CONSULTAS ABIERTAS</div>
          <h2>Tu próximo paso en los mercados <em>comienza con formación.</em></h2>
          <p>Conocé los programas, las modalidades de cursada y los requisitos de ingreso. Nuestro equipo puede orientarte para identificar el recorrido formativo adecuado según tu experiencia y objetivos de aprendizaje.</p>
          <div className="admission-details"><span><b>01</b> Consultá los programas</span><span><b>02</b> Conocé las modalidades</span><span><b>03</b> Iniciá tu admisión</span></div>
          <button className="button button-light" onClick={() => contact("admission")}>Solicitar información de admisión <span>↗</span></button>
          <small className="admission-note">Las vacantes y fechas de incorporación se informan según cada convocatoria y la capacidad de acompañamiento disponible.</small>
        </div>
      </section>

      <section className="faq-section section-wrap">
        <div className="section-kicker">08 — INFORMACIÓN</div><h2>Preguntas <em>frecuentes.</em></h2>
        <div className="faq-list"><details><summary>¿Necesito experiencia previa?</summary><p>La propuesta contempla contenidos introductorios y recorridos progresivos. Consultanos para conocer qué programa se ajusta mejor a tu punto de partida.</p></details><details><summary>¿La formación es online?</summary><p>La propuesta se desarrolla en modalidad online e integra recursos de estudio, encuentros en vivo y espacios de acompañamiento según el programa.</p></details><details><summary>¿Se garantizan resultados operativos?</summary><p>No. La formación brinda conocimientos y herramientas, pero no garantiza resultados económicos. Los mercados financieros implican riesgos y cada persona es responsable de sus decisiones.</p></details><details><summary>¿Cómo puedo conocer los requisitos y valores?</summary><p>Solicitá información por WhatsApp para recibir los detalles actualizados de programas, modalidades, requisitos y condiciones de admisión.</p></details></div>
      </section>

      <footer className="footer"><div className="footer-brand"><span className="brand-orbit"><span>TSF</span></span><div><strong>TRADING SIN FRONTERAS</strong><small>CENTRO DE FORMACIÓN DE OPERADORES DE MERCADO</small></div></div><p>Formación, criterio y tecnología aplicada a los mercados financieros.</p><div className="footer-bottom"><span>© {new Date().getFullYear()} Trading Sin Fronteras. Todos los derechos reservados.</span><span>La formación no constituye asesoramiento financiero ni garantiza resultados.</span></div></footer>

      <button className="floating-cta" onClick={() => contact("floating")}>Consultar por WhatsApp <span>↗</span></button>
    </main>
  );
}