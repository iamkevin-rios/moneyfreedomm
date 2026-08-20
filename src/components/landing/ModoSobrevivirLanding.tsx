import { useEffect, useRef, useState, type ReactNode } from "react";
import heroMockupAsset from "@/assets/hero-rompe-ciclo.webp.asset.json";
import heroMujerTelefonoAsset from "@/assets/hero-mujer-telefono.webp.asset.json";
import heroMujerTabletAsset from "@/assets/hero-mujer-tablet.webp.asset.json";
import heroMockupBundleAsset from "@/assets/hero-mockup-bundle.webp.asset.json";
import bundleValorAsset from "@/assets/bundle-valor.webp.asset.json";
const heroMockup = heroMockupAsset.url;
const heroMujerTelefono = heroMujerTelefonoAsset.url;
const heroMujerTablet = heroMujerTabletAsset.url;
const heroMockupBundle = heroMockupBundleAsset.url;
const heroSlides = [
  { src: heroMujerTelefono, alt: "Mujer sonriente mostrando el ebook Rompe el Ciclo en su teléfono" },
  { src: heroMujerTablet, alt: "Mujer feliz sosteniendo una tablet con el ebook Rompe el Ciclo de Quedarte sin Dinero" },
  { src: heroMockupBundle, alt: "Mockup del ebook Rompe el Ciclo de Quedarte sin Dinero con tablet y teléfono, del caos financiero al control" },
];

import bono1Img from "@/assets/bono-1-comidas.webp";
import bono2Img from "@/assets/bono-2-apps.webp";
import bono3Img from "@/assets/bono-3-detox.webp";
import testimonialAna from "@/assets/testimonial-ana.webp.asset.json";
import testimonialCarlos from "@/assets/testimonial-carlos.webp.asset.json";
import testimonialMariaJose from "@/assets/testimonial-maria-jose.webp.asset.json";
import testimonialRoberto from "@/assets/testimonial-roberto.webp.asset.json";
import testimonialFernanda from "@/assets/testimonial-fernanda.webp.asset.json";
import garantiaBadgesAsset from "@/assets/garantia-badges-nuevo.webp.asset.json";
import pagoSeguroAsset from "@/assets/pago-seguro.webp.asset.json";
const garantiaBadges = garantiaBadgesAsset.url;
import logoRespaldo1 from "@/assets/logo-respaldo-1.webp.asset.json";
import logoRespaldo2 from "@/assets/logo-respaldo-2.webp.asset.json";
import logoRespaldo3 from "@/assets/logo-respaldo-3.webp.asset.json";
import logoRespaldo4 from "@/assets/logo-respaldo-4.webp.asset.json";
const RESPALDO_LOGOS = [logoRespaldo1.url, logoRespaldo2.url, logoRespaldo3.url, logoRespaldo4.url];

/* =========================================================================
   ROMPE EL CICLO DE QUEDARTE SIN DINERO — Landing v3
   Paleta:
   Azul #2196F3 · Azul oscuro #0D47A1 · Verde #4CAF50 · Rojo #E53935
   Rojo oscuro #B71C1C · Dorado #D4AF37 · Fondo #F5F5F5 · Texto #212121
   Morado-azulado oscuro #1A1438 → #251D4D
   Fuentes: Sora (heads) · Inter (body) · Space Grotesk (números)
   ========================================================================= */

const CHECKOUT_URL = "https://pay.hotmart.com/I106177202G?checkoutMode=10";

const C = {
  blue: "#2196F3",
  blueDark: "#0D47A1",
  green: "#4CAF50",
  red: "#E53935",
  redDark: "#B71C1C",
  gold: "#D4AF37",
  bg: "#F5F5F5",
  text: "#212121",
  dark1: "#1A1438",
  dark2: "#251D4D",
  white: "#FFFFFF",
  border: "#E0E0E0",
};

/* ---------------------------- helpers ---------------------------- */
function trackPixel(event: string, params?: Record<string, any>) {
  if (typeof window !== "undefined" && (window as any).fbq) {
    (window as any).fbq("track", event, params);
  }
}
function trackPixelCustom(event: string, params?: Record<string, any>) {
  if (typeof window !== "undefined" && (window as any).fbq) {
    (window as any).fbq("trackCustom", event, params);
  }
}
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
        transform: v ? "translateY(0)" : "translateY(24px)",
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
  full = false,
  anchor = false,
  lead = false,
  className = "",
}: {
  children: ReactNode;
  full?: boolean;
  anchor?: boolean;
  lead?: boolean;
  className?: string;
}) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const label = typeof children === "string" ? children : "CTA";
    if (lead) {
      trackPixel("Lead", { content_name: label });
    }
    if (anchor) scrollToPrecio(e);
  };
  return (
    <a
      href={anchor ? "#precio-hero" : CHECKOUT_URL}
      onClick={handleClick}
      rel={anchor ? undefined : "noopener noreferrer"}
      className={`ms-cta font-ms-head font-bold inline-flex items-center justify-center gap-2 rounded-xl px-7 py-4 text-base sm:text-[17px] text-center leading-tight ${
        full ? "w-full" : ""
      } ${className}`}
    >
      <span>{children}</span>
      <span aria-hidden>→</span>
    </a>
  );
}



