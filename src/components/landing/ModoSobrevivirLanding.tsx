import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Check, X, ShieldCheck, Sparkles, Flame, Clock, Lock, Users, Zap } from "lucide-react";
import heroMockup from "@/assets/hero-mockup.png";
import billeteraComparaciones from "@/assets/billetera-comparaciones.png";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const PRICING_ANCHOR = "#checkout";
// TODO: reemplazar con la URL real del checkout de pago
const CHECKOUT_URL = "#checkout";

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
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return { ref, visible };
}

/** Resalta el precio (ej. "$5") en rojo y un poco más grande dentro del label */
function renderCtaLabel(label: string) {
  const parts = label.split(/(\$\d+)/g);
  return parts.map((part, i) =>
    /^\$\d+$/.test(part) ? (
      <span
        key={i}
        className="text-red-500 font-extrabold text-lg sm:text-xl"
      >
        {part}
      </span>
    ) : (
      <span key={i}>{part}</span>
    )
  );
}

function CTA({
  label,
  sub,
  href = CHECKOUT_URL,
}: {
  label: string;
  sub?: string;
  href?: string;
}) {
  return (
    <div className="flex flex-col items-center gap-3 w-full">
      <Button
        variant="hero"
        size="xl"
        asChild
        className="shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all w-full sm:w-auto max-w-full h-auto min-h-12 py-3 px-5 sm:px-10 whitespace-normal text-center leading-snug text-sm sm:text-base animate-cta-shake"
      >
        <a href={href}>
          <span className="break-words">{renderCtaLabel(label)}</span>
          <ArrowRight className="ml-1 h-5 w-5 flex-shrink-0" />
        </a>
      </Button>
      {sub && (
        <p className="text-xs text-muted-foreground flex items-center gap-2 text-center px-2">
          <Lock className="h-3 w-3 flex-shrink-0" /> <span>{sub}</span>
        </p>
      )}
    </div>
  );
}

export function ModoSobrevivirLanding() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <TopBar />
      <Hero />
      <Hook />
      <Stats />
      <Insight />
      <Authority />
      <Product />
      <MidCTA />
      <Modules />
      <Bonus />
      <Testimonials />
      <TestimonialsCTA />
      <Faq />
      <Pricing />
      <Guarantee />
      <FinalCTA />
      <Footer />
    </div>
  );
}

/* ---------- Top urgency bar ---------- */
function TopBar() {
  return (
    <div className="w-full bg-foreground text-background py-2 px-3">
      <div className="mx-auto max-w-5xl flex items-center justify-center gap-2 text-center">
        <Flame className="h-3.5 w-3.5 text-orange-400 flex-shrink-0 animate-pulse" />
        <div className="flex flex-col text-[11px] sm:text-xs font-bold leading-[1.1] uppercase tracking-wide">
          <span>Precio de lanzamiento:</span>
          <span className="text-primary">$5 USD</span>
        </div>
      </div>
    </div>
  );
}

