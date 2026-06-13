import { useEffect, useRef, useState, type ReactNode } from "react";
import heroMockup from "@/assets/hero-mockup.png";
import billeteraComparaciones from "@/assets/billetera-comparaciones.png";
import bono1Img from "@/assets/bono-1-comidas.webp";
import bono2Img from "@/assets/bono-2-apps.webp";
import bono3Img from "@/assets/bono-3-detox.webp";
import testimonialAna from "@/assets/testimonial-ana.webp.asset.json";
import testimonialCarlos from "@/assets/testimonial-carlos.webp.asset.json";
import testimonialMariaJose from "@/assets/testimonial-maria-jose.webp.asset.json";
import testimonialRoberto from "@/assets/testimonial-roberto.webp.asset.json";
import testimonialFernanda from "@/assets/testimonial-fernanda.webp.asset.json";

/* =========================================================================
   MODO SOBREVIVIR 2026 — Landing
   Paleta (5 roles, exacta):
   Principal #2196F3 · Secundario #4CAF50 · Fondo #F5F5F5
   Texto #212121 · Acento #E53935 · Bonos suave #E8F5E9
   ========================================================================= */

const CHECKOUT_URL = "https://pay.hotmart.com/I106177202G?checkoutMode=10";

const C = {
  primary: "#2196F3",
  secondary: "#4CAF50",
  bg: "#F5F5F5",
  text: "#212121",
  accent: "#E53935",
  bonusSoft: "#E8F5E9",
  white: "#FFFFFF",
  border: "#E0E0E0",
};

/* ---------------------------- helpers ---------------------------- */
function scrollToPrecio(e?: React.MouseEvent) {
  e?.preventDefault();
  const el = document.getElementById("precio-hero");
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}


function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [v, setV] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const o = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setV(true);
          o.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    o.observe(el);
    return () => o.disconnect();
  }, []);
  return { ref, v };
}

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const { ref, v } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: v ? 1 : 0,
        transform: v ? "translateY(0)" : "translateY(30px)",
        transition: "opacity .7s ease-out, transform .7s cubic-bezier(.2,.8,.2,1)",
      }}
    >
      {children}
    </div>
  );
}

/* ----------------------------- CTA ----------------------------- */
function Cta({
  children,
  pulse = false,
  full = false,
  anchor = false,
  className = "",
}: {
  children: ReactNode;
  pulse?: boolean;
  full?: boolean;
  anchor?: boolean;
  className?: string;
}) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const label = typeof children === "string" ? children : "CTA";
    if (typeof window !== "undefined" && (window as any).fbq) {
      (window as any).fbq("track", "Lead", { content_name: label });
      if (!anchor) {
        (window as any).fbq("track", "InitiateCheckout", {
          content_name: label,
          value: 5,
          currency: "USD",
        });
      }
    }
    if (anchor) scrollToPrecio(e);
  };
  return (
    <a
      href={anchor ? "#precio-hero" : CHECKOUT_URL}
      onClick={handleClick}
      rel={anchor ? undefined : "noopener noreferrer"}
      className={`inline-flex items-center justify-center gap-2 rounded-lg font-body font-semibold text-white px-8 py-4 text-base sm:text-[17px] transition-all duration-200 hover:scale-[1.03] text-center leading-tight tracking-normal ${
        full ? "w-full" : ""
      } ${className}`}
      style={{
        background: C.secondary,
        boxShadow: "0 6px 18px rgba(76,175,80,0.30)",
        animation: pulse
          ? "cta-attention 3s ease-in-out infinite, cta-pulse 2s ease-in-out infinite"
          : "cta-attention 3s ease-in-out infinite",
      }}
      onMouseEnter={(e) =>
        (e.currentTarget.style.boxShadow = "0 8px 24px rgba(229,57,53,0.35)")
      }
      onMouseLeave={(e) =>
        (e.currentTarget.style.boxShadow = "0 6px 18px rgba(76,175,80,0.30)")
      }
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
      style={{ background: C.bg, color: C.text }}
    >
      <StickyBar />
      <div className="h-11 sm:h-10" aria-hidden />
      <Hero />
      <Pain />
      <Stats />
      <Agitation />
      <Authority />
      <Positioning />
      <ThreeSteps />
      <Modules />
      <Testimonials />
      <Bonuses />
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
      style={{ background: C.accent }}
    >
      <div className="mx-auto max-w-6xl px-3 sm:px-5 py-2 flex items-center justify-center gap-3">
        <p className="text-[13px] sm:text-sm font-medium leading-tight text-center">
          De <span className="line-through opacity-80">$65 USD</span> por apenas{" "}
          <span className="font-bold">$5 USD</span>
          <span className="hidden sm:inline opacity-90"> · (expira en breve)</span>
        </p>
      </div>
    </div>
  );
}