/* =========================== LANDING =========================== */
export function ModoSobrevivirLanding() {
  useEffect(() => {
    trackPixel("ViewContent", {
      content_name: "Landing ROMPE EL CICLO DE QUEDARTE SIN DINERO",
      content_category: "ebook",
      value: 5,
      currency: "USD",
    });

    const marks = { 50: false, 75: false, 100: false };
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      if (h <= 0) return;
      const pct = Math.round((window.scrollY / h) * 100);
      (Object.keys(marks) as unknown as number[]).forEach((k) => {
        if (!marks[k as keyof typeof marks] && pct >= k) {
          marks[k as keyof typeof marks] = true;
          trackPixelCustom("ScrollDepth", { percent: k });
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className="min-h-screen font-ms-body overflow-x-hidden"
      style={{ background: C.bg, color: C.text }}
    >
    
      <UrgencyBar />
      <SocialProofNotifications />
      <div className="h-10" aria-hidden />
      <Hero />
      <TrustLogos />
      <Pain />
      <Stats />
      <Agitation />
      <Authority />
      <Positioning />
      <ThreeSteps />
      <Modules />
      <Testimonials />
      <Bonuses />
      <Pricing />
      <Faq />
      <Investment />
      <Guarantee />
      <FinalCta />
      <Footer />
    </div>
  );
}


/* =========================== 1. URGENCY BAR (rotating) =========================== */
function UrgencyBar() {
  const messages = [
    { icon: "🔥", text: "92% de descuento por tiempo limitado" },
    { icon: "↩", text: "Garantía de 7 días · Compra 100% segura" },
    { icon: "⚡", text: "Acceso inmediato tras el pago" },
    { icon: "💳", text: "De $65 USD por apenas $5 USD" },
  ];
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % messages.length), 4000);
    return () => clearInterval(id);
  }, [messages.length]);
  return (
    <div
      className="fixed top-0 left-0 right-0 z-[9999] text-white overflow-hidden flex items-center justify-center"
      style={{ background: C.red, height: 44 }}
    >
      <div className="relative w-full max-w-4xl mx-auto px-4 h-full flex items-center justify-center">
        {messages.map((m, i) => (
          <div
            key={i}
            className="absolute inset-0 flex items-center justify-center gap-2 px-4"
            style={{
              opacity: i === idx ? 1 : 0,
              transform: i === idx ? "translateY(0)" : "translateY(12px)",
              transition: "opacity .3s ease-out, transform .3s cubic-bezier(.2,.8,.2,1)",
              pointerEvents: "none",
            }}
          >
            <span className="text-lg sm:text-xl" aria-hidden>{m.icon}</span>
            <span
              className="font-ms-head font-bold uppercase tracking-wide text-center"
              style={{ fontSize: "clamp(13px, 3.6vw, 17px)", letterSpacing: "0.02em" }}
            >
              {m.text}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================== SOCIAL PROOF POPUP =========================== */
function SocialProofNotifications() {
  const [show, setShow] = useState(false);
  const [idx, setIdx] = useState(0);
  const [textVisible, setTextVisible] = useState(false);

  const messages = [
    "30 personas están viendo esta página ahora",
    "Alguien de Miraflores acaba de comprarlo",
    "28 personas están viendo esta página ahora",
    "Alguien de Arequipa acaba de comprarlo",
    "Alguien de San Juan de Lurigancho acaba de comprarlo",
    "Alguien de Chiclayo acaba de comprarlo",
    "Alguien de Callao acaba de comprarlo",
    "33 personas están viendo esta página ahora",
    "Alguien de Trujillo acaba de comprarlo",
    "Alguien de Villa El Salvador acaba de comprarlo",
  ];

  useEffect(() => {
    // First appearance after 5-7 seconds
    const firstTimer = setTimeout(() => {
      setIdx(0);
      setShow(true);
    }, 5000 + Math.floor(Math.random() * 2000));

    return () => clearTimeout(firstTimer);
  }, []);

  useEffect(() => {
    if (!show) return;
    // Card stays visible for 4-5 seconds, then hides
    const hideTimer = setTimeout(() => setShow(false), 4000 + Math.floor(Math.random() * 1000));
    return () => clearTimeout(hideTimer);
  }, [show]);

  useEffect(() => {
    if (show) return;
    // After hiding, wait 5-7 seconds and show the next message
    const nextTimer = setTimeout(() => {
      setIdx((i) => (i + 1) % messages.length);
      setShow(true);
    }, 5000 + Math.floor(Math.random() * 2000));
    return () => clearTimeout(nextTimer);
  }, [show, messages.length]);

  useEffect(() => {
    // Fade text in slightly after card opens
    if (!show) {
      setTextVisible(false);
      return;
    }
    const t = setTimeout(() => setTextVisible(true), 120);
    return () => clearTimeout(t);
  }, [show, idx]);

  return (
    <div
      className="fixed bottom-4 left-3 sm:bottom-4 sm:left-4 z-[9999] w-[calc(100%-1.5rem)] max-w-[260px] sm:max-w-[280px] pointer-events-none"
      style={{
        opacity: show ? 1 : 0,
        transform: show ? "translateY(0)" : "translateY(16px)",
        transition: "opacity 0.6s ease-out, transform 0.6s cubic-bezier(.2,.8,.2,1)",
      }}
      aria-live="polite"
      aria-atomic="true"
    >
      <div className="bg-white rounded-xl sm:rounded-2xl shadow-xl border border-gray-100 p-2.5 sm:p-3 flex items-start gap-2.5 sm:gap-3 pointer-events-auto">
        <span className="relative flex h-2.5 w-2.5 shrink-0 mt-1">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500" />
        </span>
        <p
          className="text-[12px] sm:text-[13px] font-medium text-gray-800 leading-snug"
          style={{
            opacity: textVisible ? 1 : 0,
            transform: textVisible ? "translateY(0)" : "translateY(5px)",
            transition: "opacity 0.35s ease, transform 0.35s cubic-bezier(.2,.8,.2,1)",
          }}
        >
          {messages[idx]}
        </p>
      </div>
    </div>
  );
}


/* =========================== HERO CAROUSEL =========================== */
function HeroCarousel() {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % heroSlides.length), 3000);
    return () => clearInterval(t);
  }, []);
  return (
    <div
      className="mt-6 rounded-2xl overflow-hidden shadow-lg relative bg-black"
      style={{ aspectRatio: "16 / 9" }}
    >
      {heroSlides.map((s, i) => {
        const contain = i === 2;
        return (
          <img
            key={s.src}
            src={s.src}
            alt={s.alt}
            width={1200}
            height={675}
            loading={i === 0 ? "eager" : "lazy"}
            fetchPriority={i === 0 ? "high" : "low"}
            className={`absolute inset-0 w-full h-full transition-opacity duration-700 ${contain ? "object-contain" : "object-cover"}`}
            style={{ opacity: idx === i ? 1 : 0 }}
          />
        );
      })}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5">
        {heroSlides.map((_, i) => (
          <span
            key={i}
            className="h-1.5 rounded-full transition-all"
            style={{
              width: idx === i ? 18 : 6,
              background: idx === i ? "#fff" : "rgba(255,255,255,0.6)",
            }}
          />
        ))}
      </div>
    </div>
  );
}

/* =========================== 2. HERO =========================== */
function Hero() {
  return (
    <section className="pt-8 pb-12 md:pt-12 md:pb-16" style={{ background: C.bg, color: C.text }}>
      <div className="mx-auto max-w-xl px-5 text-center">
        {/* Stars */}
        <div className="flex justify-center gap-1 text-xl" style={{ color: C.gold }} aria-label="5 estrellas">
          {"★★★★★".split("").map((s, i) => (
            <span key={i}>{s}</span>
          ))}
        </div>

        {/* Headline */}
        <h1
          className="mt-3 font-ms-head font-extrabold"
          style={{
            color: C.red,
            fontSize: "clamp(1.5rem, 6vw, 2.4rem)",
            lineHeight: 1.15,
            letterSpacing: "-0.02em",
          }}
        >
          Desvela los misterios de tu dinero. Elimina gastos ocultos, recorta sin dolor{" "}
          <span style={{ color: C.blue }}>
            &nbsp;y edifica un futuro financiero sólido, libre de ataduras.
          </span>
        </h1>



        {/* Subheadline */}
        <p className="mt-4 text-[14px] sm:text-[15px] leading-relaxed" style={{ color: "#555" }}>
          El Radar Anti-Deuda te equipa para detectar esas fugas invisibles que agotan tu salario,
          transformando tu presupuesto en una fortaleza inexpugnable.
        </p>

        {/* Hero image carousel */}
        <HeroCarousel />


        {/* Día 1 vs Día 15 */}
        <div className="mt-6 grid grid-cols-2 gap-3">
          <div
            className="rounded-xl p-3 text-left"
            style={{ background: "#E8F5E9", border: `1px solid ${C.green}` }}
          >
            <p className="text-[10px] uppercase font-bold tracking-widest" style={{ color: C.green }}>
              Día 1
            </p>
            <p className="mt-1 text-[12px] leading-snug" style={{ color: C.text }}>
              "Cobré, todo bajo control. Este mes sí ahorro."
            </p>
          </div>
          <div
            className="rounded-xl p-3 text-left"
            style={{ background: "#FFEBEE", border: `1px solid ${C.red}` }}
          >
            <p className="text-[10px] uppercase font-bold tracking-widest" style={{ color: C.red }}>
              Día 15
            </p>
            <p className="mt-1 text-[12px] leading-snug" style={{ color: C.text }}>
              "Otra vez sin plata. Y faltan 15 días para cobrar."
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-6">
          <Cta full anchor lead>Quiero entrar ahora mismo</Cta>
        </div>

        <p className="mt-3 text-[12px]" style={{ color: "#666" }}>
          ⭐ +2,847 personas · 🔒 Pago 100% seguro
        </p>
      </div>
    </section>
  );
}

/* =========================== 2.5 TRUST LOGOS MARQUEE =========================== */
function TrustLogos() {
  const items = [...RESPALDO_LOGOS, ...RESPALDO_LOGOS, ...RESPALDO_LOGOS];
  return (
    <section className="py-10 md:py-14" style={{ background: C.bg }}>
      <p
        className="text-center font-ms-body text-xs md:text-sm uppercase tracking-[0.18em] mb-6"
        style={{ color: "#6B7280", letterSpacing: "0.18em" }}
      >
        Respaldado por principios de instituciones financieras reconocidas
      </p>
      <div className="ms-fade-edges overflow-hidden">
        <div className="ms-marquee-slow flex items-center gap-6 md:gap-10 px-4" style={{ width: "max-content" }}>
          {items.map((src, i) => (
            <div
              key={i}
              className="flex items-center justify-center bg-white rounded-xl shadow-sm border"
              style={{ borderColor: C.border, width: 180, height: 110, padding: 18 }}
            >
              <img
                src={src}
                alt="Logo institución financiera"
                loading="lazy"
                className="max-h-full max-w-full w-auto h-auto object-contain"
              />
            </div>
          ))}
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
          className="font-ms-head font-bold text-3xl md:text-4xl mb-10"
          style={{ color: C.blueDark }}
        >
          ¿Te suena familiar esto?
        </h2>
        <div className="space-y-5 text-left text-[16px] sm:text-[17px] leading-relaxed">
          <p>
            Es viernes por la noche. Revisas tu cuenta bancaria y piensas:{" "}
            <em>"¿En qué carajo gasté tanto dinero esta semana?"</em>
          </p>
          <p>Sabes que no compraste nada "grande", pero de alguna manera, otra vez, el dinero se evaporó.</p>
          <p>
            El delivery de ayer. Los cafés de la mañana. Esa compra "pequeñita" en Instagram que te
            convenció con un 50% de descuento. El Uber porque "solo por esta vez".
          </p>
          <p>Y ahí estás otra vez, calculando si te alcanza para llegar a fin de mes.</p>
        </div>
        <div
          className="mt-10 rounded-2xl px-6 py-8 mx-auto max-w-lg"
          style={{ background: `linear-gradient(135deg, ${C.dark1}, ${C.dark2})`, color: C.white }}
        >
          <p className="font-ms-head font-bold text-2xl md:text-3xl" style={{ letterSpacing: "-0.02em" }}>
            No estás solo. Y no es tu culpa.
          </p>
        </div>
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
          <h2 className="font-ms-head font-bold text-2xl md:text-3xl" style={{ color: C.blueDark }}>
            La verdad que nadie te dice sobre el dinero en Latinoamérica
          </h2>
          <p className="mt-5 text-[15px] md:text-[17px]">
            Según el último estudio de CAF (Banco de Desarrollo de América Latina), el{" "}
            <strong>78% de los adultos</strong> en la región vive con estrés financiero constante.
          </p>
          <p className="mt-3 text-[15px] md:text-[17px]">
            No porque ganen poco necesariamente. Porque{" "}
            <strong>nadie nos enseñó a manejar el dinero emocionalmente.</strong>
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s) => (
            <div
              key={s.n}
              className="rounded-xl p-5 sm:p-6"
              style={{ background: C.white, border: `1px solid ${C.border}`, boxShadow: "0 2px 10px rgba(0,0,0,0.04)" }}
            >
              <div
                className="font-ms-num font-bold"
                style={{ color: C.blue, fontSize: "clamp(2.25rem, 6vw, 3rem)", lineHeight: 1 }}
              >
                {s.n}
              </div>
              <p className="mt-3 text-sm leading-relaxed">{s.t}</p>
            </div>
          ))}
        </div>

        <p className="text-center mt-12 font-ms-head font-semibold text-xl">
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
    <section
      className="py-20 md:py-24"
      style={{ background: `linear-gradient(180deg, ${C.dark1}, ${C.dark2})`, color: C.white }}
    >
      <Reveal className="mx-auto max-w-3xl px-6">
        <h2
          className="font-ms-head font-extrabold text-center mb-8"
          style={{ fontSize: "clamp(2rem, 6vw, 2.75rem)", letterSpacing: "-0.02em", lineHeight: 1.1 }}
        >
          El problema no es tu salario.
          <br />
          Es el caos.
        </h2>

        <div className="space-y-5 text-[15px] md:text-lg leading-relaxed" style={{ color: "rgba(255,255,255,0.88)" }}>
          <p>
            ¿Has notado que hay personas que ganan menos que tú y tienen su dinero más organizado?
            ¿Que hay gente con sueldos básicos que logra ahorrar mientras tú, que "ganas bien",
            llegas justo a fin de mes?
          </p>
          <p className="text-white">
            <strong>La diferencia no está en cuánto ganas. Está en cómo organizas lo que ganas.</strong>
          </p>
          <p>
            Y los consejos financieros de Google no te van a ayudar. Fueron escritos por
            estadounidenses, para estadounidenses, con estabilidad económica estadounidense.
          </p>

          <ul className="space-y-2.5 pt-2">
            {list.map((i) => (
              <li key={i} className="flex gap-3">
                <span className="mt-1 font-bold" style={{ color: C.red }}>✕</span>
                <span>{i}</span>
              </li>
            ))}
          </ul>

          <p className="pt-6 font-ms-head font-bold text-center text-xl md:text-2xl text-white">
            Por eso necesitas algo diferente.
            <br />
            Necesitas un sistema hecho para nuestra realidad.
          </p>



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
          className="rounded-2xl p-8 md:p-12"
          style={{
            background: C.white,
            borderLeft: `4px solid ${C.blue}`,
            boxShadow: "0 4px 24px rgba(33,150,243,0.12)",
          }}
        >
          <p className="font-ms-body font-semibold text-xs uppercase" style={{ color: C.green, letterSpacing: "2px" }}>
            SOBRE EL CREADOR
          </p>
          <h2 className="mt-3 font-ms-head font-bold text-2xl md:text-[28px]" style={{ color: C.text }}>
            ¿Y quién soy yo para decirte esto?
          </h2>
          <div className="mt-6 space-y-4 text-[15px] md:text-base leading-relaxed">
            <p>
              Me llamo <strong>Thayson</strong> y en los últimos 8 años ayudé a más de{" "}
              <strong>2,800 personas</strong> a salir del caos financiero.
            </p>
            <p>
              No soy economista con teorías de universidad. Soy alguien que también llegó a diciembre
              sin entender cómo se fue el dinero, que estudió qué funciona de verdad en nuestra
              región, y que armó un sistema que hoy usan miles de personas.
            </p>
            <p>
              Lo que aprendí en ese proceso fue que el problema nunca fue no saber sobre finanzas.
              El problema es que nadie nos enseñó a manejar nuestras emociones con el dinero.
            </p>
            <p>
              Por eso creé <strong>ROMPE EL CICLO DE QUEDARTE SIN DINERO</strong>.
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
          className="font-ms-head font-bold text-center text-3xl md:text-4xl"
          style={{ color: C.blueDark }}
        >
          No es otro curso aburrido sobre inversiones que no puedes pagar.
        </h2>
        <p className="mt-5 text-center text-[15px] md:text-lg">Es el sistema anti-caos que te ayuda a:</p>

        <ul className="mt-10 grid gap-3">
          {items.map((t) => (
            <li
              key={t}
              className="flex items-start gap-3 rounded-xl px-5 py-4"
              style={{ background: C.white, border: `1px solid ${C.border}` }}
            >
              <span
                className="flex-shrink-0 inline-flex h-6 w-6 items-center justify-center rounded-full text-white font-bold text-[13px]"
                style={{ background: C.green }}
              >
                ✓
              </span>
              <span className="text-[15px] md:text-base">{t}</span>
            </li>
          ))}
        </ul>
        <div className="mt-12 mx-auto max-w-md">
          <Cta full anchor>Sí, quiero ahorrar todos los meses</Cta>
        </div>
      </Reveal>
    </section>
  );
}