/* ---------- Hero ---------- */
function Hero() {
  return (
    <section className="relative overflow-hidden pt-10 pb-14 sm:pt-16 sm:pb-20 md:pt-24 md:pb-28">
      <div
        className="absolute inset-0 top-[20%] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 40%, oklch(0.94 0.08 80 / 0.6), transparent 70%)",
        }}
      />
      <div className="relative mx-auto max-w-4xl px-5 sm:px-6 text-center">

        <h1
          className="text-muted-foreground tracking-tight md:text-5xl lg:text-6xl opacity-0 animate-fade-up font-bold py-0 font-sans text-2xl my-0 mt-0 mb-0"
          style={{ lineHeight: 1.1, letterSpacing: "-0.025em", textWrap: "balance" }}
        >
          Descubre cómo ahorrar dinero aunque ganes poco y no te alcance para nada
        </h1>

        <p
          className="mx-auto mt-5 sm:mt-6 max-w-2xl sm:text-base md:text-lg text-muted-foreground opacity-0 animate-fade-up-delay text-base"
          style={{ textWrap: "pretty" }}
        >
          Un método simple para organizar lo que ganas, controlar en qué lo gastas y empezar a ahorrar — sin necesitar ganar más.
        </p>

        <div className="mt-8 sm:mt-10 opacity-0 animate-fade-up-delay">
          <img
            src={heroMockup}
            alt="Mujer mostrando guía práctica para ahorrar y administrar tus finanzas"
            className="mx-auto w-full max-w-2xl rounded-2xl shadow-xl"
            loading="eager"
          />
        </div>

        <div className="mt-8 sm:mt-10 opacity-0 animate-fade-up-delay px-2 sm:px-0">
          <CTA label="Quiero acceso al sistema · $5" href={PRICING_ANCHOR} />
        </div>

        <div className="mt-8 sm:mt-10 flex items-center justify-center gap-x-4 gap-y-2 text-[11px] sm:text-xs text-muted-foreground flex-wrap">
          <span className="flex items-center gap-1.5"><Users className="h-3.5 w-3.5 text-primary" /> + 2847 personas satisfechas</span>
          <span className="flex items-center gap-1.5"><ShieldCheck className="h-3.5 w-3.5 text-primary" /> 7 días garantía</span>
          <span className="flex items-center gap-1.5"><Zap className="h-3.5 w-3.5 text-primary" /> Acceso Inmediato</span>
        </div>
      </div>
    </section>
  );
}

/* ---------- Hook ---------- */
function Hook() {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <section className="py-20 md:py-28 bg-surface">
      <div
        ref={ref}
        className="mx-auto max-w-2xl px-6"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(20px)",
          transition: "all 0.7s cubic-bezier(0.2, 0.8, 0.2, 1)",
        }}
      >
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-8 text-center" style={{ letterSpacing: "-0.02em" }}>
          ¿Te suena familiar esto?
        </h2>
        <div className="space-y-5 text-base md:text-lg text-foreground/85 leading-relaxed">
          <p>
            Es viernes por la noche. Revisas tu cuenta bancaria y piensas:{" "}
            <em className="text-foreground">"¿En qué carajo gasté tanto dinero esta semana?"</em>
          </p>
          <p>Sabes que no compraste nada "grande", pero de alguna manera, otra vez, el dinero se evaporó.</p>
          <p>
            El delivery de ayer. Los cafés de la mañana. Esa compra "pequeñita" en Instagram que te convenció con un 50% de descuento. El Uber porque "solo por esta vez".
          </p>
          <p>Y ahí estás otra vez, calculando si te alcanza para llegar a fin de mes.</p>
          <p className="text-2xl md:text-3xl font-bold text-foreground pt-4 text-center" style={{ letterSpacing: "-0.02em" }}>
            No estás solo. Y no es tu culpa.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ---------- Stats ---------- */
function Stats() {
  const stats = [
    { n: "67%", t: "gasta sin llevar control de en qué se va su dinero" },
    { n: "71%", t: "hace compras impulsivas al menos 3 veces por semana" },
    { n: "84%", t: "siente ansiedad cuando piensa en sus finanzas" },
    { n: "89%", t: "no tiene ni $200 USD guardados para emergencias" },
  ];
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mx-auto max-w-2xl text-center mb-14">
          <h2 className="text-2xl md:text-4xl font-semibold tracking-tight" style={{ letterSpacing: "-0.02em" }}>
            La verdad que nadie te dice sobre el dinero en Latinoamérica
          </h2>
          <p className="mt-4 text-muted-foreground">
            Según el último estudio de CAF (Banco de Desarrollo de América Latina), el{" "}
            <strong className="text-foreground">78% de los adultos</strong> en la región vive con estrés financiero constante.
          </p>
          <p className="mt-3 text-muted-foreground">
            No porque ganen poco necesariamente. <br />
            Porque <strong className="text-foreground">nadie nos enseñó a manejar el dinero emocionalmente.</strong>
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s) => (
            <div
              key={s.n}
              className="rounded-2xl border border-border bg-card p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-2 mb-3">
                <Flame className="h-4 w-4 text-orange-500" />
                <span className="text-3xl font-bold text-foreground">{s.n}</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.t}</p>
            </div>
          ))}
        </div>

        <p className="text-center mt-12 text-lg font-medium text-foreground">
          Pero aquí viene lo que más duele...
        </p>
      </div>
    </section>
  );
}

