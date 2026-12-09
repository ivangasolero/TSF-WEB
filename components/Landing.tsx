"use client";

import { useEffect, useRef, useState } from "react";
import { track } from "@vercel/analytics";
import { getAffiliate, whatsappUrl } from "@/data/affiliates";

const videoId = "oAE2CpgxyWY";

function VideoPlayer({ onContact, canContact }: { onContact: () => void; canContact: boolean }) {
  const mountRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<any>(null);
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);
  const [ended, setEnded] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let completed = false;
    const finish = () => { if (cancelled || completed) return; completed = true; setEnded(true); setProgress(100); track("institutional_video_complete"); };
    const w = window as any;
    const create = () => {
      if (cancelled || playerRef.current || !mountRef.current || !w.YT?.Player) return;
      const target = document.createElement("div");
      mountRef.current.replaceChildren(target);
      playerRef.current = new w.YT.Player(target, {
        videoId,
        playerVars: { rel: 0, modestbranding: 1, playsinline: 1, origin: window.location.origin },
        events: {
          onReady: () => setReady(true),
          onStateChange: (event: any) => {
            if (event.data === 1) track("institutional_video_play");
            if (event.data === 0) finish();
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
      const current = player.getCurrentTime();
      if (player.getPlayerState?.() === 0 || (duration > 0 && current >= duration - 0.5)) finish();
      if (!completed && duration > 0) setProgress(Math.min(100, current / duration * 100));
    }, 500);
    return () => {
      cancelled = true;
      window.clearInterval(timer);
      try { playerRef.current?.destroy?.(); } catch {}
      playerRef.current = null;
    };
  }, []);

  return (
    <div className="video-shell">
      <div className="video-frame"><div ref={mountRef} id="tsf-youtube-player" style={{width:"100%",height:"100%"}} /></div>
      <div className="video-meta">
        <span>{ready ? "PRESENTACIÓN INSTITUCIONAL" : "VIDEO INSTITUCIONAL"}</span>
        <span>{Math.round(progress)}% visto</span>
      </div>
      <div className="progress-track"><div className="progress-fill" style={{ width: progress + "%" }} /></div>
      {ended && canContact && <div className="video-admission" role="status"><p>¿Querés iniciar tu formación con nosotros?</p><button className="button" onClick={onContact}>Quiero recibir información de admisión por WhatsApp <span>↗</span></button></div>}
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
  const phone = affiliate?.whatsapp ?? "";
  const href = whatsappUrl(phone, affiliateSlug ? message + " Llegué a través del enlace de " + affiliateSlug + "." : message);

  function contact(source: string) {
    if (!affiliate || !phone) return;
    track("whatsapp_cta_click", { affiliate: affiliateSlug ?? "directo", source });
    window.open(href, "_blank", "noopener,noreferrer");
  }

  return (
    <main id="inicio">
      <header className="topbar">
        <a className="brand" href="#inicio" aria-label="Trading Sin Fronteras">
          <img className="brand-logo" src="/tsf-logo.svg" alt="Trading Sin Fronteras" />
        </a>
        <nav><a href="#modelo">Modelo formativo</a><a href="#metodologia">Plan de estudios</a><a href="#certificacion">Certificación</a><a href="#admision">Admisiones</a></nav>
        {affiliate && phone && <button className="button button-small" onClick={() => contact("header")}>Solicitar información <span>↗</span></button>}
      </header>

      <section className="hero">
        <div className="hero-grid" />
        <div className="hero-content">
          <div className="eyebrow"><span className="live-dot" /> TRADING SIN FRONTERAS · INSTITUCIÓN EDUCATIVA PRIVADA</div>
          <h1>Centro de Formación de <em>Operadores de Mercado.</em></h1>
          <p className="hero-lead">Formamos a la próxima generación de operadores mediante un programa educativo especializado en mercados financieros, con formación por fases, evaluaciones y tecnología aplicada.</p>
          <div className="hero-actions"><a className="button" href="#modelo">Conocé nuestro modelo <span>↓</span></a>{affiliate && phone && <button className="button button-ghost" onClick={() => contact("hero")}>Consultar admisiones <span>↗</span></button>}</div>
          <div className="hero-proof"><div><strong>3 etapas</strong><span>de formación progresiva</span></div><div><strong>Evaluaciones</strong><span>progresión académica</span></div><div><strong>Certificación privada</strong><span>según requisitos formativos</span></div></div>
        </div>
        
        <div className="hero-bottom"><span>01 / FORMACIÓN CON MÉTODO</span><span>ARGENTINA · FORMACIÓN ONLINE</span></div>
      </section>

      <section className="intro section-wrap">
        <div className="section-kicker">01 — LA INSTITUCIÓN</div>
        <div className="intro-copy"><h2>Una institución especializada. <em>Una formación con propósito.</em></h2><p>Trading Sin Fronteras es un centro privado de formación especializado en el desarrollo de operadores de mercados financieros. Nuestra propuesta combina contenidos estructurados, acompañamiento humano, práctica guiada y recursos tecnológicos para que cada alumno construya un proceso de aprendizaje sólido y progresivo.</p><p>No buscamos transmitir fórmulas mágicas ni prometer resultados. Buscamos desarrollar conocimientos, criterio, disciplina y herramientas para comprender mejor los mercados y tomar decisiones responsables.</p></div>
      </section>

      <section className="video-section section-wrap">
        <div className="video-heading"><div><div className="section-kicker">02 — CONOCÉ TSF</div><h2>Una visión global. <em>Una formación sin fronteras.</em></h2></div><p>Conocé nuestra propuesta, nuestra metodología y la visión que impulsa a Trading Sin Fronteras.</p></div>
        <VideoPlayer canContact={Boolean(affiliate && phone)} onContact={() => contact("video_complete")} />
      </section>

      <section className="model-section" id="modelo">
        <div className="section-wrap">
          <div className="section-kicker">03 — MODELO ACADÉMICO</div>
          <div className="model-heading"><h2>Trayectoria académica.<br/><em>Tres fases de formación.</em></h2><p>Un camino organizado para avanzar desde los fundamentos hasta el análisis, la ejecución y la comprensión de sistemas aplicados al mercado.</p></div>
          <div className="stage-list">{stages.map((stage) => <article className="stage" key={stage.number}><div className="stage-number">FASE {stage.number}</div><div><h3>{stage.title}</h3><p>{stage.text}</p></div><span className="stage-arrow">↗</span></article>)}</div>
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
        <div className="tech-visual"><img className="tech-original-logo" src="/tsf-logo.svg" alt="Trading Sin Fronteras" /><div className="tech-caption">RESEARCH · SYSTEMS · TOOLS</div></div>
        <div className="tech-copy"><div className="section-kicker">06 — INNOVACIÓN Y TECNOLOGÍA</div><h2>La tecnología como parte del <em>proceso formativo.</em></h2><p>Integramos recursos tecnológicos para acompañar el análisis y la planificación operativa. El ecosistema TSF incluye indicadores, herramientas de gestión, asistentes basados en inteligencia artificial y exploración de sistemas automatizados.</p><p>La tecnología no reemplaza el criterio del operador: lo complementa y permite trabajar con procesos más ordenados.</p></div>
      </section>

      <section className="section-wrap institutional-section" id="certificacion"><div className="section-kicker">07 — EVALUACIÓN Y CERTIFICACIÓN</div><div className="institutional-grid"><div><h2>El conocimiento se construye.<br/><em>Las competencias se evalúan.</em></h2><p>La trayectoria formativa contempla evaluaciones y requisitos de avance. La certificación privada TSF reconoce la formación completada conforme a los requisitos correspondientes.</p><p className="credential-note">Certificación institucional privada. No constituye un título universitario, una acreditación oficial ni una habilitación profesional.</p></div><div className="credential-panel"><img src="/tsf-logo.svg" alt="Trading Sin Fronteras"/><small>TRADING SIN FRONTERAS</small><h3>Certificación privada de formación</h3><p>Evaluación · Progresión · Reconocimiento institucional</p></div></div></section><section className="experience-section"><div className="section-wrap experience-grid"><div><div className="section-kicker">08 — DIRECCIÓN INSTITUCIONAL</div><h2>Formación con <em>dirección y acompañamiento.</em></h2><p>Un equipo orientado al desarrollo educativo, operativo y tecnológico de nuestros alumnos.</p></div><div className="experience-items"><div><b>01</b><span><strong>Rodrigo Pérez</strong><small>Fundador · Dirección ejecutiva</small></span></div><div><b>02</b><span><strong>Iván Silvero</strong><small>Fundador · Dirección operativa y desarrollo tecnológico</small></span></div><div><b>03</b><span><strong>Equipo de mentores</strong><small>Acompañamiento y formación especializada</small></span></div></div></div></section><section className="admission-section" id="admision">
        <div className="admission-glow" />
        <div className="section-wrap admission-content">
          <div className="section-kicker">09 — ADMISIONES</div>
          <div className="admission-label">CONVOCATORIA · CONSULTAS ABIERTAS</div>
          <h2>Tu próximo paso en los mercados <em>comienza con formación.</em></h2>
          <p>Conocé los programas, las modalidades de cursada y los requisitos de ingreso. Nuestro equipo puede orientarte para identificar el recorrido formativo adecuado según tu experiencia y objetivos de aprendizaje.</p>
          <div className="admission-details"><span><b>01</b> Consultá los programas</span><span><b>02</b> Conocé las modalidades</span><span><b>03</b> Iniciá tu admisión</span></div>
          {affiliate && phone && <button className="button button-light" onClick={() => contact("admission")}>Solicitar información de admisión <span>↗</span></button>}
          <small className="admission-note">Las vacantes y fechas de incorporación se informan según cada convocatoria y la capacidad de acompañamiento disponible.</small>
        </div>
      </section>

      <section className="faq-section section-wrap">
        <div className="section-kicker">10 — INFORMACIÓN</div><h2>Preguntas <em>frecuentes.</em></h2>
        <div className="faq-list"><details><summary>¿Necesito experiencia previa?</summary><p>La propuesta contempla contenidos introductorios y recorridos progresivos. Consultanos para conocer qué programa se ajusta mejor a tu punto de partida.</p></details><details><summary>¿La formación es online?</summary><p>La propuesta se desarrolla en modalidad online e integra recursos de estudio, encuentros en vivo y espacios de acompañamiento según el programa.</p></details><details><summary>¿Qué tipo de certificación se emite?</summary><p>TSF emite certificaciones privadas de formación sujetas a los requisitos correspondientes. No son títulos oficiales ni habilitaciones profesionales.</p></details><details><summary>¿Se garantizan resultados operativos?</summary><p>No. La formación brinda conocimientos y herramientas, pero no garantiza resultados económicos. Los mercados financieros implican riesgos y cada persona es responsable de sus decisiones.</p></details><details><summary>¿Cómo puedo conocer los requisitos y valores?</summary><p>Solicitá información por WhatsApp para recibir los detalles actualizados de programas, modalidades, requisitos y condiciones de admisión.</p></details></div>
      </section>

      <footer className="footer"><div className="footer-brand"><img className="footer-logo" src="/tsf-logo.svg" alt="Trading Sin Fronteras" /></div><p>Centro de Formación de Operadores de Mercado · Educación privada especializada.</p><div className="footer-bottom"><span>© {new Date().getFullYear()} Trading Sin Fronteras. Todos los derechos reservados.</span><span>La formación no constituye asesoramiento financiero ni garantiza resultados.</span></div></footer>

      {affiliate && phone && <button className="floating-cta" onClick={() => contact("floating")}>Consultar por WhatsApp <span>↗</span></button>}
    </main>
  );
}