/* =========================== 2. HERO =========================== */
function Hero() {
  const bullets = [
    "Implementable este mismo fin de semana",
    "Sin fórmulas complicadas ni hojas de Excel",
    "Funciona aunque ganes poco o tengas ingresos variables",
    "Solo 30 minutos al día para ver los primeros resultados",
  ];
  return (
    <section
      className="py-16 md:py-20"
      style={{ background: C.primary, color: C.white }}
    >
      <div className="mx-auto max-w-4xl px-5 text-center">
        <h1
          className="font-display font-bold whitespace-pre-line"
          style={{
            fontSize: "clamp(1.5rem, 4.2vw, 2.25rem)",
            lineHeight: 1.15,
            letterSpacing: "-0.01em",
          }}
        >
          Deja de preocuparte por hacia dónde va tu dinero{"\n"}y aprende a controlarlo aunque ganes poco
        </h1>

        <p
          className="mx-auto mt-6 max-w-xl text-[17px] sm:text-lg leading-relaxed italic font-medium px-4 py-2.5 rounded-lg"
          style={{ 
            color: "rgba(255,255,255,0.95)",
            background: "rgba(255,255,255,0.08)",
            border: "1px solid rgba(255,255,255,0.15)"
          }}
        >
          Un método simple para organizar lo que ganas, controlar en qué lo gastas y
          empezar a ahorrar sin necesitar ganar más.
        </p>

        <div className="mt-8">
          <img
            src={heroMockup}
            alt="MODO SOBREVIVIR 2026"
            className="mx-auto w-full max-w-sm rounded-2xl shadow-2xl"
            loading="eager"
          />
        </div>

        <ul className="mt-8 grid gap-2.5 max-w-md mx-auto text-left">
          {bullets.map((t) => (
            <li key={t} className="flex items-start gap-3 text-[15px]">
              <span
                className="mt-0.5 flex-shrink-0 inline-flex h-5 w-5 items-center justify-center rounded-full font-bold text-[12px] text-white"
                style={{ background: C.accent }}
              >
                ✓
              </span>
              <span>{t}</span>
            </li>
          ))}
        </ul>

        {/* CTA principal */}
        <div className="mt-12 mx-auto max-w-md">
          <Cta full anchor>Sí, quiero ahorrar todos los meses</Cta>
        </div>
      </div>
    </section>
  );
}

