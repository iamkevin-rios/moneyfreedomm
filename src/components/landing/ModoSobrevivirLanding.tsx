import { useEffect, useRef, useState, type ReactNode } from "react";
import heroMockup from "@/assets/hero-mockup.png";
import billeteraComparaciones from "@/assets/billetera-comparaciones.png";

/* =========================================================================
   MODO SOBREVIVIR 2026 — Landing
   Paleta (inline para garantizar la regla "rojo en CTAs, sin azules"):
   bg-dark #0A0F0A · bg-mid #111811 · bg-light #F7F8F5 · bg-white #FFFFFF
   green-main #00C853 · green-bright #00E676 · gold #FFD600
   red-cta #FF3D00 · red-urgent #FF1744
   text-white #F5F5F5 · text-dark #1A1A1A · text-muted #757575
   ========================================================================= */

const CHECKOUT_URL = "#"; // TODO: reemplazar con URL real de pago

/* ----------------------------- helpers ----------------------------- */
function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return { ref, visible };
}

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(40px)",
        transition: "opacity 0.7s ease-out, transform 0.7s cubic-bezier(0.2, 0.8, 0.2, 1)",
      }}
    >
      {children}
    </div>
  );
}

/* ------------------------------- CTA ------------------------------- */
function CtaButton({
  children,
  href = CHECKOUT_URL,
  pulse = false,
  className = "",
  onClick,
}: {
  children: ReactNode;
  href?: string;
  pulse?: boolean;
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 rounded-lg font-display font-bold uppercase tracking-wider text-white px-7 sm:px-9 py-4 text-base sm:text-lg transition-all duration-200 hover:scale-[1.03] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#FF3D00]/40 text-center leading-tight ${pulse ? "animate-[cta-pulse_2s_ease-in-out_infinite]" : ""} ${className}`}
      style={{
        background: "#FF3D00",
        boxShadow: "0 6px 24px rgba(255, 61, 0, 0.35)",
      }}
    >
      <span>{children}</span>
      <span aria-hidden>→</span>
    </a>
  );
}

/* =========================== LANDING =========================== */
export function ModoSobrevivirLanding() {
  return (
    <div
      className="min-h-screen font-body overflow-x-hidden"
      style={{ background: "#F7F8F5", color: "#1A1A1A" }}
    >
      <StickyBar />
      {/* spacer for sticky bar */}
      <div className="h-12 sm:h-11" aria-hidden />

      <Hero />
      <Pain />
      <Stats />
      <Agitation />
      <Authority />
      <Positioning />
      <ThreeSteps />
      <Modules />
      <Bonuses />
      <Testimonials />
      <Faq />
      <Pricing />
      <Guarantee />
      <FinalCta />
      <Footer />
    </div>
  );
}

/* =========================== 1. STICKY BAR =========================== */
function StickyBar() {
  return (
    <div
      className="fixed top-0 left-0 right-0 z-[9999] text-white"
      style={{ background: "#FF1744" }}
    >
      <div className="mx-auto max-w-6xl px-3 sm:px-5 py-2.5 flex items-center justify-between gap-3">
        <p className="font-body text-[12px] sm:text-sm font-semibold text-center sm:text-left flex-1 leading-tight">
          De <span className="line-through opacity-80">65 USD</span> por apenas{" "}
          <span className="font-bold">5 USD</span>{" "}
          <span className="hidden sm:inline opacity-90">· (expira en breve)</span>
        </p>
        <button
          onClick={() => scrollToId("precio-hero")}
          className="flex-shrink-0 rounded-md bg-white px-3 py-1.5 text-[11px] sm:text-xs font-display font-bold uppercase tracking-wide hover:scale-105 transition-transform"
          style={{ color: "#FF1744" }}
        >
          Quiero mi copia →
        </button>
      </div>
    </div>
  );
}

