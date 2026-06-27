import { createFileRoute } from "@tanstack/react-router";
import { ModoSobrevivirLanding } from "@/components/landing/ModoSobrevivirLanding";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ROMPE EL CICLO DE QUEDARTE SIN DINERO — Sal del caos financiero por solo $5" },
      {
        name: "description",
        content:
          "El sistema anti-caos que ya ayudó a más de 2,847 personas en Latinoamérica a organizar su dinero, controlar gastos impulsivos y ahorrar — sin prohibirte nada.",
      },
      { property: "og:title", content: "ROMPE EL CICLO DE QUEDARTE SIN DINERO — Sal del caos financiero" },
      {
        property: "og:description",
        content:
          "Por qué hay gente que gana menos que tú y ahorra más. El sistema que funciona en nuestra realidad.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return <ModoSobrevivirLanding />;
}