/* =========================== 8. THREE STEPS =========================== */
function ThreeSteps() {
  const steps = [
    { n: "01", t: "Radiografía de tu dinero", d: "Por fin sabrás a dónde se va cada dólar que ganas. El 73% de personas no puede responder eso. Cuando lo descubras, el cambio es inmediato." },
    { n: "02", t: "Activa el modo ahorro sin sacrificarte", d: "Aprenderás qué cortar primero — lo que menos duele y más ahorra. No dejar de vivir bien. Vivir mejor con lo mismo que ya tienes." },
    { n: "03", t: "Construye tu escudo financiero", d: "Crea tu fondo de emergencia desde cero. Aunque empieces ahorrando solo $5 a la semana, la matemática trabaja a tu favor." },
  ];
  return (
    <section className="py-20 md:py-24" style={{ background: C.white }}>
      <Reveal className="mx-auto max-w-5xl px-6">
        <p className="text-center font-ms-body font-semibold text-xs uppercase" style={{ color: C.green, letterSpacing: "2px" }}>
          CÓMO FUNCIONA
        </p>
        <h2 className="mt-3 text-center font-ms-head font-extrabold" style={{ color: C.blueDark, fontSize: "clamp(2rem, 5vw, 2.5rem)" }}>
          Funciona en 3 pasos simples
        </h2>
        <p className="mt-3 text-center text-[15px] md:text-lg">
          Activa tu sistema financiero personal en menos de una semana
        </p>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {steps.map((s) => (
            <div
              key={s.n}
              className="rounded-2xl p-7"
              style={{ background: C.bg, border: `1px solid ${C.border}` }}
            >
              <div className="font-ms-num font-bold" style={{ color: C.blue, fontSize: 44, lineHeight: 1 }}>
                {s.n}
              </div>
              <h3 className="mt-3 font-ms-head font-bold text-lg" style={{ color: C.text }}>
                {s.t}
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed">{s.d}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

/* =========================== 9. MODULES (dark + gold) =========================== */
function Modules() {
  const mods = [
    { n: "01", t: "EL RESET FINANCIERO", sub: "La verdad: no eres pobre… estás desorganizado", d: "Descubre qué destruye tu dinero cada mes. Un test, un diagnóstico, un mapa de gastos real. Sin excusas." },
    { n: "02", t: "SISTEMA ANTI-GASTOS IMPULSIVOS", sub: "Cómo dejar de comprar cosas inútiles", d: "Frena el impulso antes de que tu billetera lo sienta. Sin prohibirte nada. Sin culpa. Solo control real." },
    { n: "03", t: "PRESUPUESTO SIMPLE PARA GENTE NORMAL", sub: "El presupuesto que NO da flojera", d: "Maneja tu plata en 10 minutos por semana. Sin Excel, sin estrés. El único método que sí se mantiene." },
    { n: "04", t: "SOBREVIVIR A FIN DE MES", sub: "Qué hacer cuando el dinero ya no alcanza", d: "Corta lo correcto, paga lo urgente y rompe el ciclo quincena → gastar → sufrir." },
    { n: "05", t: "AHORRAR AUNQUE GANES POCO", sub: "Sí puedes ahorrar aunque creas que no", d: "Micro ahorro, redondeo automático, guardar sin sentirlo. El ingreso no es el problema — el sistema sí." },
    { n: "06", t: "DEUDAS Y ANSIEDAD FINANCIERA", sub: "Cómo dejar de sentir culpa por el dinero", d: "Negocia, prioriza y empieza a pagar sin paralizarte. Menos estrés, más claridad, una deuda menos cada mes." },
    { n: "07", t: "PLAN 2026: DINERO MÁS INTELIGENTE", sub: "Cómo dejar de sobrevivir y empezar a avanzar", d: "Fondo de emergencia, metas reales y tus primeros ingresos extra." },
  ];
  return (
    <section
      className="py-20 md:py-24 relative overflow-hidden"
      style={{ background: `linear-gradient(160deg, ${C.dark1}, ${C.dark2})`, color: C.white }}
    >
      {/* gold glow decorative */}
      <div
        aria-hidden
        className="absolute -top-32 -right-32 w-[420px] h-[420px] rounded-full pointer-events-none"
        style={{ background: `radial-gradient(circle, ${C.gold}22 0%, transparent 70%)` }}
      />
      <Reveal className="relative mx-auto max-w-5xl px-6">
        <p className="text-center font-ms-body font-semibold text-xs uppercase" style={{ color: C.gold, letterSpacing: "2.5px" }}>
          CONTENIDO DEL EBOOK
        </p>
        <h2
          className="mt-3 text-center font-ms-head font-extrabold text-white"
          style={{ fontSize: "clamp(2rem, 5vw, 2.5rem)" }}
        >
          7 módulos. Todo práctico. Cero relleno.
        </h2>
        <p className="mt-3 text-center text-[15px] md:text-lg" style={{ color: "rgba(255,255,255,0.75)" }}>
          Cada módulo te deja algo aplicable el mismo día que lo lees.
        </p>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {mods.map((m) => (
            <div
              key={m.n}
              className="rounded-[22px] p-6 relative"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(212,175,55,0.22)",
                backdropFilter: "blur(6px)",
              }}
            >
              <div className="flex items-start gap-4">
                <div
                  className="flex-shrink-0 flex items-center justify-center font-ms-num font-bold text-xl rounded-full"
                  style={{
                    width: 48,
                    height: 48,
                    background: `linear-gradient(135deg, ${C.gold}, #B8860B)`,
                    color: "#1A1438",
                  }}
                >
                  {m.n}
                </div>
                <div className="flex-1">
                  <h3 className="font-ms-head font-bold text-[15px] uppercase text-white" style={{ letterSpacing: "0.02em" }}>
                    {m.t}
                  </h3>
                  <p className="mt-1.5 italic text-[13px]" style={{ color: C.gold }}>
                    "{m.sub}"
                  </p>
                  <p className="mt-2 text-[14px] leading-relaxed" style={{ color: "rgba(255,255,255,0.82)" }}>
                    {m.d}
                  </p>
                </div>
              </div>
              <div className="mt-4 flex justify-end">
                <span className="text-lg" style={{ color: C.gold }}>✓</span>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-10 text-center text-[14px]" style={{ color: "rgba(255,255,255,0.75)" }}>
          <strong className="text-white">+50 páginas</strong> de contenido aplicable, sin relleno ni teoría de más.
        </p>
      </Reveal>
    </section>
  );
}

/* =========================== 10. TESTIMONIALS (marquee) =========================== */
function Testimonials() {
  const ts = [
    {
      q: '"Pensé que era otro PDF más, pero las herramientas que brindan me cambiaron la vida. Por primera vez en 3 años veo claramente adónde va mi dinero. Llevo 23 días sin compras impulsivas y ahorré 280 soles este mes."',
      a: "Ana M., 31 años",
      img: testimonialAna.url,
    },
    {
      q: '"Lo que más me gustó es que no me prohíbe nada. Sigo saliendo con amigos, pero ahora sé cuándo puedo y cuándo no. El módulo de ansiedad financiera me cambió: antes sufría cada vez que veía mi cuenta, hoy la reviso sin miedo."',
      a: "Carlos R., 28 años",
      img: testimonialCarlos.url,
    },
    {
      q: '"Trabajo en finanzas y mi dinero personal era un desastre — la ironía total jajaja. El sistema es súper visual y práctico. En 3 semanas organicé todo y ya tengo mi primer fondo de emergencia de $300."',
      a: "María José, 35 años",
      img: testimonialMariaJose.url,
    },
    {
      q: '"El bonus de apps me ahorró como 300 soles el primer mes. Y el detox financiero lo hice con mi novia, fue divertido y nos ayudó a los dos. Nada de teoría que no sirve, puro contenido real."',
      a: "Roberto P., 29 años",
      img: testimonialRoberto.url,
    },
    {
      q: '"Honestamente pensé que con mi sueldo de profesora no iba a poder ahorrar nada. Los microretos funcionan increíble. El de $1 diario parece tonto pero en 2 meses ya tengo $78 guardados sin sentirlo."',
      a: "Fernanda L., 26 años",
      img: testimonialFernanda.url,
    },
  ];
  const loop = [...ts, ...ts];
  return (
    <section className="py-20 md:py-24" style={{ background: C.bg }}>
      <div className="mx-auto max-w-6xl px-6">
        <h2
          className="text-center font-ms-head font-bold text-3xl md:text-4xl mb-12"
          style={{ color: C.blueDark }}
        >
          Lo que dice la gente que ya está adentro
        </h2>
      </div>

      <div className="ms-marquee-pause ms-fade-edges overflow-hidden">
        <div className="ms-marquee-slow flex gap-5 px-4" style={{ width: "max-content" }}>
          {loop.map((t, i) => (
            <div
              key={i}
              className="rounded-2xl p-6 flex flex-col flex-shrink-0"
              style={{
                width: 320,
                background: C.white,
                borderTop: `3px solid ${C.green}`,
                boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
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
                  style={{ width: 56, height: 56, border: `2px solid ${C.green}` }}
                />
                <div>
                  <p className="font-ms-head font-semibold text-sm" style={{ color: C.text }}>{t.a}</p>
                  <div className="text-base" style={{ color: C.gold, letterSpacing: 1 }}>★★★★★</div>
                </div>
              </div>
              <p className="mt-4 text-[14px] leading-relaxed">{t.q}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-md px-6 mt-12 flex flex-col items-center gap-3">
        <Cta full anchor>Quiero resultados como estos</Cta>
        <p className="text-[13px] text-center">
          Únete a más de 2,847 personas que ya recuperaron el control de su dinero.
        </p>
      </div>
    </section>
  );
}

/* =========================== 11. BONUSES =========================== */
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
    <section className="py-20 md:py-24" style={{ background: C.white }}>
      <Reveal className="mx-auto max-w-5xl px-6">
        <p className="text-center font-ms-body font-semibold text-xs uppercase" style={{ color: C.green, letterSpacing: "2px" }}>
          BONOS INCLUIDOS · VALOR TOTAL $61 USD
        </p>
        <h2 className="mt-3 text-center font-ms-head font-extrabold" style={{ color: C.blueDark, fontSize: "clamp(2rem, 5vw, 2.25rem)" }}>
          Tres regalos que ya valen
          <br />
          más que el precio
        </h2>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {bonuses.map((b) => (
            <div
              key={b.n}
              className="rounded-2xl p-6 flex flex-col"
              style={{
                background: C.white,
                border: `1px solid ${C.green}`,
                borderTop: `4px solid ${C.green}`,
                boxShadow: "0 4px 16px rgba(76,175,80,0.15)",
              }}
            >
              <span
                className="self-start rounded text-white px-2.5 py-1 text-[11px] uppercase font-ms-body font-bold"
                style={{ background: C.green, letterSpacing: "0.5px" }}
              >
                {b.n}
              </span>
              <div
                className="mt-4 -mx-6 flex items-center justify-center overflow-hidden"
                style={{ background: "#E8F5E9", aspectRatio: "1 / 1" }}
              >
                <img src={b.img} alt={b.t} loading="lazy" decoding="async" className="w-full h-full object-contain" />
              </div>
              <h3 className="mt-4 font-ms-head font-bold text-[17px]" style={{ color: C.text }}>{b.t}</h3>
              <p className="mt-3 font-ms-num font-bold text-[15px]">
                <span className="line-through opacity-60">{b.value}</span>{" "}
                → <span style={{ color: C.green }}>HOY GRATIS</span>
              </p>
              <p className="mt-3 text-sm">{b.intro}</p>
              <ul className="mt-3 space-y-2">
                {b.items.map((it) => (
                  <li key={it} className="flex gap-2 text-sm">
                    <span style={{ color: C.green }}>✓</span>
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

/* =========================== 12. PRICING (dark + gold) =========================== */
function Pricing() {
  return (
    <section
      id="precio-hero"
      className="py-20 md:py-24"
      style={{ background: `linear-gradient(160deg, ${C.dark1}, ${C.dark2})`, color: C.white }}
    >
      <Reveal className="mx-auto max-w-xl px-6">
        <h2
          className="text-center font-ms-head font-bold text-3xl md:text-4xl mb-8 text-white"
        >
          Lo que te llevas hoy
        </h2>

        <div className="mb-6 -mx-2 sm:mx-0">
          <img
            src={bundleValorAsset.url}
            alt="Bundle completo 4 en 1: ebook Rompe el ciclo y 3 bonos con valor real de más de $300 USD"
            width={800}
            height={800}
            loading="lazy"
            decoding="async"
            onDoubleClick={() => {
              document.getElementById("cta-quiero-copia")?.scrollIntoView({ behavior: "smooth", block: "center" });
            }}
            className="w-full h-auto rounded-2xl block cursor-pointer select-none"
            style={{ boxShadow: "0 8px 40px rgba(0,0,0,0.35)" }}
          />
        </div>

        <div
          className="rounded-2xl p-7 md:p-9"
          style={{
            background: "rgba(255,255,255,0.04)",
            border: `1px solid ${C.gold}55`,
            boxShadow: "0 8px 40px rgba(0,0,0,0.30)",
          }}
        >
          <div className="space-y-2 text-[14px] sm:text-[15px]" style={{ color: "rgba(255,255,255,0.92)" }}>
            <Row label="Ebook ROMPE EL CICLO DE QUEDARTE SIN DINERO" v="$65 USD" />
            <Row label="Bono #1: Comidas Baratas" v="$19 USD" strike />
            <Row label="Bono #2: Apps Gratis" v="$15 USD" strike />
            <Row label="Bono #3: Detox Financiero 7 Días" v="$27 USD" strike />
          </div>
          <div className="mt-5 pt-4 border-t" style={{ borderColor: "rgba(255,255,255,0.15)" }}>
            <div className="flex justify-between font-semibold text-[15px]">
              <span>VALOR TOTAL</span>
              <span className="font-ms-num line-through opacity-70">$126 USD</span>
            </div>
          </div>

          <div className="mt-8 text-center">
            <p className="text-[15px] line-through opacity-60">Precio normal $65 USD</p>
            <p className="mt-2 text-[11px] font-ms-body font-bold uppercase tracking-[0.25em]" style={{ color: C.gold }}>
              Precio hoy
            </p>
            <p
              className="font-ms-num font-bold mt-1"
              style={{
                color: C.white,
                fontSize: "clamp(3rem, 13vw, 3.75rem)",
                lineHeight: 1,
              }}
            >
              $5 USD
            </p>
            <p className="mt-3 text-sm" style={{ color: "rgba(255,255,255,0.85)" }}>
              Menos de lo que cuesta un café con leche
            </p>
          </div>

          <div className="mt-7" id="cta-quiero-copia">
            <Cta full>Sí, quiero mi copia ahora por $5 USD</Cta>
          </div>
        </div>

        {/* Pago seguro: fuera del recuadro transparente y ancho completo en móvil */}
        <div className="mt-4 px-4 sm:px-6">
          <div
            className="mx-auto max-w-xl rounded-xl bg-white p-3 sm:p-4"
            style={{ boxShadow: "0 4px 24px rgba(0,0,0,0.20)" }}
          >
            <img
              src={pagoSeguroAsset.url}
              alt="Encriptación SSL protegida, pago seguro garantizado, PayPal, Visa, MasterCard, American Express y medios propios de cada país"
              width={1280}
              height={720}
              loading="lazy"
              decoding="async"
              className="block w-full h-auto rounded-md"
              style={{ aspectRatio: "16 / 9", objectFit: "contain" }}
            />
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function Row({ label, v, strike = false }: { label: string; v: string; strike?: boolean }) {
  return (
    <div className="flex justify-between gap-2">
      <span>{label}</span>
      <span className={`font-ms-num ${strike ? "line-through opacity-70" : ""}`}>{v}</span>
    </div>
  );
}

/* =========================== 13. FAQ (native <details>) =========================== */
function Faq() {
  const items = [
    { q: "¿Esto funciona si gano muy poco?", a: "Especialmente si ganas poco. Funciona desde cualquier punto de partida — lo importante es el sistema, no el monto." },
    { q: "¿Necesito conocimientos previos de finanzas?", a: "Cero. Está escrito para alguien que nunca ha leído un libro de finanzas. Sin tecnicismos ni fórmulas." },
    { q: "¿Funciona para ingresos variables (freelancers, ventas)?", a: "Sí. El Módulo 3 tiene una sección específica para presupuesto con ingresos que no son fijos." },
    { q: "¿Las herramientas funcionan en cualquier país de Latinoamérica?", a: "Sí. Los principios son universales, los ejemplos adaptados a la realidad latinoamericana." },
    { q: "¿Cuánto tiempo necesito dedicarle?", a: "30 minutos al día. Son 7 módulos — una semana si vas uno por día. Acceso de por vida, así que puedes ir a tu ritmo." },
    { q: "¿Es solo teoría o tiene herramientas prácticas?", a: "Todo práctico. Cada módulo incluye plantillas y ejercicios listos para aplicar ese mismo día." },
    { q: "¿Y si ya intenté otros métodos y no funcionaron?", a: "La mayoría fallan porque ignoran la parte emocional del dinero. Este sistema empieza exactamente ahí." },
  ];
  return (
    <section className="py-20 md:py-24" style={{ background: C.bg }}>
      <Reveal className="mx-auto max-w-3xl px-6">
        <h2 className="text-center font-ms-head font-bold text-3xl md:text-4xl mb-10" style={{ color: C.blueDark }}>
          Preguntas frecuentes
        </h2>
        <div className="space-y-3">
          {items.map((it) => (
            <details
              key={it.q}
              className="ms-faq group rounded-xl overflow-hidden"
              style={{ background: C.white, border: `1px solid ${C.border}` }}
            >
              <summary
                className="cursor-pointer list-none flex items-center justify-between gap-4 px-5 py-4 font-ms-head font-semibold text-[15px] md:text-base"
                style={{ color: C.text }}
              >
                <span className="group-open:text-white" style={{ transition: "color .25s ease" }}>
                  {it.q}
                </span>
                <span
                  aria-hidden
                  className="flex-shrink-0 text-xl transition-transform duration-300 group-open:rotate-180"
                  style={{ color: C.blue }}
                >
                  ▾
                </span>
              </summary>
              <div className="px-5 pb-5 pt-1 text-[14px] md:text-[15px] leading-relaxed">{it.a}</div>
              <style>{`
                .ms-faq[open] > summary { background: ${C.blue}; color: #fff; }
                .ms-faq[open] > summary span:last-child { color: #fff; }
              `}</style>
            </details>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

/* =========================== 14. INVESTMENT =========================== */
function Investment() {
  return (
    <section className="py-20 md:py-24" style={{ background: C.white }}>
      <Reveal className="mx-auto max-w-xl px-6">
        <div
          className="rounded-2xl p-8 md:p-10 text-center"
          style={{
            background: C.white,
            border: `1px solid ${C.border}`,
            boxShadow: "0 4px 40px rgba(33,150,243,0.10)",
          }}
        >
          <p className="font-ms-body font-semibold text-xs uppercase" style={{ color: C.red, letterSpacing: "2px" }}>
            OFERTA DE LANZAMIENTO
          </p>
          <h2 className="mt-3 font-ms-head font-extrabold text-3xl md:text-4xl" style={{ color: C.text }}>
            La inversión
          </h2>

          <div className="mt-5 space-y-3 text-left text-[15px] leading-relaxed">
            <p>Otros cursos de finanzas cobran entre $200 y $500. Y sí, el contenido de este sistema vale ese precio.</p>
            <p>Pero sé que si necesitas organizar tu dinero, probablemente no tienes ese extra tirado por ahí.</p>
          </div>

          <div className="mt-8">
            <p className="text-lg line-through" style={{ color: "rgba(33,33,33,0.40)" }}>$65 USD</p>
            <p
              className="font-ms-num font-bold mt-1"
              style={{ color: C.blueDark, fontSize: "clamp(3.5rem, 14vw, 4.5rem)", lineHeight: 1 }}
            >
              $5 USD
            </p>
            <p className="mt-3 text-sm">Menos de lo que cuesta un café con leche.</p>
          </div>

          <div className="mt-8">
            <Cta full anchor>Acceso inmediato por $5 USD</Cta>
            <p className="mt-3 text-[13px]">Pago único · Garantía 7 días · Acceso de por vida</p>
          </div>

          <div
            className="mt-8 rounded-lg p-4 text-left text-[13px] leading-relaxed flex gap-3"
            style={{ background: "#FFF8E1", border: `1px solid ${C.gold}` }}
          >
            <span>⚠️</span>
            <span>
              <strong>Precio temporal:</strong> una vez que complete esta etapa de validación, el precio
              sube a $35 USD y no baja.
            </span>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* =========================== 15. GUARANTEE =========================== */
function Guarantee() {
  return (
    <section className="py-14 md:py-20" style={{ background: C.bg }}>
      <Reveal className="mx-auto max-w-2xl px-6">
        <div
          className="rounded-2xl p-6 md:p-8 text-center"
          style={{
            background: C.white,
            border: `2px solid ${C.gold}`,
            boxShadow: "0 4px 24px rgba(212,175,55,0.18)",
          }}
        >
          <h2 className="font-ms-head font-bold text-xl md:text-2xl" style={{ color: C.text }}>
            Garantía "Tranquilidad Total" — 7 días
          </h2>

          <img
            src={garantiaBadges}
            alt="Tu compra es 100% segura · 7 días de garantía · sello de calidad satisfacción garantizada"
            loading="lazy"
            width={620}
            height={284}
            className="mx-auto mt-4 w-full max-w-xl h-auto drop-shadow-lg"
          />

          <div className="mt-5 space-y-4 text-left text-[15px] leading-relaxed">
            <p>
              Prueba todo el sistema completo durante 7 días. Si no ves claridad en tus gastos, no
              sientes que funciona para ti, o simplemente no es lo que esperabas — escríbeme a{" "}
              <strong>Winningmetodos@gmail.com</strong> y te devuelvo el 100% de tu dinero.
            </p>
            <p>
              Sin preguntas. Sin trámites. Solo escribe <strong>"reembolso"</strong> y te proceso el
              pago ese mismo día.
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* =========================== 16. FINAL CTA =========================== */
function FinalCta() {
  return (
    <section
      className="py-20 md:py-24"
      style={{ background: `linear-gradient(180deg, ${C.blue}, ${C.blueDark})`, color: C.white }}
    >
      <Reveal className="mx-auto max-w-3xl px-6 text-center">
        <h2
          className="font-ms-head font-extrabold text-white"
          style={{ fontSize: "clamp(2rem, 6vw, 2.75rem)", letterSpacing: "-0.02em", lineHeight: 1.05 }}
        >
          ¿Listo para dejar el
          <br />
          caos financiero atrás?
        </h2>
        <p className="mt-5 text-[15px] md:text-lg" style={{ color: "rgba(255,255,255,0.88)" }}>
          Si llegaste hasta aquí, es porque realmente quieres cambiar tu situación financiera. Y eso
          ya te pone por delante del 80% de la gente.
        </p>

        <div
          className="mt-10 grid gap-5 md:grid-cols-2 rounded-2xl p-6 md:p-8 text-left"
          style={{ background: "rgba(255,255,255,0.10)", border: "1px solid rgba(255,255,255,0.15)" }}
        >
          <div>
            <p className="font-ms-body font-bold text-xs uppercase mb-4" style={{ color: "#FFCDD2", letterSpacing: "2px" }}>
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
                  <span style={{ color: C.red }}>✕</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-ms-body font-bold text-xs uppercase mb-4" style={{ color: "#C8E6C9", letterSpacing: "2px" }}>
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
                  <span style={{ color: "#A5D6A7" }}>✓</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-10 text-[15px] md:text-lg" style={{ color: "rgba(255,255,255,0.88)" }}>
          Puedes seguir esperando que mágicamente se solucione...
          <br />
          o puedes invertir $5 en el sistema que ya ayudó a 2,847 personas a salir del caos.
        </p>

        <div className="mt-8 mx-auto max-w-md flex flex-col items-center gap-3">
          <Cta full anchor>Quiero acceso inmediato · $5 USD</Cta>
          <p className="text-[13px]" style={{ color: "rgba(255,255,255,0.78)" }}>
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
        <p className="font-ms-head font-bold text-lg">ROMPE EL CICLO DE QUEDARTE SIN DINERO</p>
        <p className="text-[13px] leading-relaxed" style={{ color: "rgba(255,255,255,0.60)" }}>
          Los resultados individuales pueden variar. Este ebook provee educación financiera general,
          no asesoría financiera profesional.
        </p>
        <p className="text-[13px]" style={{ color: "rgba(255,255,255,0.70)" }}>
          Soporte: <strong>Winningmetodos@gmail.com</strong>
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