/* =========================== 2. HERO =========================== */
function Hero() {
  return (
    <section
      className="relative overflow-hidden py-16 sm:py-20 md:py-24"
      style={{
        background: "#0A0F0A",
        backgroundImage:
          "radial-gradient(circle, rgba(255,255,255,0.04) 1px, transparent 1px)",
        backgroundSize: "22px 22px",
      }}
    >
      <div className="relative mx-auto max-w-4xl px-5 text-center">
        <p
          className="font-display font-bold text-xs sm:text-sm uppercase tracking-[0.2em] mb-5"
          style={{ color: "#00C853" }}
        >
          MODO SOBREVIVIR 2026
        </p>

        <h1
          className="font-display font-extrabold text-white"
          style={{
            fontSize: "clamp(2rem, 6vw, 3.25rem)",
            lineHeight: 1.05,
            letterSpacing: "-0.02em",
            textWrap: "balance",
          }}
        >
          ¿Y SI TERMINAS EL MES<br />
          CON DINERO EN EL BOLSILLO...<br />
          AUNQUE GANES LO MISMO<br />
          DE SIEMPRE?
        </h1>

        <p
          className="mx-auto mt-6 max-w-xl text-base sm:text-lg leading-relaxed"
          style={{ color: "#B0B0B0" }}
        >
          El sistema anti-caos que ya ayudó a <strong style={{ color: "#00C853" }}>+2,847 peruanos</strong> a
          saber exactamente a dónde va su dinero, cortar lo que no sirve y dejar de
          llegar a ceros — sin importar cuánto ganen.
        </p>

        <div className="mt-7">
          <img
            src={heroMockup}
            alt="MODO SOBREVIVIR 2026 — guía práctica para organizar tu dinero"
            className="mx-auto w-full max-w-md rounded-2xl shadow-2xl"
            loading="eager"
          />
        </div>

        <ul className="mt-8 grid gap-2.5 max-w-md mx-auto text-left">
          {[
            "Implementable este mismo fin de semana",
            "Sin fórmulas complicadas ni hojas de Excel eternas",
            "Funciona aunque ganes poco o tengas ingresos variables",
            "Solo 30 minutos al día para ver los primeros resultados",
          ].map((t) => (
            <li key={t} className="flex items-start gap-3 text-white text-[15px]">
              <span
                className="mt-0.5 flex-shrink-0 inline-flex h-5 w-5 items-center justify-center rounded-full font-bold text-[12px]"
                style={{ background: "#00C853", color: "#0A0F0A" }}
              >
                ✓
              </span>
              <span>{t}</span>
            </li>
          ))}
        </ul>

        {/* Precio Hero */}
        <div
          id="precio-hero"
          className="mt-12 mx-auto max-w-md rounded-2xl px-6 py-8"
          style={{ background: "#111811", border: "1px solid rgba(0,200,83,0.25)" }}
        >
          <p
            className="font-body text-[15px] sm:text-base line-through"
            style={{ color: "#757575" }}
          >
            Precio normal: $65 USD / S/ 245
          </p>
          <p className="mt-2 font-body text-xs uppercase tracking-widest text-white/70">
            HOY SOLO
          </p>
          <p
            className="font-display font-black mt-1"
            style={{ color: "#00E676", fontSize: "clamp(2.75rem, 9vw, 3.75rem)", lineHeight: 1 }}
          >
            $5 USD <span className="text-white/70 font-bold text-3xl sm:text-4xl">/ S/ 19</span>
          </p>
          <p className="mt-3 text-sm" style={{ color: "#B0B0B0" }}>
            Menos de lo que cuesta un almuerzo en Lima
          </p>

          <div className="mt-6">
            <CtaButton href={CHECKOUT_URL} className="w-full">
              SÍ, QUIERO MI COPIA AHORA
            </CtaButton>
          </div>

          <p className="mt-4 text-[12px]" style={{ color: "#9CA3AF" }}>
            📦 Acceso inmediato · 🔒 Pago seguro · ✅ Garantía 7 días sin preguntas
          </p>
        </div>

        {/* Trust bar */}
        <div
          className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[12px] sm:text-sm"
          style={{ color: "#B0B0B0" }}
        >
          <span className="flex items-center gap-1.5">
            👥 +2,847 personas satisfechas
          </span>
          <span className="opacity-30">|</span>
          <span className="flex items-center gap-1.5">🛡️ Garantía 7 días</span>
          <span className="opacity-30">|</span>
          <span className="flex items-center gap-1.5">⚡ Acceso inmediato</span>
        </div>
      </div>
    </section>
  );
}

/* =========================== 3. PAIN =========================== */
function Pain() {
  return (
    <section className="py-20 md:py-28" style={{ background: "#F7F8F5" }}>
      <Reveal className="mx-auto max-w-2xl px-6 text-center">
        <h2
          className="font-display font-bold text-3xl md:text-4xl mb-10"
          style={{ color: "#1A1A1A", letterSpacing: "-0.02em" }}
        >
          ¿Te suena familiar esto?
        </h2>
        <div
          className="space-y-5 text-left text-base md:text-lg leading-relaxed"
          style={{ color: "#1A1A1A" }}
        >
          <p>
            Es viernes por la noche. Revisas tu cuenta bancaria y piensas:{" "}
            <em>"¿En qué carajo gasté tanto dinero esta semana?"</em>
          </p>
          <p>
            Sabes que no compraste nada "grande", pero de alguna manera, otra vez, el dinero
            se evaporó.
          </p>
          <p>
            El delivery de ayer. Los cafés de la mañana. Esa compra "pequeñita" en Instagram
            que te convenció con un 50% de descuento. El Uber porque "solo por esta vez".
          </p>
          <p>Y ahí estás otra vez, calculando si te alcanza para llegar a fin de mes.</p>
        </div>
        <p
          className="mt-10 font-display font-bold text-2xl md:text-3xl text-center"
          style={{ color: "#1A1A1A", letterSpacing: "-0.02em" }}
        >
          No estás solo. Y no es tu culpa.
        </p>
      </Reveal>
    </section>
  );
}

/* =========================== 4. STATS =========================== */
function Stats() {
  const stats = [
    { n: "67%", t: "gasta sin llevar control de en qué se va su dinero" },
    { n: "71%", t: "hace compras impulsivas al menos 3 veces por semana" },
    { n: "84%", t: "siente ansiedad cuando piensa en sus finanzas" },
    { n: "89%", t: "no tiene ni $200 USD guardados para emergencias" },
  ];
  return (
    <section className="py-20 md:py-28" style={{ background: "#FFFFFF" }}>
      <Reveal className="mx-auto max-w-5xl px-6">
        <div className="mx-auto max-w-2xl text-center mb-12">
          <h2
            className="font-display font-bold text-2xl md:text-3xl"
            style={{ color: "#1A1A1A", letterSpacing: "-0.02em" }}
          >
            La verdad que nadie te dice sobre el dinero en Latinoamérica
          </h2>
          <p className="mt-4 text-base" style={{ color: "#757575" }}>
            Según el último estudio de CAF (Banco de Desarrollo de América Latina), el{" "}
            <strong style={{ color: "#1A1A1A" }}>78% de los adultos</strong> en la región vive
            con estrés financiero constante.
          </p>
          <p className="mt-3" style={{ color: "#757575" }}>
            No porque ganen poco necesariamente. Porque{" "}
            <strong style={{ color: "#1A1A1A" }}>
              nadie nos enseñó a manejar el dinero emocionalmente.
            </strong>
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s) => (
            <div
              key={s.n}
              className="rounded-xl p-5 sm:p-6"
              style={{ background: "#FFFFFF", border: "1px solid #E0E0E0" }}
            >
              <div
                className="font-display font-extrabold"
                style={{ color: "#FF3D00", fontSize: "clamp(2.25rem, 6vw, 3rem)", lineHeight: 1 }}
              >
                {s.n}
              </div>
              <p className="mt-3 text-sm leading-relaxed" style={{ color: "#1A1A1A" }}>
                {s.t}
              </p>
            </div>
          ))}
        </div>

        <p
          className="text-center mt-12 font-display font-semibold text-xl"
          style={{ color: "#1A1A1A" }}
        >
          Pero aquí viene lo que más duele...
        </p>
      </Reveal>
    </section>
  );
}