/* ---------- Insight ---------- */
function Insight() {
  const list = [
    "Inflación que varía mes a mes",
    "Ingresos que no siempre son fijos",
    'Familiares que "necesitan un préstamo"',
    "Tentaciones de redes sociales 24/7",
    "Una cultura donde disfrutar el dinero está súper normalizado",
  ];
  return (
    <section className="py-20 md:py-28 bg-foreground text-background">
      <div className="mx-auto max-w-3xl px-6">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6 text-center" style={{ letterSpacing: "-0.025em", textWrap: "balance" }}>
          El problema no es tu salario. <span className="text-primary">Es el caos.</span>
        </h2>
        <div className="space-y-5 text-background/80 text-base md:text-lg leading-relaxed">
          <p>
            ¿Has notado que hay personas que ganan menos que tú y tienen su dinero más organizado? ¿Que hay gente con sueldos básicos que logra ahorrar mientras tú, que "ganas bien", llegas justo a fin de mes?
          </p>
          <p className="text-background">
            <strong>La diferencia no está en cuánto ganas. Está en cómo organizas lo que ganas.</strong>
          </p>
          <p>
            Y los consejos financieros de Google no te van a ayudar. Fueron escritos por estadounidenses, para estadounidenses, con estabilidad económica estadounidense.
          </p>
          <p>Aquí vivimos con:</p>
          <ul className="space-y-2 pl-1">
            {list.map((i) => (
              <li key={i} className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                <span>{i}</span>
              </li>
            ))}
          </ul>
          <p className="pt-4 text-xl font-semibold text-background text-center">
            Por eso necesitas algo diferente. Necesitas un sistema hecho para nuestra realidad.
          </p>
          <div className="flex justify-center pt-6">
            <img
              src={billeteraComparaciones}
              alt="Comparación: caos de bolsillo vs control total de tu dinero"
              className="w-full max-w-sm rounded-2xl shadow-lg"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Authority ---------- */
function Authority() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-6">
        <div className="rounded-3xl border border-border bg-card p-8 md:p-12 shadow-sm">
          <span className="text-xs font-semibold uppercase tracking-wider text-primary">Sobre el creador</span>
          <h2 className="mt-3 text-2xl md:text-3xl font-semibold tracking-tight" style={{ letterSpacing: "-0.02em" }}>
            ¿Y quién soy yo para decirte esto?
          </h2>
          <div className="mt-6 space-y-4 text-base text-foreground/85 leading-relaxed">
            <p>
              Me llamo <strong>Thayson</strong> y en los últimos 8 años ayudé a más de{" "}
              <strong className="text-primary">2,800 personas</strong> a salir del caos financiero.
            </p>
            <p>
              No soy economista con teorías de universidad. Soy alguien que también llegó a diciembre sin entender cómo se fue el dinero, que estudió qué funciona de verdad en nuestra región, y que armó un sistema que hoy usan miles de personas.
            </p>
            <p>
              Lo que aprendí en ese proceso fue que el problema nunca fue no saber sobre finanzas. El problema es que nadie nos enseñó a manejar nuestras emociones con el dinero.
            </p>
            <p className="text-foreground font-semibold">Por eso creé MODO SOBREVIVIR 2026.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Product ---------- */
function Product() {
  const features = [
    "Saber exactamente en qué gastas (sin apps complicadas)",
    "Controlar compras impulsivas (sin prohibirte todo)",
    "Ahorrar aunque ganes poco (con micro-métodos que sí funcionan)",
    "Dejar de sufrir cada fin de mes (sistema de emergencia incluido)",
    "Sentir control emocional sobre tu dinero (por primera vez en años)",
  ];
  return (
    <section className="py-20 md:py-28 bg-surface">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight" style={{ letterSpacing: "-0.02em" }}>
          No es otro curso aburrido sobre inversiones que no puedes pagar.
        </h2>
        <p className="mt-4 text-muted-foreground text-lg">Es el sistema anti-caos que te ayuda a:</p>

        <ul className="mt-10 grid gap-3 text-left max-w-xl mx-auto">
          {features.map((f) => (
            <li
              key={f}
              className="flex items-start gap-3 rounded-xl bg-card border border-border px-5 py-4 shadow-sm"
            >
              <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Check className="h-3.5 w-3.5" />
              </span>
              <span className="text-foreground/90">{f}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Mid CTA ---------- */
function MidCTA() {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <CTA label="Sí, quiero este sistema para mí · $5" sub="Acceso inmediato · Garantía 7 días sin preguntas" />
      </div>
    </section>
  );
}

/* ---------- Modules ---------- */
function Modules() {
  const mods = [
    { n: 1, t: "EL RESET FINANCIERO", d: 'Te ayudo a descubrir exactamente qué está destruyendo tu dinero. Incluye el test "¿Qué tan caótico está tu dinero?"' },
    { n: 2, t: "SISTEMA ANTI-GASTOS IMPULSIVOS", d: 'La Regla de las 24 horas, cómo TikTok e Instagram manipulan tus decisiones de compra, y el reto "7 días sin compras innecesarias".' },
    { n: 3, t: "PRESUPUESTO SIMPLE PARA GENTE NORMAL", d: "Método 50/30/20 adaptado para Latinoamérica + imprimible. Todo listo en 10 minutos por semana." },
    { n: 4, t: "SOBREVIVIR A FIN DE MES", d: 'Plan "15 días supervivencia" + lista de gastos eliminables + método "modo emergencia".' },
    { n: 5, t: "AHORRAR AUNQUE GANES POCO", d: 'Micro ahorro + método redondeo + retos ($1 diario, "no delivery", "fin de semana barato"). Victorias pequeñas que se sienten grandes.' },
    { n: 6, t: "DEUDAS Y ANSIEDAD FINANCIERA", d: "Método bola de nieve simple + cómo negociar pagos + tracker de deuda motivacional." },
    { n: 7, t: "PLAN 2026 — DINERO MÁS INTELIGENTE", d: "Plan 90 días + calendario financiero mensual + primeros ingresos extra simples + fondo de emergencia básico." },
  ];
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-5xl px-6">
        <div className="text-center mb-14 max-w-2xl mx-auto">
          <span className="text-xs font-semibold uppercase tracking-wider text-primary">Qué hay adentro</span>
          <h2 className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight" style={{ letterSpacing: "-0.02em" }}>
            7 módulos. Todo práctico. Cero relleno.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {mods.map((m) => (
            <article
              key={m.n}
              className="group rounded-2xl border border-border bg-card p-6 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all"
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary text-sm font-bold">
                  {String(m.n).padStart(2, "0")}
                </span>
                <span className="text-xs uppercase tracking-wider text-muted-foreground">Módulo {m.n}</span>
              </div>
              <h3 className="text-base font-semibold text-foreground mb-2">{m.t}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{m.d}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Bonus ---------- */
function Bonus() {
  const bonuses = [
    { t: "Comidas Baratas Que Sí Llenan", d: "Ideas low budget + cómo hacer el súper de forma inteligente" },
    { t: "Apps Gratis Que Te Salvan Dinero", d: "Cashback + control de gastos + descuentos reales probados" },
    { t: "Modo Detox Financiero 7 Días", d: "Challenge que puedes hacer con alguien más (pareja, amigo, familiar)" },
  ];
  return (
    <section className="py-20 md:py-28 bg-surface">
      <div className="mx-auto max-w-4xl px-6">
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 text-primary px-3 py-1 text-xs font-semibold uppercase tracking-wider">
            🎁 Bonus incluidos · valor total $67
          </span>
          <h2 className="mt-4 text-3xl md:text-4xl font-semibold tracking-tight" style={{ letterSpacing: "-0.02em" }}>
            Tres regalos que ya valen más que el precio
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {bonuses.map((b, i) => (
            <div key={b.t} className="rounded-2xl border border-border bg-card p-6 shadow-sm">
              <div className="text-xs font-semibold text-primary mb-2">BONUS #{i + 1}</div>
              <h3 className="font-semibold text-foreground mb-2">{b.t}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{b.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Testimonials ---------- */
function Testimonials() {
  const items = [
    {
      q: "Pensé que era otro PDF más, pero las herramientas de Google Sheets me cambiaron la vida. Por primera vez en 3 años veo claramente adónde va mi dinero. Llevo 23 días sin compras impulsivas y ahorré $180 este mes.",
      a: "Ana M.", age: "31 años",
    },
    {
      q: "Lo que más me gustó es que no me prohíbe nada. Sigo saliendo con amigos, pero ahora sé cuándo puedo y cuándo no. El módulo de ansiedad financiera me cambió: antes sufría cada vez que veía mi cuenta, hoy la reviso sin miedo.",
      a: "Carlos R.", age: "28 años",
    },
    {
      q: "Trabajo en finanzas y mi dinero personal era un desastre — la ironía total. El sistema es súper visual y práctico. En 3 semanas organicé todo y ya tengo mi primer fondo de emergencia de $300.",
      a: "María José", age: "35 años",
    },
    {
      q: "El bonus de apps me ahorró como $50 el primer mes. Y el detox financiero lo hice con mi novia, fue divertido y nos ayudó a los dos. Nada de teoría que no sirve, puro contenido real.",
      a: "Roberto P.", age: "29 años",
    },
    {
      q: "Honestamente pensé que con mi sueldo de profesora no iba a poder ahorrar nada. Los micro-retos funcionan increíble. El de $1 diario parece tonto pero en 2 meses ya tengo $78 guardados sin sentirlo.",
      a: "Fernanda L.", age: "26 años",
    },
  ];
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center mb-12 max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight" style={{ letterSpacing: "-0.02em" }}>
            Lo que dice la gente que ya está adentro
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((t) => (
            <figure
              key={t.a}
              className="rounded-2xl border border-border bg-card p-6 shadow-sm flex flex-col"
            >
              <div className="text-primary mb-3 text-lg">★★★★★</div>
              <blockquote className="text-sm text-foreground/85 leading-relaxed flex-1">
                "{t.q}"
              </blockquote>
              <figcaption className="mt-5 pt-4 border-t border-border text-sm">
                <div className="font-semibold text-foreground">{t.a}</div>
                <div className="text-xs text-muted-foreground">{t.age}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialsCTA() {
  return (
    <section className="pb-16">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <CTA label="Quiero resultados como estos" />
        <p className="mt-4 text-sm text-muted-foreground">
          Únete a más de <strong className="text-foreground">2,847 personas</strong> que ya recuperaron el control de su dinero.
        </p>
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */
function Faq() {
  const items = [
    { q: "¿Esto funciona si gano muy poco?", a: "Sí, de hecho está pensado para ingresos modestos. No te pido que ahorres el 50% de tu sueldo como otros cursos. Te enseño a organizar lo que ya tienes." },
    { q: "¿Necesito conocimientos previos de finanzas?", a: "Para nada. Está hecho para gente normal, sin jerga financiera complicada. Si sabes usar WhatsApp, puedes usar esto." },
    { q: "¿Funciona para ingresos variables (freelancers, ventas)?", a: "Absolutamente. Hay un módulo específico para presupuesto con ingresos que varían cada mes." },
    { q: "¿Las herramientas funcionan en cualquier país de Latinoamérica?", a: "Sí. Las plantillas son editables y las puedes adaptar a tu moneda. Está probado en México, Colombia, Perú, Argentina y Chile." },
    { q: "¿Cuánto tiempo necesito dedicarle?", a: "La configuración inicial toma unas 2 horas un fin de semana. Después del setup, 15-20 minutos por semana es todo lo que necesitas." },
    { q: "¿Es solo teoría o tiene herramientas prácticas?", a: "90% herramientas prácticas. PDFs editables, trackers, todo listo para usar desde el día 1." },
    { q: "¿Y si ya intenté otros métodos y no funcionaron?", a: "Ese es exactamente el punto. Los métodos que probaste antes probablemente fueron diseñados para otro contexto económico. Este está construido desde cero para cómo vivimos y gastamos en Latinoamérica." },
  ];
  return (
    <section className="py-20 md:py-28 bg-surface">
      <div className="mx-auto max-w-2xl px-6">
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-center mb-10" style={{ letterSpacing: "-0.02em" }}>
          Preguntas frecuentes
        </h2>
        <Accordion type="single" collapsible className="space-y-2">
          {items.map((it, i) => (
            <AccordionItem
              key={i}
              value={`item-${i}`}
              className="rounded-xl border border-border bg-card px-5 [&:last-child]:border-b"
            >
              <AccordionTrigger className="text-left text-base font-medium">{it.q}</AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                {it.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

/* ---------- Pricing ---------- */
function Pricing() {
  return (
    <section id="checkout" className="py-20 md:py-28">
      <div className="mx-auto max-w-2xl px-6">
        <div className="rounded-3xl border-2 border-primary/20 bg-card p-8 md:p-12 shadow-xl relative overflow-hidden">
          <div
            className="absolute inset-0 pointer-events-none opacity-50"
            style={{
              background: "radial-gradient(ellipse at top, oklch(0.62 0.17 230 / 0.08), transparent 70%)",
            }}
          />
          <div className="relative text-center">
            <span className="inline-block rounded-full bg-orange-500/10 text-orange-600 dark:text-orange-400 px-3 py-1 text-xs font-bold uppercase tracking-wider mb-4">
              Oferta de lanzamiento
            </span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight" style={{ letterSpacing: "-0.02em" }}>
              La inversión
            </h2>
            <p className="mt-4 text-muted-foreground">
              Otros cursos de finanzas cobran entre $200 y $500. Y sí, el contenido de este sistema vale ese precio.
            </p>
            <p className="mt-3 text-muted-foreground">
              Pero sé que si necesitas organizar tu dinero, probablemente no tienes $300 "extra" tirados por ahí.
            </p>

            <div className="mt-10 flex items-baseline justify-center gap-4">
              <span className="text-2xl text-muted-foreground line-through">$35</span>
              <span className="text-6xl md:text-7xl font-bold text-foreground tracking-tight">$5</span>
              <span className="text-base text-muted-foreground">USD</span>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">Menos de lo que cuesta un café con leche.</p>

            <div className="mt-8">
              <CTA label="Acceso inmediato por $5" sub="Pago único · Garantía 7 días" />
            </div>

            <div className="mt-8 rounded-xl bg-orange-500/5 border border-orange-500/20 p-4 text-left">
              <p className="text-sm text-foreground/85 leading-relaxed">
                <strong className="text-orange-600 dark:text-orange-400">⚠️ Precio temporal:</strong> este precio de lanzamiento es solo mientras valido el sistema con los primeros usuarios. Una vez que complete esta etapa, el precio sube a <strong>$35 y no baja</strong>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Guarantee ---------- */
function Guarantee() {
  return (
    <section className="py-16 bg-surface">
      <div className="mx-auto max-w-3xl px-6">
        <div className="rounded-3xl border border-border bg-card p-8 md:p-10 flex flex-col md:flex-row gap-6 items-center text-center md:text-left shadow-sm">
          <div className="flex-shrink-0 h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center">
            <ShieldCheck className="h-10 w-10 text-primary" />
          </div>
          <div>
            <h3 className="text-xl md:text-2xl font-semibold text-foreground">
              Garantía "Tranquilidad Total" — 7 días
            </h3>
            <p className="mt-3 text-sm text-foreground/80 leading-relaxed">
              Prueba todo el sistema completo durante 7 días. Si no ves claridad en tus gastos, no sientes que funciona para ti, o simplemente no es lo que esperabas — escríbeme y te devuelvo el 100% de tu dinero.
            </p>
            <p className="mt-3 text-sm font-medium text-foreground">
              Sin preguntas. Sin trámites. Solo escribe "reembolso" y te proceso el pago ese mismo día.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Final CTA ---------- */
function FinalCTA() {
  const out = [
    "Estrés cada fin de mes",
    '"¿En qué gasté tanto?"',
    "Compras que después lamentas",
    "Ansiedad cada vez que abres tu banco",
    "Vivir al día sin saber por qué",
  ];
  const in_ = [
    "Claridad total sobre tu dinero",
    "Control emocional real",
    "Un sistema que corre en piloto automático",
    "Tranquilidad financiera — por primera vez en años",
    "Herramientas que sí vas a usar",
  ];
  return (
    <section className="py-20 md:py-28 bg-foreground text-background">
      <div className="mx-auto max-w-4xl px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight" style={{ letterSpacing: "-0.025em", textWrap: "balance" }}>
            ¿Listo para dejar el caos financiero atrás?
          </h2>
          <p className="mt-5 text-background/70 max-w-2xl mx-auto">
            Si llegaste hasta aquí, es porque realmente quieres cambiar tu situación financiera. Y eso ya te pone por delante del 80% de la gente.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5 mb-12">
          <div className="rounded-2xl border border-background/10 bg-background/5 p-6">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-background/60 mb-4">Ya no más</h4>
            <ul className="space-y-3">
              {out.map((i) => (
                <li key={i} className="flex items-start gap-3 text-background/85">
                  <X className="h-5 w-5 mt-0.5 text-red-400 flex-shrink-0" />
                  <span>{i}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-primary/30 bg-primary/10 p-6">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-primary mb-4">Es momento de tener</h4>
            <ul className="space-y-3">
              {in_.map((i) => (
                <li key={i} className="flex items-start gap-3 text-background">
                  <Check className="h-5 w-5 mt-0.5 text-primary flex-shrink-0" />
                  <span>{i}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="text-center">
          <p className="text-background/70 mb-8 max-w-xl mx-auto">
            Puedes seguir esperando que mágicamente se solucione... o puedes invertir <strong className="text-background">$5</strong> en el sistema que ya ayudó a <strong className="text-background">2,847 personas</strong> a salir del caos.
          </p>
          <Button
            variant="hero"
            size="xl"
            asChild
            className="shadow-xl shadow-primary/30 w-full sm:w-auto max-w-full h-auto min-h-12 py-3 px-5 sm:px-10 whitespace-normal text-center leading-snug text-sm sm:text-base animate-cta-shake"
          >
            <a href={CHECKOUT_URL}>
              <span className="break-words">
                Quiero acceso inmediato ·{" "}
                <span className="text-red-500 font-extrabold text-lg sm:text-xl">$5</span>
              </span>
              <ArrowRight className="ml-1 h-5 w-5 flex-shrink-0" />
            </a>
          </Button>
          <p className="mt-5 text-xs text-background/60">
            Acceso inmediato después del pago · Garantía 7 días sin preguntas · Solo $5 USD
          </p>
          <p className="mt-4 text-[11px] sm:text-xs text-orange-300 flex items-center justify-center gap-2 text-center leading-tight">
            <Clock className="h-3.5 w-3.5 flex-shrink-0" />
            <span>Precio de lanzamiento:<br />$5 USD</span>
          </p>
        </div>
      </div>
    </section>
  );
}

/* ---------- Footer ---------- */
function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <div className="mx-auto max-w-6xl px-6 text-center">
        <p className="text-sm font-semibold text-foreground">MODO SOBREVIVIR 2026</p>
      </div>
    </footer>
  );
}