/* =========================== 3. PAIN =========================== */
function Pain() {
  return (
    <section className="py-20 md:py-24" style={{ background: C.bg }}>
      <Reveal className="mx-auto max-w-2xl px-6 text-center">
        <h2
          className="font-display font-bold text-3xl md:text-4xl mb-10"
          style={{ color: C.primary, letterSpacing: "-0.02em" }}
        >
          ¿Te suena familiar esto?
        </h2>
        <div className="space-y-5 text-left text-[17px] leading-relaxed" style={{ color: C.text }}>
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
          className="mt-10 font-display font-bold text-center"
          style={{ color: C.text, fontSize: "clamp(1.5rem, 4vw, 1.75rem)", letterSpacing: "-0.02em" }}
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
    <section className="py-20 md:py-24" style={{ background: C.white }}>
      <Reveal className="mx-auto max-w-5xl px-6">
        <div className="mx-auto max-w-2xl text-center mb-12">
          <h2
            className="font-display font-bold text-2xl md:text-3xl"
            style={{ color: C.primary, letterSpacing: "-0.02em" }}
          >
            La verdad que nadie te dice sobre el dinero en Latinoamérica
          </h2>
          <p className="mt-5 text-base md:text-[17px]" style={{ color: C.text }}>
            Según el último estudio de CAF (Banco de Desarrollo de América Latina), el{" "}
            <strong>78% de los adultos</strong> en la región vive con estrés financiero
            constante.
          </p>
          <p className="mt-3 text-base md:text-[17px]" style={{ color: C.text }}>
            No porque ganen poco necesariamente. Porque{" "}
            <strong>nadie nos enseñó a manejar el dinero emocionalmente.</strong>
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s) => (
            <div
              key={s.n}
              className="rounded-xl p-5 sm:p-6"
              style={{ background: C.white, border: `1px solid ${C.border}` }}
            >
              <div
                className="font-display font-extrabold"
                style={{ color: C.primary, fontSize: "clamp(2.25rem, 6vw, 3rem)", lineHeight: 1 }}
              >
                {s.n}
              </div>
              <p className="mt-3 text-sm leading-relaxed" style={{ color: C.text }}>
                {s.t}
              </p>
            </div>
          ))}
        </div>

        <p
          className="text-center mt-12 font-display font-semibold text-xl"
          style={{ color: C.text }}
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
    <section className="py-20 md:py-24" style={{ background: C.primary, color: C.white }}>
      <Reveal className="mx-auto max-w-3xl px-6">
        <h2
          className="font-display font-extrabold text-center mb-8"
          style={{ fontSize: "clamp(2rem, 6vw, 2.75rem)", letterSpacing: "-0.02em", lineHeight: 1.1 }}
        >
          El problema no es tu salario.
          <br />
          Es el caos.
        </h2>

        <div className="space-y-5 text-base md:text-lg leading-relaxed" style={{ color: "rgba(255,255,255,0.88)" }}>
          <p>
            ¿Has notado que hay personas que ganan menos que tú y tienen su dinero más
            organizado? ¿Que hay gente con sueldos básicos que logra ahorrar mientras tú,
            que "ganas bien", llegas justo a fin de mes?
          </p>
          <p className="text-white">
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
                <span className="mt-2 h-1.5 w-1.5 rounded-full flex-shrink-0" style={{ background: C.accent }} />
                <span>{i}</span>
              </li>
            ))}
          </ul>

          <p className="pt-6 font-display font-bold text-center text-xl md:text-2xl text-white">
            Por eso necesitas algo diferente.
            <br />
            Necesitas un sistema hecho para nuestra realidad.
          </p>

          <div className="flex justify-center pt-6">
            <img
              src={billeteraComparaciones}
              alt="Caos vs. control de tu dinero"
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
    <section className="py-20 md:py-24" style={{ background: C.white }}>
      <Reveal className="mx-auto max-w-3xl px-6">
        <div
          className="rounded-xl p-8 md:p-12"
          style={{
            background: C.white,
            borderLeft: `4px solid ${C.primary}`,
            boxShadow: "0 2px 16px rgba(33,150,243,0.12)",
          }}
        >
          <p
            className="font-body font-semibold text-xs uppercase"
            style={{ color: C.secondary, letterSpacing: "2px" }}
          >
            SOBRE EL CREADOR
          </p>
          <h2
            className="mt-3 font-display font-bold text-2xl md:text-[28px]"
            style={{ color: C.text, letterSpacing: "-0.02em" }}
          >
            ¿Y quién soy yo para decirte esto?
          </h2>
          <div className="mt-6 space-y-4 text-base leading-relaxed" style={{ color: C.text }}>
            <p>
              Me llamo <strong>Thayson</strong> y en los últimos 8 años ayudé a más de{" "}
              <strong>2,800 personas</strong> a salir del caos financiero.
            </p>
            <p>
              No soy economista con teorías de universidad. Soy alguien que también llegó a
              diciembre sin entender cómo se fue el dinero, que estudió qué funciona de
              verdad en nuestra región, y que armó un sistema que hoy usan miles de personas.
            </p>
            <p>
              Lo que aprendí en ese proceso fue que el problema nunca fue no saber sobre
              finanzas. El problema es que nadie nos enseñó a manejar nuestras emociones con
              el dinero.
            </p>
            <p>
              Por eso creé <strong>MODO SOBREVIVIR 2026</strong>.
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
    <section className="py-20 md:py-24" style={{ background: C.bg }}>
      <Reveal className="mx-auto max-w-3xl px-6">
        <h2
          className="font-display font-bold text-center text-3xl md:text-4xl"
          style={{ color: C.primary, letterSpacing: "-0.02em" }}
        >
          No es otro curso aburrido sobre inversiones que no puedes pagar.
        </h2>
        <p className="mt-5 text-center text-base md:text-lg" style={{ color: C.text }}>
          Es el sistema anti-caos que te ayuda a:
        </p>

        <ul className="mt-10 grid gap-3">
          {items.map((t) => (
            <li
              key={t}
              className="flex items-start gap-3 rounded-lg px-5 py-4"
              style={{ background: C.white, border: `1px solid ${C.border}` }}
            >
              <span
                className="flex-shrink-0 inline-flex h-6 w-6 items-center justify-center rounded-full text-white font-bold text-[13px]"
                style={{ background: C.accent }}
              >
                ✓
              </span>
              <span className="text-[15px] md:text-base" style={{ color: C.text }}>
                {t}
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-12 mx-auto max-w-md">
          <Cta full>Sí, quiero ahorrar todos los meses</Cta>
        </div>
      </Reveal>
    </section>
  );
}

/* =========================== 8. THREE STEPS =========================== */
function ThreeSteps() {
  const steps = [
    {
      n: "01",
      t: "Radiografía de tu dinero",
      d: "Por fin sabrás a dónde se va cada dólar que ganas. El 73% de personas no puede responder eso. Cuando lo descubras, el cambio es inmediato.",
    },
    {
      n: "02",
      t: "Activa el modo ahorro sin sacrificarte",
      d: "Aprenderás qué cortar primero — lo que menos duele y más ahorra. No dejar de vivir bien. Vivir mejor con lo mismo que ya tienes.",
    },
    {
      n: "03",
      t: "Construye tu escudo financiero",
      d: "Crea tu fondo de emergencia desde cero. Aunque empieces ahorrando solo $5 a la semana, la matemática trabaja a tu favor.",
    },
  ];
  return (
    <section className="py-20 md:py-24" style={{ background: C.primary, color: C.white }}>
      <Reveal className="mx-auto max-w-5xl px-6">
        <p
          className="text-center font-body font-semibold text-xs uppercase"
          style={{ color: "rgba(255,255,255,0.70)", letterSpacing: "2px" }}
        >
          CÓMO FUNCIONA
        </p>
        <h2
          className="mt-3 text-center font-display font-extrabold"
          style={{ fontSize: "clamp(2rem, 5vw, 2.5rem)", letterSpacing: "-0.02em" }}
        >
          FUNCIONA EN 3 PASOS SIMPLES
        </h2>
        <p className="mt-3 text-center text-base md:text-lg" style={{ color: "rgba(255,255,255,0.80)" }}>
          Activa tu sistema financiero personal en menos de una semana
        </p>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {steps.map((s) => (
            <div
              key={s.n}
              className="rounded-xl p-7"
              style={{ background: C.white, boxShadow: "0 4px 20px rgba(0,0,0,0.10)" }}
            >
              <div
                className="font-display font-black"
                style={{ color: C.primary, fontSize: 40, lineHeight: 1 }}
              >
                {s.n}
              </div>
              <h3 className="mt-3 font-display font-bold text-lg" style={{ color: C.text }}>
                {s.t}
              </h3>
              <p className="mt-2 text-sm leading-relaxed" style={{ color: C.text }}>
                {s.d}
              </p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

/* =========================== 9. MODULES =========================== */
function Modules() {
  const mods = [
    {
      n: "MÓDULO 01",
      t: "EL RESET FINANCIERO",
      sub: "La verdad: no eres pobre… estás desorganizado",
      d: "Descubre qué destruye tu dinero cada mes. Un test, un diagnóstico, un mapa de gastos real. Sin excusas.",
    },
    {
      n: "MÓDULO 02",
      t: "SISTEMA ANTI-GASTOS IMPULSIVOS",
      sub: "Cómo dejar de comprar cosas inútiles",
      d: "Frena el impulso antes de que tu billetera lo sienta. Sin prohibirte nada. Sin culpa. Solo control real.",
    },
    {
      n: "MÓDULO 03",
      t: "PRESUPUESTO SIMPLE PARA GENTE NORMAL",
      sub: "El presupuesto que NO da flojera",
      d: "Maneja tu plata en 10 minutos por semana. Sin Excel, sin estrés. El único método que sí se mantiene.",
    },
    {
      n: "MÓDULO 04",
      t: "SOBREVIVIR A FIN DE MES",
      sub: "Qué hacer cuando el dinero ya no alcanza",
      d: "Corta lo correcto, paga lo urgente y rompe el ciclo quincena → gastar → sufrir.",
    },
    {
      n: "MÓDULO 05",
      t: "AHORRAR AUNQUE GANES POCO",
      sub: "Sí puedes ahorrar aunque creas que no",
      d: "Micro ahorro, redondeo automático, guardar sin sentirlo. El ingreso no es el problema — el sistema sí.",
    },
    {
      n: "MÓDULO 06",
      t: "DEUDAS Y ANSIEDAD FINANCIERA",
      sub: "Cómo dejar de sentir culpa por el dinero",
      d: "Negocia, prioriza y empieza a pagar sin paralizarte. Menos estrés, más claridad, una deuda menos cada mes.",
    },
    {
      n: "MÓDULO 07",
      t: "PLAN 2026: DINERO MÁS INTELIGENTE",
      sub: "Cómo dejar de sobrevivir y empezar a avanzar",
      d: "Fondo de emergencia, metas reales y tus primeros ingresos extra. El paso de sobrevivir a construir empieza exactamente aquí.",
    },
  ];
  return (
    <section className="py-20 md:py-24" style={{ background: C.bg }}>
      <Reveal className="mx-auto max-w-5xl px-6">
        <p
          className="text-center font-body font-semibold text-xs uppercase"
          style={{ color: C.secondary, letterSpacing: "2px" }}
        >
          QUÉ HAY ADENTRO
        </p>
        <h2
          className="mt-3 text-center font-display font-extrabold"
          style={{ color: C.primary, fontSize: "clamp(2rem, 5vw, 2.25rem)", letterSpacing: "-0.02em" }}
        >
          7 módulos. Todo práctico. Cero relleno.
        </h2>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {mods.map((m) => (
            <div
              key={m.n}
              className="rounded-[10px] p-6"
              style={{
                background: C.white,
                borderLeft: `4px solid ${C.primary}`,
                boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
              }}
            >
              <p
                className="font-body font-semibold text-[11px] uppercase"
                style={{ color: C.secondary, letterSpacing: "1px" }}
              >
                {m.n}
              </p>
              <h3 className="mt-1 font-display font-bold text-base" style={{ color: C.text }}>
                {m.t}
              </h3>
              <p className="mt-1.5 italic text-[13px]" style={{ color: C.primary }}>
                "{m.sub}"
              </p>
              <p className="mt-2 text-[13px] leading-relaxed" style={{ color: C.text }}>
                {m.d}
              </p>
            </div>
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
      n: "BONO #1",
      img: bono1Img,
      t: '"Comidas Baratas Que Sí Llenan"',
      value: "$19 USD",
      intro: "La comida es el gasto que más se sale de control.",
      items: [
        "Ideas low budget para comer bien toda la semana",
        "Guía de compra inteligente en mercado y supermercado",
        "Cómo eliminar el delivery excesivo sin sufrirlo",
      ],
    },
    {
      n: "BONO #2",
      img: bono2Img,
      t: '"Apps Gratis Que Te Salvan Dinero"',
      value: "$15 USD",
      intro: "Las apps que realmente funcionan en Latinoamérica:",
      items: [
        "Cashback real (dinero de vuelta en tus compras)",
        "Control de gastos automático sin esfuerzo",
        "Descuentos y cupones que sí existen en tu país",
      ],
    },
    {
      n: "BONO #3",
      img: bono3Img,
      t: '"Modo Detox Financiero: 7 Días"',
      value: "$27 USD",
      intro: "Un reto de 7 días para resetear tu relación con el dinero.",
      items: [
        "Un reto diario, simple y accionable",
        "Puedes hacerlo con pareja, amigo o familiar",
        "Al terminar tendrás el hábito más importante de tu vida",
      ],
    },
  ];

  return (
    <section className="py-20 md:py-24" style={{ background: C.bonusSoft }}>
      <Reveal className="mx-auto max-w-5xl px-6">
        <p
          className="text-center font-display font-semibold text-xs uppercase"
          style={{ color: C.secondary, letterSpacing: "2px" }}
        >
          BONOS INCLUIDOS · VALOR TOTAL $61 USD
        </p>
        <h2
          className="mt-3 text-center font-display font-extrabold"
          style={{ color: C.text, fontSize: "clamp(2rem, 5vw, 2.25rem)", letterSpacing: "-0.02em" }}
        >
          Tres regalos que ya valen
          <br />
          más que el precio
        </h2>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {bonuses.map((b) => (
            <div
              key={b.n}
              className="rounded-[14px] p-6 flex flex-col"
              style={{
                background: C.white,
                borderTop: `3px solid ${C.secondary}`,
                boxShadow: "0 2px 16px rgba(76,175,80,0.15)",
              }}
            >
              <span
                className="self-start rounded text-white px-2 py-1 text-[11px] uppercase font-body font-semibold"
                style={{ background: C.secondary, letterSpacing: "0.5px" }}
              >
                {b.n}
              </span>
              <div
                className="mt-4 -mx-6 flex items-center justify-center overflow-hidden"
                style={{ background: C.bonusSoft, aspectRatio: "1 / 1" }}
              >
                <img
                  src={b.img}
                  alt={b.t}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain"
                />
              </div>
              <h3 className="mt-4 font-display font-bold text-[17px]" style={{ color: C.text }}>
                {b.t}
              </h3>
              <p className="mt-3 font-display font-bold text-base" style={{ color: C.accent }}>
                Valor: {b.value} →{" "}
                <span style={{ color: C.secondary }}>HOY GRATIS</span>
              </p>
              <p className="mt-3 text-sm" style={{ color: C.text }}>
                {b.intro}
              </p>
              <ul className="mt-3 space-y-2">
                {b.items.map((it) => (
                  <li key={it} className="flex gap-2 text-sm" style={{ color: C.text }}>
                    <span style={{ color: C.accent }}>·</span>
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Caja valor total */}
        <div
          className="mt-12 mx-auto max-w-xl rounded-xl p-6 md:p-8"
          style={{
            background: C.white,
            border: `1px solid ${C.secondary}`,
            borderLeft: `4px solid ${C.secondary}`,
            fontFamily: "ui-monospace, 'JetBrains Mono', monospace",
          }}
        >
          <p className="font-semibold text-sm mb-3" style={{ color: C.text }}>
            LO QUE TE LLEVAS HOY:
          </p>
          <div className="space-y-1.5 text-[13px] md:text-sm" style={{ color: C.text }}>
            <div className="flex justify-between gap-2">
              <span>Ebook MODO SOBREVIVIR 2026</span>
              <span>$65 USD</span>
            </div>
            <div className="flex justify-between gap-2">
              <span>Bono #1: Comidas Baratas</span>
              <span>$19 USD</span>
            </div>
            <div className="flex justify-between gap-2">
              <span>Bono #2: Apps Gratis</span>
              <span>$15 USD</span>
            </div>
            <div className="flex justify-between gap-2">
              <span>Bono #3: Detox Financiero 7 Días</span>
              <span>$27 USD</span>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t" style={{ borderColor: C.border }}>
            <div className="flex justify-between text-sm" style={{ color: C.text }}>
              <span className="font-semibold">VALOR TOTAL:</span>
              <span className="font-semibold">$126 USD</span>
            </div>
            <div
              className="flex justify-between mt-2 font-display font-extrabold text-lg"
              style={{ color: C.primary }}
            >
              <span>PRECIO HOY:</span>
              <span>$5 USD</span>
            </div>
          </div>
        </div>

        {/* Precio + CTA combinado */}
        <div
          id="precio-hero"
          className="mt-10 mx-auto max-w-md rounded-2xl px-6 py-8 text-center"
          style={{ background: C.white, border: `1px solid ${C.border}`, boxShadow: "0 8px 30px rgba(0,0,0,0.06)" }}
        >
          <p className="text-[15px] line-through" style={{ color: "#666" }}>
            Precio normal: $65 USD
          </p>
          <p className="mt-2 text-xs font-body font-semibold uppercase" style={{ color: C.text, letterSpacing: "2px" }}>
            Hoy solo
          </p>
          <p
            className="font-display font-extrabold mt-1"
            style={{ color: C.primary, fontSize: "clamp(3rem, 11vw, 3.75rem)", lineHeight: 1, letterSpacing: "-0.02em" }}
          >
            $5 USD
          </p>
          <p className="mt-3 text-sm" style={{ color: C.text }}>
            Menos de lo que cuesta un café con leche
          </p>

          <div className="mt-6">
            <Cta full>Sí, quiero mi copia ahora</Cta>
          </div>

          <p className="mt-4 text-[12px]" style={{ color: "#666" }}>
            Acceso inmediato · Pago seguro · Garantía 7 días sin preguntas
          </p>

          <div
            className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[13px]"
            style={{ color: C.text }}
          >
            <span>+2,847 personas satisfechas</span>
            <span className="opacity-40">|</span>
            <span>Garantía 7 días</span>
            <span className="opacity-40">|</span>
            <span>Acceso inmediato</span>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* =========================== 11. TESTIMONIALS =========================== */
function Testimonials() {
  const ts = [
    {
      q: '"Pensé que era otro PDF más, pero las herramientas de Google Sheets me cambiaron la vida. Por primera vez en 3 años veo claramente adónde va mi dinero. Llevo 23 días sin compras impulsivas y ahorré $180 este mes."',
      a: "Ana M., 31 años",
      img: testimonialAna.url,
    },
    {
      q: '"Lo que más me gustó es que no me prohíbe nada. Sigo saliendo con amigos, pero ahora sé cuándo puedo y cuándo no. El módulo de ansiedad financiera me cambió: antes sufría cada vez que veía mi cuenta, hoy la reviso sin miedo."',
      a: "Carlos R., 28 años",
      img: testimonialCarlos.url,
    },
    {
      q: '"Trabajo en finanzas y mi dinero personal era un desastre — la ironía total. El sistema es súper visual y práctico. En 3 semanas organicé todo y ya tengo mi primer fondo de emergencia de $300."',
      a: "María José, 35 años",
      img: testimonialMariaJose.url,
    },
    {
      q: '"El bonus de apps me ahorró como $50 el primer mes. Y el detox financiero lo hice con mi novia, fue divertido y nos ayudó a los dos. Nada de teoría que no sirve, puro contenido real."',
      a: "Roberto P., 29 años",
      img: testimonialRoberto.url,
    },
    {
      q: '"Honestamente pensé que con mi sueldo de profesora no iba a poder ahorrar nada. Los micro-retos funcionan increíble. El de $1 diario parece tonto pero en 2 meses ya tengo $78 guardados sin sentirlo."',
      a: "Fernanda L., 26 años",
      img: testimonialFernanda.url,
    },
  ];
  return (
    <section className="py-20 md:py-24" style={{ background: C.bonusSoft }}>
      <Reveal className="mx-auto max-w-5xl px-6">
        <h2
          className="text-center font-display font-bold text-3xl md:text-4xl mb-12"
          style={{ color: C.text, letterSpacing: "-0.02em" }}
        >
          Lo que dice la gente que ya está adentro
        </h2>

        <div className="grid gap-5 md:grid-cols-3">
          {ts.map((t) => (
            <div
              key={t.a}
              className="rounded-xl p-6 flex flex-col"
              style={{
                background: C.white,
                borderTop: `3px solid ${C.secondary}`,
                boxShadow: "0 2px 12px rgba(76,175,80,0.12)",
              }}
            >
              <div className="flex items-center gap-3">
                <img
                  src={t.img}
                  alt={`Foto de ${t.a}`}
                  width={56}
                  height={56}
                  loading="lazy"
                  decoding="async"
                  className="rounded-full object-cover"
                  style={{ width: 56, height: 56, border: `2px solid ${C.secondary}` }}
                />
                <div>
                  <p className="font-display font-semibold text-sm" style={{ color: C.text }}>
                    {t.a}
                  </p>
                  <div className="text-base" style={{ color: C.accent, letterSpacing: 1 }}>
                    ★★★★★
                  </div>
                </div>
              </div>
              <p className="mt-4 text-[14px] leading-relaxed" style={{ color: C.text }}>
                {t.q}
              </p>
            </div>
          ))}
        </div>


        <div className="mt-10 flex flex-col items-center gap-3">
          <Cta>Quiero resultados como estos</Cta>
          <p className="text-[13px] text-center" style={{ color: C.text }}>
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
      a: "Especialmente si ganas poco. Funciona desde cualquier punto de partida — lo importante es el sistema, no el monto.",
    },
    {
      q: "¿Necesito conocimientos previos de finanzas?",
      a: "Cero. Está escrito para alguien que nunca ha leído un libro de finanzas. Sin tecnicismos ni fórmulas.",
    },
    {
      q: "¿Funciona para ingresos variables (freelancers, ventas)?",
      a: "Sí. El Módulo 3 tiene una sección específica para presupuesto con ingresos que no son fijos.",
    },
    {
      q: "¿Las herramientas funcionan en cualquier país de Latinoamérica?",
      a: "Sí. Los principios son universales, los ejemplos adaptados a la realidad latinoamericana.",
    },
    {
      q: "¿Cuánto tiempo necesito dedicarle?",
      a: "30 minutos al día. Son 7 módulos — una semana si vas uno por día. Acceso de por vida, así que puedes ir a tu ritmo.",
    },
    {
      q: "¿Es solo teoría o tiene herramientas prácticas?",
      a: "Todo práctico. Cada módulo incluye plantillas y ejercicios listos para aplicar ese mismo día.",
    },
    {
      q: "¿Y si ya intenté otros métodos y no funcionaron?",
      a: "La mayoría fallan porque ignoran la parte emocional del dinero. Este sistema empieza exactamente ahí.",
    },
  ];
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="py-20 md:py-24" style={{ background: C.bg }}>
      <Reveal className="mx-auto max-w-3xl px-6">
        <h2
          className="text-center font-display font-bold text-3xl md:text-4xl mb-10"
          style={{ color: C.primary, letterSpacing: "-0.02em" }}
        >
          Preguntas frecuentes
        </h2>
        <div className="rounded-xl overflow-hidden" style={{ background: C.white, border: `1px solid ${C.border}` }}>
          {items.map((it, i) => {
            const isOpen = open === i;
            return (
              <div key={it.q} style={{ borderBottom: i < items.length - 1 ? `1px solid ${C.border}` : undefined }}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-4 text-left px-5 py-4 transition-colors hover:bg-black/[0.02]"
                >
                  <span className="font-display font-semibold text-[15px] md:text-base" style={{ color: C.text }}>
                    {it.q}
                  </span>
                  <span
                    aria-hidden
                    className="flex-shrink-0 text-xl transition-transform duration-300"
                    style={{
                      color: C.accent,
                      transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                    }}
                  >
                    ▾
                  </span>
                </button>
                <div
                  className="overflow-hidden transition-all duration-300 ease-out"
                  style={{
                    maxHeight: isOpen ? 400 : 0,
                    opacity: isOpen ? 1 : 0,
                  }}
                >
                  <p className="px-5 pb-5 text-[14px] md:text-[15px] leading-relaxed" style={{ color: C.text }}>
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
    <section className="py-20 md:py-24" style={{ background: C.white }}>
      <Reveal className="mx-auto max-w-xl px-6">
        <div
          className="rounded-[20px] p-8 md:p-10 text-center"
          style={{ background: C.white, boxShadow: "0 4px 40px rgba(33,150,243,0.12)" }}
        >
          <p
            className="font-display font-semibold text-xs uppercase"
            style={{ color: C.accent, letterSpacing: "2px" }}
          >
            OFERTA DE LANZAMIENTO
          </p>
          <h2
            className="mt-3 font-display font-extrabold text-3xl md:text-4xl"
            style={{ color: C.text, letterSpacing: "-0.02em" }}
          >
            La inversión
          </h2>

          <div className="mt-5 space-y-3 text-left text-[15px] leading-relaxed" style={{ color: C.text }}>
            <p>
              Otros cursos de finanzas cobran entre $200 y $500. Y sí, el contenido de este
              sistema vale ese precio.
            </p>
            <p>
              Pero sé que si necesitas organizar tu dinero, probablemente no tienes ese extra
              tirado por ahí.
            </p>
          </div>

          <div className="mt-8">
            <p className="text-lg line-through" style={{ color: "rgba(33,33,33,0.40)" }}>
              $65 USD
            </p>
            <p
              className="font-display font-extrabold mt-1"
              style={{ color: C.primary, fontSize: "clamp(3.5rem, 14vw, 4.5rem)", lineHeight: 1, letterSpacing: "-0.02em" }}
            >
              $5 USD
            </p>
            <p className="mt-3 text-sm" style={{ color: C.text }}>
              Menos de lo que cuesta un café con leche.
            </p>
          </div>

          <div className="mt-8">
            <Cta full>Acceso inmediato por $5 USD</Cta>
            <p className="mt-3 text-[13px]" style={{ color: C.text }}>
              Pago único · Garantía 7 días · Acceso de por vida
            </p>
          </div>

          <div
            className="mt-8 rounded-lg p-4 text-left text-[13px] leading-relaxed flex gap-3"
            style={{ background: "#FFEBEE", border: `1px solid ${C.accent}` }}
          >
            <span style={{ color: C.accent }}>⚠️</span>
            <span style={{ color: C.text }}>
              <strong>Precio temporal:</strong> una vez que complete esta etapa de
              validación, el precio sube a $35 USD y no baja.
            </span>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* =========================== 14. GUARANTEE =========================== */
function Guarantee() {
  return (
    <section className="py-20 md:py-24" style={{ background: C.bg }}>
      <Reveal className="mx-auto max-w-2xl px-6">
        <div
          className="rounded-[20px] p-8 md:p-10 text-center"
          style={{
            background: C.white,
            border: `1px solid ${C.accent}`,
            boxShadow: "0 4px 24px rgba(229,57,53,0.10)",
          }}
        >
          <div className="flex justify-center mb-6">
            <div
              className="flex flex-col items-center justify-center rounded-full text-center font-display font-bold"
              style={{
                width: 130,
                height: 130,
                border: `3px solid ${C.accent}`,
                background: C.white,
                color: C.accent,
                lineHeight: 1.1,
              }}
            >
              <span className="text-[10px] tracking-widest">GARANTÍA</span>
              <span className="text-[12px] mt-1 px-2">TRANQUILIDAD<br />TOTAL</span>
              <span className="text-base mt-1">7 DÍAS</span>
            </div>
          </div>
          <h2
            className="font-display font-bold text-2xl md:text-[26px]"
            style={{ color: C.text, letterSpacing: "-0.02em" }}
          >
            Garantía "Tranquilidad Total" — 7 días
          </h2>
          <div className="mt-5 space-y-4 text-left text-[15px] leading-relaxed" style={{ color: C.text }}>
            <p>
              Prueba todo el sistema completo durante 7 días. Si no ves claridad en tus
              gastos, no sientes que funciona para ti, o simplemente no es lo que esperabas —
              escríbeme y te devuelvo el 100% de tu dinero.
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
  return (
    <section className="py-20 md:py-24" style={{ background: C.primary, color: C.white }}>
      <Reveal className="mx-auto max-w-3xl px-6 text-center">
        <h2
          className="font-display font-black"
          style={{ fontSize: "clamp(2rem, 6vw, 2.75rem)", letterSpacing: "-0.02em", lineHeight: 1.05 }}
        >
          ¿Listo para dejar el
          <br />
          caos financiero atrás?
        </h2>
        <p className="mt-5 text-base md:text-lg" style={{ color: "rgba(255,255,255,0.85)" }}>
          Si llegaste hasta aquí, es porque realmente quieres cambiar tu situación
          financiera. Y eso ya te pone por delante del 80% de la gente.
        </p>

        <div
          className="mt-10 grid gap-5 md:grid-cols-2 rounded-xl p-6 md:p-8 text-left"
          style={{ background: "rgba(255,255,255,0.10)" }}
        >
          <div>
            <p
              className="font-display font-semibold text-xs uppercase mb-4"
              style={{ color: C.accent, letterSpacing: "2px" }}
            >
              YA NO MÁS
            </p>
            <ul className="space-y-2.5 text-[15px] text-white">
              {[
                "Estrés cada fin de mes",
                '"¿En qué gasté tanto?"',
                "Compras que después lamentas",
                "Ansiedad cada vez que abres tu banco",
                "Vivir al día sin saber por qué",
              ].map((t) => (
                <li key={t} className="flex gap-2">
                  <span style={{ color: C.accent }}>✗</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p
              className="font-display font-semibold text-xs uppercase mb-4"
              style={{ color: C.secondary, letterSpacing: "2px" }}
            >
              ES MOMENTO DE TENER
            </p>
            <ul className="space-y-2.5 text-[15px] text-white">
              {[
                "Claridad total sobre tu dinero",
                "Control emocional real",
                "Un sistema en piloto automático",
                "Tranquilidad financiera — por primera vez en años",
                "Herramientas que sí vas a usar",
              ].map((t) => (
                <li key={t} className="flex gap-2">
                  <span style={{ color: C.secondary }}>✓</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-10 text-base md:text-lg" style={{ color: "rgba(255,255,255,0.85)" }}>
          Puedes seguir esperando que mágicamente se solucione...
          <br />
          o puedes invertir $5 en el sistema que ya ayudó a 2,847 personas a salir del caos.
        </p>

        <div className="mt-8 flex flex-col items-center gap-3">
          <Cta pulse anchor>Quiero acceso inmediato · $5 USD</Cta>
          <p className="text-[13px]" style={{ color: "rgba(255,255,255,0.70)" }}>
            Acceso inmediato · Garantía 7 días sin preguntas · Solo $5 USD
          </p>
        </div>
      </Reveal>
    </section>
  );
}

/* =========================== FOOTER =========================== */
function Footer() {
  return (
    <footer className="py-12 px-6" style={{ background: C.text, color: C.white }}>
      <div className="mx-auto max-w-3xl text-center space-y-4">
        <p className="font-display font-bold text-lg">MODO SOBREVIVIR 2026</p>
        <p className="text-[13px] leading-relaxed" style={{ color: "rgba(255,255,255,0.60)" }}>
          Los resultados individuales pueden variar. Este ebook provee educación financiera
          general, no asesoría financiera profesional.
        </p>
        <p className="text-[12px]" style={{ color: "rgba(255,255,255,0.50)" }}>
          <a href="#" className="hover:underline">Política de privacidad</a> ·{" "}
          <a href="#" className="hover:underline">Términos y condiciones</a>
          <br />
          © 2026 MODO SOBREVIVIR — Todos los derechos reservados
        </p>
      </div>
    </footer>
  );
}