/* =========================== 5. AGITATION =========================== */
function Agitation() {
  const list = [
    "Inflación que varía mes a mes",
    "Ingresos que no siempre son fijos",
    'Familiares que "necesitan un préstamo"',
    "Tentaciones de redes sociales 24/7",
    "Una cultura donde disfrutar el dinero está súper normalizado",
  ];
  return (
    <section className="py-20 md:py-28" style={{ background: "#0A0F0A" }}>
      <Reveal className="mx-auto max-w-3xl px-6">
        <h2
          className="font-display font-extrabold text-center mb-8"
          style={{
            color: "#F5F5F5",
            fontSize: "clamp(2rem, 6vw, 2.75rem)",
            letterSpacing: "-0.02em",
            lineHeight: 1.1,
          }}
        >
          El problema no es tu salario.<br />
          <span style={{ color: "#00E676" }}>Es el caos.</span>
        </h2>

        <div
          className="space-y-5 text-base md:text-lg leading-relaxed"
          style={{ color: "#D1D5DB" }}
        >
          <p>
            ¿Has notado que hay personas que ganan menos que tú y tienen su dinero más
            organizado? ¿Que hay gente con sueldos básicos que logra ahorrar mientras tú,
            que "ganas bien", llegas justo a fin de mes?
          </p>
          <p style={{ color: "#F5F5F5" }}>
            <strong>
              La diferencia no está en cuánto ganas. Está en cómo organizas lo que ganas.
            </strong>
          </p>
          <p>
            Y los consejos financieros de Google no te van a ayudar. Fueron escritos por
            estadounidenses, para estadounidenses, con estabilidad económica estadounidense.
          </p>

          <ul className="space-y-2.5 pt-2">
            {list.map((i) => (
              <li key={i} className="flex gap-3">
                <span
                  className="mt-2 h-2 w-2 rounded-full flex-shrink-0"
                  style={{ background: "#00C853" }}
                />
                <span>{i}</span>
              </li>
            ))}
          </ul>

          <p
            className="pt-6 font-display font-bold text-center text-xl md:text-2xl"
            style={{ color: "#F5F5F5" }}
          >
            Por eso necesitas algo diferente.<br />
            Necesitas un sistema hecho para nuestra realidad.
          </p>

          <div className="flex justify-center pt-6">
            <img
              src={billeteraComparaciones}
              alt="Caos de bolsillo vs. control total de tu dinero"
              className="w-full max-w-sm rounded-2xl shadow-2xl"
              loading="lazy"
            />
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* =========================== 6. AUTHORITY =========================== */
function Authority() {
  return (
    <section className="py-20 md:py-28" style={{ background: "#FFFFFF" }}>
      <Reveal className="mx-auto max-w-3xl px-6">
        <div
          className="rounded-2xl p-8 md:p-12"
          style={{
            background: "#FFFFFF",
            borderLeft: "4px solid #00C853",
            border: "1px solid #E0E0E0",
            borderLeftWidth: 4,
            borderLeftColor: "#00C853",
            boxShadow: "0 10px 30px rgba(0,0,0,0.06)",
          }}
        >
          <p
            className="font-display font-bold text-xs uppercase tracking-[0.2em]"
            style={{ color: "#00C853" }}
          >
            Sobre el creador
          </p>
          <h2
            className="mt-3 font-display font-bold text-2xl md:text-3xl"
            style={{ color: "#1A1A1A", letterSpacing: "-0.02em" }}
          >
            ¿Y quién soy yo para decirte esto?
          </h2>
          <div
            className="mt-6 space-y-4 text-base leading-relaxed"
            style={{ color: "#1A1A1A" }}
          >
            <p>
              Me llamo <strong>Thayson</strong> y en los últimos 8 años ayudé a más de{" "}
              <strong style={{ color: "#00C853" }}>2,800 personas</strong> a salir del caos
              financiero.
            </p>
            <p>
              No soy economista con teorías de universidad. Soy alguien que también llegó a
              diciembre sin entender cómo se fue el dinero, que estudió qué funciona de verdad
              en nuestra región, y que armó un sistema que hoy usan miles de personas.
            </p>
            <p>
              Lo que aprendí en ese proceso fue que el problema nunca fue no saber sobre
              finanzas. El problema es que nadie nos enseñó a manejar nuestras emociones
              con el dinero.
            </p>
            <p className="font-display font-bold" style={{ color: "#1A1A1A" }}>
              Por eso creé MODO SOBREVIVIR 2026.
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* =========================== 7. POSITIONING =========================== */
function Positioning() {
  const items = [
    "Saber exactamente en qué gastas (sin apps complicadas)",
    "Controlar compras impulsivas (sin prohibirte todo)",
    "Ahorrar aunque ganes poco (con micro-métodos que sí funcionan)",
    "Dejar de sufrir cada fin de mes (sistema de emergencia incluido)",
    "Sentir control emocional sobre tu dinero (por primera vez en años)",
  ];
  return (
    <section className="py-20 md:py-28" style={{ background: "#F7F8F5" }}>
      <Reveal className="mx-auto max-w-3xl px-6 text-center">
        <h2
          className="font-display font-bold text-2xl md:text-3xl"
          style={{ color: "#1A1A1A", letterSpacing: "-0.02em" }}
        >
          No es otro curso aburrido sobre inversiones que no puedes pagar.
        </h2>
        <p className="mt-4 text-lg" style={{ color: "#757575" }}>
          Es el sistema anti-caos que te ayuda a:
        </p>

        <ul className="mt-10 grid gap-3 text-left max-w-xl mx-auto">
          {items.map((f) => (
            <li
              key={f}
              className="flex items-start gap-3 rounded-xl px-5 py-4"
              style={{
                background: "#FFFFFF",
                border: "1px solid #E0E0E0",
                boxShadow: "0 1px 2px rgba(0,0,0,0.03)",
              }}
            >
              <span
                className="mt-0.5 inline-flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full font-bold text-sm"
                style={{ background: "#00C853", color: "#FFFFFF" }}
              >
                ✓
              </span>
              <span style={{ color: "#1A1A1A" }}>{f}</span>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-col items-center gap-3">
          <CtaButton href={CHECKOUT_URL}>Sí, quiero este sistema para mí · $5</CtaButton>
          <p className="text-xs" style={{ color: "#757575" }}>
            Acceso inmediato · Garantía 7 días sin preguntas
          </p>
        </div>
      </Reveal>
    </section>
  );
}

/* =========================== 8. 3 STEPS =========================== */
function ThreeSteps() {
  const steps = [
    {
      n: "01",
      t: "Radiografía de tu dinero",
      d: "Por fin sabrás a dónde se va cada sol que ganas. El 73% de personas no puede responder eso. Cuando lo descubras, el cambio es inmediato.",
    },
    {
      n: "02",
      t: "Activa el modo ahorro sin sacrificarte",
      d: "Aprenderás qué cortar primero — lo que menos duele y más ahorra. No dejar de vivir bien. Vivir mejor con lo mismo que ya tienes.",
    },
    {
      n: "03",
      t: "Construye tu escudo financiero",
      d: "Crea tu fondo de emergencia desde cero. Aunque empieces ahorrando solo S/ 20 a la semana, la matemática trabaja a tu favor.",
    },
  ];
  return (
    <section className="py-20 md:py-28" style={{ background: "#0A0F0A" }}>
      <Reveal className="mx-auto max-w-5xl px-6">
        <div className="text-center mb-12">
          <p
            className="font-display font-bold text-xs uppercase tracking-[0.2em]"
            style={{ color: "#00C853" }}
          >
            Cómo funciona
          </p>
          <h2
            className="mt-3 font-display font-extrabold"
            style={{
              color: "#F5F5F5",
              fontSize: "clamp(1.875rem, 5vw, 2.5rem)",
              letterSpacing: "-0.02em",
              lineHeight: 1.1,
            }}
          >
            MODO SOBREVIVIR 2026<br />
            FUNCIONA EN 3 PASOS SIMPLES
          </h2>
          <p className="mt-4" style={{ color: "#B0B0B0" }}>
            Activa tu sistema financiero personal en menos de una semana
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {steps.map((s) => (
            <div
              key={s.n}
              className="rounded-2xl p-7"
              style={{
                background: "#111811",
                borderTop: "3px solid #00C853",
                boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
              }}
            >
              <div
                className="font-display font-black"
                style={{ color: "#00E676", fontSize: "2.5rem", lineHeight: 1 }}
              >
                {s.n}
              </div>
              <h3
                className="mt-4 font-display font-bold text-lg"
                style={{ color: "#F5F5F5" }}
              >
                {s.t}
              </h3>
              <p className="mt-3 text-sm leading-relaxed" style={{ color: "#B0B0B0" }}>
                {s.d}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center gap-3">
          <CtaButton href={CHECKOUT_URL}>Quiero aprender el método</CtaButton>
          <p className="text-sm" style={{ color: "#B0B0B0" }}>
            De <span className="line-through">$65 USD</span> por apenas{" "}
            <strong style={{ color: "#00E676" }}>$5 USD / S/ 19</strong>
          </p>
        </div>
      </Reveal>
    </section>
  );
}

/* =========================== 9. MODULES =========================== */
function Modules() {
  const mods = [
    {
      n: "01",
      t: "EL RESET FINANCIERO",
      sub: '"La verdad: no eres pobre… estás desorganizado"',
      d: "Descubre qué destruye tu dinero cada mes. Un test, un diagnóstico, un mapa de gastos real. Sin excusas.",
    },
    {
      n: "02",
      t: "SISTEMA ANTI-GASTOS IMPULSIVOS",
      sub: '"Cómo dejar de comprar cosas inútiles"',
      d: "Frena el impulso antes de que tu billetera lo sienta. Sin prohibirte nada. Sin culpa. Solo control real.",
    },
    {
      n: "03",
      t: "PRESUPUESTO SIMPLE PARA GENTE NORMAL",
      sub: '"El presupuesto que NO da flojera"',
      d: "Maneja tu plata en 10 minutos por semana. Sin Excel, sin estrés. El único método que sí se mantiene.",
    },
    {
      n: "04",
      t: "SOBREVIVIR A FIN DE MES",
      sub: '"Qué hacer cuando el dinero ya no alcanza"',
      d: "Corta lo correcto, paga lo urgente y rompe el ciclo quincena → gastar → sufrir. Estrategias para cuando no queda nada.",
    },
    {
      n: "05",
      t: "AHORRAR AUNQUE GANES POCO",
      sub: '"Sí puedes ahorrar aunque creas que no"',
      d: "Micro ahorro, redondeo automático, guardar sin sentirlo. El ingreso no es el problema — el sistema sí.",
    },
    {
      n: "06",
      t: "DEUDAS Y ANSIEDAD FINANCIERA",
      sub: '"Cómo dejar de sentir culpa por el dinero"',
      d: "Negocia, prioriza y empieza a pagar sin paralizarte. Menos estrés, más claridad, una deuda menos cada mes.",
    },
    {
      n: "07",
      t: "PLAN 2026: DINERO MÁS INTELIGENTE",
      sub: '"Cómo dejar de sobrevivir y empezar a avanzar"',
      d: "Fondo de emergencia, metas reales y tus primeros ingresos extra. El paso de sobrevivir a construir empieza exactamente aquí.",
    },
  ];
  return (
    <section className="py-20 md:py-28" style={{ background: "#F7F8F5" }}>
      <Reveal className="mx-auto max-w-5xl px-6">
        <div className="text-center mb-12 max-w-2xl mx-auto">
          <p
            className="font-display font-bold text-xs uppercase tracking-[0.2em]"
            style={{ color: "#00C853" }}
          >
            Qué hay adentro
          </p>
          <h2
            className="mt-3 font-display font-extrabold"
            style={{
              color: "#1A1A1A",
              fontSize: "clamp(1.875rem, 5vw, 2.25rem)",
              letterSpacing: "-0.02em",
            }}
          >
            7 módulos. Todo práctico. Cero relleno.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {mods.map((m) => (
            <article
              key={m.n}
              className="rounded-xl p-6 transition-all hover:-translate-y-0.5"
              style={{
                background: "#FFFFFF",
                borderLeft: "4px solid #00C853",
                boxShadow: "0 4px 12px rgba(0,0,0,0.04)",
              }}
            >
              <p
                className="font-display font-bold text-xs uppercase tracking-wider mb-2"
                style={{ color: "#00C853" }}
              >
                Módulo {m.n}
              </p>
              <h3
                className="font-display font-bold text-lg"
                style={{ color: "#1A1A1A" }}
              >
                {m.t}
              </h3>
              <p
                className="mt-2 font-display font-semibold text-sm italic"
                style={{ color: "#1A1A1A" }}
              >
                {m.sub}
              </p>
              <p className="mt-3 text-sm leading-relaxed" style={{ color: "#757575" }}>
                → {m.d}
              </p>
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

/* =========================== 10. BONUSES =========================== */
function Bonuses() {
  const bonuses = [
    {
      n: "#1",
      t: "Comidas Baratas Que Sí Llenan",
      v: "$19 USD / S/ 71",
      d: "La comida es el gasto que más se sale de control.",
      bullets: [
        "Ideas low budget para comer bien toda la semana",
        "Guía de compra inteligente en mercado y supermercado",
        "Cómo eliminar el delivery excesivo sin sufrirlo",
      ],
    },
    {
      n: "#2",
      t: "Apps Gratis Que Te Salvan Dinero",
      v: "$15 USD / S/ 56",
      d: "Las apps que realmente funcionan en Perú:",
      bullets: [
        "Cashback real (dinero de vuelta en tus compras)",
        "Control de gastos automático sin esfuerzo",
        "Descuentos y cupones que sí existen en tu país",
      ],
    },
    {
      n: "#3",
      t: "Modo Detox Financiero: 7 Días",
      v: "$27 USD / S/ 101",
      d: "Un reto de 7 días para resetear tu relación con el dinero.",
      bullets: [
        "Un reto diario, simple y accionable",
        "Puedes hacerlo con pareja, amigo o familiar",
        "Al terminar tendrás el hábito más importante de tu vida",
      ],
    },
  ];
  return (
    <section className="py-20 md:py-28" style={{ background: "#0A0F0A" }}>
      <Reveal className="mx-auto max-w-5xl px-6">
        <div className="text-center mb-12">
          <p
            className="font-display font-bold text-xs uppercase tracking-[0.2em]"
            style={{ color: "#FFD600" }}
          >
            Bonos incluidos · Valor total S/ 230
          </p>
          <h2
            className="mt-3 font-display font-extrabold"
            style={{
              color: "#F5F5F5",
              fontSize: "clamp(1.875rem, 5vw, 2.25rem)",
              letterSpacing: "-0.02em",
              lineHeight: 1.15,
            }}
          >
            Tres regalos que ya valen<br />más que el precio
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {bonuses.map((b) => (
            <div
              key={b.n}
              className="rounded-2xl p-6"
              style={{
                background: "#111811",
                border: "1.5px solid #FFD600",
              }}
            >
              <span
                className="inline-block rounded-full px-3 py-1 font-display font-bold text-xs"
                style={{ background: "#FFD600", color: "#0A0F0A" }}
              >
                BONO {b.n}
              </span>
              <h3
                className="mt-4 font-display font-bold text-lg"
                style={{ color: "#F5F5F5" }}
              >
                {b.t}
              </h3>
              <p className="mt-2 text-sm" style={{ color: "#B0B0B0" }}>
                Valor: <span style={{ color: "#FFD600" }}>{b.v}</span> —{" "}
                <strong style={{ color: "#00E676" }}>HOY GRATIS</strong>
              </p>
              <p className="mt-3 text-sm" style={{ color: "#D1D5DB" }}>
                {b.d}
              </p>
              <ul className="mt-4 space-y-2">
                {b.bullets.map((bl) => (
                  <li key={bl} className="flex gap-2 text-sm" style={{ color: "#D1D5DB" }}>
                    <span style={{ color: "#00C853" }}>✓</span>
                    <span>{bl}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Value summary */}
        <div
          className="mt-12 mx-auto max-w-xl rounded-2xl p-6 sm:p-8"
          style={{ background: "#1A2E1A", border: "1px solid #00C853" }}
        >
          <p
            className="font-display font-bold text-sm uppercase tracking-wider mb-4"
            style={{ color: "#00E676" }}
          >
            📦 Lo que te llevas hoy:
          </p>
          <ul
            className="space-y-2 font-mono text-[13px] sm:text-sm"
            style={{ color: "#D1D5DB" }}
          >
            <li className="flex justify-between gap-3">
              <span>✅ Ebook MODO SOBREVIVIR 2026</span>
              <span className="whitespace-nowrap">$65 / S/ 245</span>
            </li>
            <li className="flex justify-between gap-3">
              <span>✅ Bono #1: Comidas Baratas</span>
              <span className="whitespace-nowrap">$19 / S/ 71</span>
            </li>
            <li className="flex justify-between gap-3">
              <span>✅ Bono #2: Apps Gratis</span>
              <span className="whitespace-nowrap">$15 / S/ 56</span>
            </li>
            <li className="flex justify-between gap-3">
              <span>✅ Bono #3: Detox 7 Días</span>
              <span className="whitespace-nowrap">$27 / S/ 101</span>
            </li>
          </ul>
          <div
            className="mt-4 pt-4 border-t flex justify-between font-display font-bold text-sm sm:text-base"
            style={{ borderColor: "rgba(0,200,83,0.3)", color: "#F5F5F5" }}
          >
            <span>VALOR TOTAL:</span>
            <span>$126 USD / S/ 473</span>
          </div>
          <div
            className="mt-2 flex justify-between font-display font-extrabold text-lg sm:text-xl"
            style={{ color: "#00E676" }}
          >
            <span>PRECIO HOY:</span>
            <span>$5 USD / S/ 19</span>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center gap-3">
          <CtaButton href={CHECKOUT_URL}>SÍ QUIERO TODO POR $5 USD / S/ 19</CtaButton>
          <p className="text-sm" style={{ color: "#B0B0B0" }}>
            De S/ 473 en valor total por apenas S/ 19
          </p>
        </div>
      </Reveal>
    </section>
  );
}

/* =========================== 11. TESTIMONIALS =========================== */
function Testimonials() {
  const items = [
    {
      q: "Pensé que era otro PDF más, pero las herramientas de Google Sheets me cambiaron la vida. Por primera vez en 3 años veo claramente adónde va mi dinero. Llevo 23 días sin compras impulsivas y ahorré $180 este mes.",
      a: "Ana M., 31 años",
    },
    {
      q: "Lo que más me gustó es que no me prohíbe nada. Sigo saliendo con amigos, pero ahora sé cuándo puedo y cuándo no. El módulo de ansiedad financiera me cambió: antes sufría cada vez que veía mi cuenta, hoy la reviso sin miedo.",
      a: "Carlos R., 28 años",
    },
    {
      q: "Trabajo en finanzas y mi dinero personal era un desastre — la ironía total. El sistema es súper visual y práctico. En 3 semanas organicé todo y ya tengo mi primer fondo de emergencia de $300.",
      a: "María José, 35 años",
    },
    {
      q: "El bonus de apps me ahorró como $50 el primer mes. Y el detox financiero lo hice con mi novia, fue divertido y nos ayudó a los dos. Nada de teoría que no sirve, puro contenido real.",
      a: "Roberto P., 29 años",
    },
    {
      q: "Honestamente pensé que con mi sueldo de profesora no iba a poder ahorrar nada. Los micro-retos funcionan increíble. El de $1 diario parece tonto pero en 2 meses ya tengo $78 guardados sin sentirlo.",
      a: "Fernanda L., 26 años",
    },
  ];
  return (
    <section className="py-20 md:py-28" style={{ background: "#FFFFFF" }}>
      <Reveal className="mx-auto max-w-6xl px-6">
        <h2
          className="font-display font-bold text-center mb-12"
          style={{
            color: "#1A1A1A",
            fontSize: "clamp(1.75rem, 5vw, 2.25rem)",
            letterSpacing: "-0.02em",
          }}
        >
          Lo que dice la gente que ya está adentro
        </h2>

        <div className="grid md:grid-cols-3 gap-5">
          {items.map((it, i) => (
            <figure
              key={i}
              className={`rounded-2xl p-6 ${i >= 3 ? "md:col-span-3 md:max-w-md md:mx-auto" : ""}`}
              style={{
                background: "#FFFFFF",
                borderTop: "3px solid #00C853",
                boxShadow: "0 6px 20px rgba(0,0,0,0.06)",
                border: "1px solid #E0E0E0",
                borderTopWidth: 3,
                borderTopColor: "#00C853",
              }}
            >
              <div className="mb-3" style={{ color: "#FFD600" }} aria-label="5 estrellas">
                ★★★★★
              </div>
              <blockquote
                className="text-[15px] leading-relaxed italic"
                style={{ color: "#1A1A1A" }}
              >
                "{it.q}"
              </blockquote>
              <figcaption
                className="mt-4 font-display font-semibold text-sm"
                style={{ color: "#757575" }}
              >
                — {it.a}
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center gap-3">
          <CtaButton href={CHECKOUT_URL}>Quiero resultados como estos</CtaButton>
          <p className="text-sm text-center" style={{ color: "#757575" }}>
            Únete a más de 2,847 personas que ya recuperaron el control de su dinero.
          </p>
        </div>
      </Reveal>
    </section>
  );
}

/* =========================== 12. FAQ =========================== */
function Faq() {
  const items = [
    {
      q: "¿Esto funciona si gano muy poco?",
      a: "Especialmente si ganas poco. El método está diseñado para ingresos variables y ajustados. Funciona desde cualquier punto de partida — lo importante es el sistema, no el monto.",
    },
    {
      q: "¿Necesito conocimientos previos de finanzas?",
      a: "Cero. Está escrito para alguien que nunca ha leído un libro de finanzas. Si puedes leer esto, puedes aplicar el método. Sin tecnicismos, sin fórmulas, sin economía universitaria.",
    },
    {
      q: "¿Funciona para ingresos variables (freelancers, ventas)?",
      a: "Sí. El Módulo 3 tiene una sección específica para presupuesto con ingresos que no son fijos. Es uno de los más valorados por independientes y emprendedores.",
    },
    {
      q: "¿Las herramientas funcionan en cualquier país de Latinoamérica?",
      a: "Sí. Los principios son universales y los ejemplos están adaptados a la realidad latinoamericana: Perú, México, Colombia, Argentina, Chile, Ecuador y más.",
    },
    {
      q: "¿Cuánto tiempo necesito dedicarle?",
      a: "30 minutos al día es suficiente para completar un módulo. Son 7 módulos, o sea, una semana si vas un módulo por día. Pero el acceso es de por vida, así que puedes ir a tu ritmo.",
    },
    {
      q: "¿Es solo teoría o tiene herramientas prácticas?",
      a: "Todo práctico. Cada módulo incluye plantillas, ejercicios o herramientas listas para usar. Nada que no puedas aplicar el mismo día que lo lees.",
    },
    {
      q: "¿Y si ya intenté otros métodos y no funcionaron?",
      a: "La mayoría de métodos fallan porque ignoran la parte emocional del dinero. Este sistema empieza exactamente ahí — en entender por qué gastas como gastas, antes de intentar cambiarlo. Es la diferencia entre dieta y estilo de vida.",
    },
  ];
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="py-20 md:py-28" style={{ background: "#F7F8F5" }}>
      <Reveal className="mx-auto max-w-3xl px-6">
        <h2
          className="font-display font-bold text-center mb-10"
          style={{
            color: "#1A1A1A",
            fontSize: "clamp(1.75rem, 5vw, 2.25rem)",
            letterSpacing: "-0.02em",
          }}
        >
          Preguntas frecuentes
        </h2>

        <div
          className="rounded-2xl overflow-hidden"
          style={{ background: "#FFFFFF", border: "1px solid #E0E0E0" }}
        >
          {items.map((it, i) => {
            const isOpen = open === i;
            return (
              <div
                key={i}
                style={{ borderBottom: i < items.length - 1 ? "1px solid #E0E0E0" : "none" }}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-5 text-left transition-colors hover:bg-black/[0.02]"
                >
                  <span
                    className="font-display font-semibold text-base"
                    style={{ color: "#1A1A1A" }}
                  >
                    {it.q}
                  </span>
                  <span
                    aria-hidden
                    className="flex-shrink-0 inline-flex h-6 w-6 items-center justify-center rounded-full transition-transform duration-300"
                    style={{
                      background: "#00C853",
                      color: "#FFFFFF",
                      transform: isOpen ? "rotate(180deg)" : "rotate(0)",
                    }}
                  >
                    ▼
                  </span>
                </button>
                <div
                  style={{
                    maxHeight: isOpen ? "500px" : "0",
                    opacity: isOpen ? 1 : 0,
                    overflow: "hidden",
                    transition: "max-height 300ms ease, opacity 300ms ease",
                  }}
                >
                  <p
                    className="px-5 sm:px-6 pb-5 text-[15px] leading-relaxed"
                    style={{ color: "#757575" }}
                  >
                    {it.a}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}

/* =========================== 13. PRICING =========================== */
function Pricing() {
  return (
    <section className="py-20 md:py-28" style={{ background: "#FFFFFF" }}>
      <Reveal className="mx-auto max-w-xl px-6">
        <div
          className="rounded-3xl p-8 sm:p-10 text-center"
          style={{
            background: "#FFFFFF",
            boxShadow: "0 20px 60px rgba(0,0,0,0.12)",
            border: "1px solid #E0E0E0",
          }}
        >
          <p
            className="font-display font-bold text-xs uppercase tracking-[0.2em]"
            style={{ color: "#FF1744" }}
          >
            Oferta de lanzamiento
          </p>
          <h2
            className="mt-3 font-display font-extrabold"
            style={{
              color: "#1A1A1A",
              fontSize: "clamp(1.875rem, 5vw, 2.25rem)",
              letterSpacing: "-0.02em",
            }}
          >
            La inversión
          </h2>

          <div
            className="mt-6 text-left text-base leading-relaxed space-y-3"
            style={{ color: "#1A1A1A" }}
          >
            <p>
              Otros cursos de finanzas cobran entre <strong>$200 y $500</strong>. Y sí, el
              contenido de este sistema vale ese precio.
            </p>
            <p>
              Pero sé que si necesitas organizar tu dinero, probablemente no tienes $300
              "extra" tirados por ahí.
            </p>
          </div>

          <div className="mt-8">
            <p
              className="line-through font-display font-semibold text-lg"
              style={{ color: "#757575" }}
            >
              $65 USD / S/ 245
            </p>
            <p
              className="font-display font-black mt-2"
              style={{
                color: "#1A1A1A",
                fontSize: "clamp(3rem, 12vw, 4.5rem)",
                lineHeight: 1,
              }}
            >
              $5 USD <span className="text-3xl sm:text-4xl" style={{ color: "#00E676" }}>/ S/ 19</span>
            </p>
            <p className="mt-3 text-sm" style={{ color: "#757575" }}>
              Menos de lo que cuesta un almuerzo en Lima.
            </p>
          </div>

          <div className="mt-8">
            <CtaButton href={CHECKOUT_URL} className="w-full">
              Acceso inmediato por $5 USD / S/ 19
            </CtaButton>
            <p className="mt-3 text-xs" style={{ color: "#757575" }}>
              Pago único · Garantía 7 días · Acceso de por vida
            </p>
          </div>

          <div
            className="mt-6 rounded-lg p-4 text-left text-sm"
            style={{
              background: "#FFF8F0",
              border: "1px solid #FF9800",
              color: "#1A1A1A",
            }}
          >
            ⚠️ <strong>Precio temporal:</strong> este precio de lanzamiento es solo mientras
            valido el sistema con los primeros usuarios. Una vez que complete esta etapa, el
            precio sube a $35 USD y no baja.
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* =========================== 14. GUARANTEE =========================== */
function Guarantee() {
  return (
    <section className="py-20 md:py-28" style={{ background: "#F7F8F5" }}>
      <Reveal className="mx-auto max-w-2xl px-6">
        <div
          className="rounded-3xl p-8 sm:p-10 text-center"
          style={{
            background: "#FFFFFF",
            boxShadow: "0 10px 40px rgba(0,0,0,0.08)",
            border: "1px solid #E0E0E0",
          }}
        >
          <div
            className="mx-auto flex h-32 w-32 items-center justify-center rounded-full text-center"
            style={{
              background: "#00C853",
              color: "#FFFFFF",
              boxShadow: "0 8px 24px rgba(0,200,83,0.35)",
            }}
          >
            <div>
              <div className="font-display font-extrabold text-[10px] uppercase tracking-widest">
                Garantía
              </div>
              <div className="font-display font-black text-base leading-tight mt-1">
                Tranquilidad<br />Total
              </div>
              <div className="font-display font-bold text-xs mt-1">7 DÍAS</div>
            </div>
          </div>

          <h2
            className="mt-6 font-display font-bold text-xl sm:text-2xl"
            style={{ color: "#1A1A1A", letterSpacing: "-0.02em" }}
          >
            Garantía "Tranquilidad Total" — 7 días
          </h2>
          <div
            className="mt-4 space-y-3 text-base leading-relaxed text-left"
            style={{ color: "#1A1A1A" }}
          >
            <p>
              Prueba todo el sistema completo durante 7 días. Si no ves claridad en tus
              gastos, no sientes que funciona para ti, o simplemente no es lo que esperabas
              — escríbeme y te devuelvo el 100% de tu dinero.
            </p>
            <p>
              Sin preguntas. Sin trámites. Solo escribe <strong>"reembolso"</strong> y te
              proceso el pago ese mismo día.
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* =========================== 15. FINAL CTA =========================== */
function FinalCta() {
  const noMas = [
    "Estrés cada fin de mes",
    '"¿En qué gasté tanto?"',
    "Compras que después lamentas",
    "Ansiedad cada vez que abres tu banco",
    "Vivir al día sin saber por qué",
  ];
  const momento = [
    "Claridad total sobre tu dinero",
    "Control emocional real",
    "Un sistema que corre en piloto automático",
    "Tranquilidad financiera — por primera vez en años",
    "Herramientas que sí vas a usar",
  ];
  return (
    <section className="py-20 md:py-28" style={{ background: "#0A0F0A" }}>
      <Reveal className="mx-auto max-w-4xl px-6 text-center">
        <h2
          className="font-display font-black"
          style={{
            color: "#F5F5F5",
            fontSize: "clamp(2rem, 6vw, 2.75rem)",
            letterSpacing: "-0.02em",
            lineHeight: 1.1,
          }}
        >
          ¿Listo para dejar el<br />caos financiero atrás?
        </h2>
        <p
          className="mt-6 mx-auto max-w-xl text-base sm:text-lg leading-relaxed"
          style={{ color: "#B0B0B0" }}
        >
          Si llegaste hasta aquí, es porque realmente quieres cambiar tu situación
          financiera. Y eso ya te pone por delante del 80% de la gente.
        </p>

        <div className="mt-10 grid sm:grid-cols-2 gap-4 text-left">
          <div
            className="rounded-2xl p-6"
            style={{
              background: "rgba(255,61,0,0.1)",
              border: "1px solid #FF3D00",
            }}
          >
            <p
              className="font-display font-bold text-xs uppercase tracking-[0.2em] mb-4"
              style={{ color: "#FF3D00" }}
            >
              Ya no más
            </p>
            <ul className="space-y-2.5">
              {noMas.map((t) => (
                <li key={t} className="flex gap-2 text-sm" style={{ color: "#F5F5F5" }}>
                  <span style={{ color: "#FF3D00" }}>✗</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            className="rounded-2xl p-6"
            style={{
              background: "rgba(0,200,83,0.1)",
              border: "1px solid #00C853",
            }}
          >
            <p
              className="font-display font-bold text-xs uppercase tracking-[0.2em] mb-4"
              style={{ color: "#00C853" }}
            >
              Es momento de tener
            </p>
            <ul className="space-y-2.5">
              {momento.map((t) => (
                <li key={t} className="flex gap-2 text-sm" style={{ color: "#F5F5F5" }}>
                  <span style={{ color: "#00C853" }}>✓</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p
          className="mt-10 mx-auto max-w-xl text-base leading-relaxed"
          style={{ color: "#D1D5DB" }}
        >
          Puedes seguir esperando que mágicamente se solucione... o puedes invertir{" "}
          <strong style={{ color: "#00E676" }}>$5</strong> en el sistema que ya ayudó a{" "}
          <strong style={{ color: "#F5F5F5" }}>2,847 personas</strong> a salir del caos.
        </p>

        <div className="mt-8 flex flex-col items-center gap-4">
          <CtaButton href={CHECKOUT_URL} pulse className="text-base sm:text-lg">
            Quiero acceso inmediato · $5 USD / S/ 19
          </CtaButton>
          <p className="text-xs sm:text-sm text-center" style={{ color: "#9CA3AF" }}>
            Acceso inmediato después del pago · Garantía 7 días sin preguntas · Solo $5 USD
          </p>
          <p
            className="font-display font-bold text-sm"
            style={{ color: "#00E676" }}
          >
            ⏰ Precio de lanzamiento: $5 USD / S/ 19
          </p>
        </div>
      </Reveal>
    </section>
  );
}

/* =========================== FOOTER =========================== */
function Footer() {
  return (
    <footer className="py-12 px-6" style={{ background: "#050A05", color: "#B0B0B0" }}>
      <div className="mx-auto max-w-3xl text-center space-y-5">
        <p
          className="font-display font-extrabold text-xl tracking-tight"
          style={{ color: "#F5F5F5" }}
        >
          MODO SOBREVIVIR 2026
        </p>
        <p className="text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
          Los resultados individuales pueden variar. Este ebook provee educación financiera
          general, no asesoría financiera profesional.
        </p>
        <div className="flex justify-center gap-4 text-xs sm:text-sm flex-wrap">
          <a href="#" className="hover:text-white transition-colors">
            Política de privacidad
          </a>
          <span className="opacity-30">·</span>
          <a href="#" className="hover:text-white transition-colors">
            Términos y condiciones
          </a>
        </div>
        <p className="text-xs opacity-70">
          © 2026 MODO SOBREVIVIR — Todos los derechos reservados
        </p>
      </div>
    </footer>
  );
}
