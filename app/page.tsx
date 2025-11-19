import { Hero } from "@/components/Hero";
import { ImplementationRoadmap } from "@/components/ImplementationRoadmap";
import { LevelSections } from "@/components/LevelSection";
import { NormativeTable } from "@/components/NormativeTable";
import { VerificationChecklist } from "@/components/VerificationChecklist";

export default function Page() {
  return (
    <main className="flex min-h-screen flex-col">
      <Hero />
      <Intro />
      <LevelSections />
      <ImplementationRoadmap />
      <NormativeTable />
      <VerificationChecklist />
      <Footer />
    </main>
  );
}

function Intro() {
  const highlights = [
    "Actualización bibliográfica con fuentes publicadas entre 2015 y 2024, verificadas mediante DOI, ISBN o enlaces oficiales.",
    "Articulación concreta con los Derechos Básicos de Aprendizaje, Estándares Básicos de Competencias y políticas distritales vigentes.",
    "Secuencias didácticas y estrategias diferenciadas por nivel escolar que integran artes, STEM, memoria histórica y liderazgo juvenil.",
    "Instrumentos de evaluación formativa y modelos de gestión que aseguran seguimiento, participación y sostenibilidad."
  ];

  return (
    <section className="px-4 md:px-12 lg:px-24 py-16 bg-white">
      <div className="max-w-6xl mx-auto grid gap-8 md:grid-cols-[1.25fr_0.75fr] items-start">
        <div className="space-y-5">
          <h2 className="text-3xl font-semibold text-primary">Propósito</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Acompañar a instituciones oficiales de Bogotá en la consolidación de un modelo curricular transversal que
            garantice la implementación efectiva de la Cátedra de Estudios Afrocolombianos (CEA), acorde con las
            obligaciones legales, los estándares nacionales y las demandas de las comunidades afrodescendientes
            locales.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            El plan responde a diagnósticos recientes que evidencian brechas en la integración curricular, la
            disponibilidad de recursos y la formación docente. Se prioriza el trabajo colaborativo con familias, líderes
            comunitarios y entidades distritales para asegurar pertinencia cultural.
          </p>
        </div>
        <aside className="bg-neutral rounded-3xl p-6 space-y-4 border border-slate-200">
          <h3 className="text-xl font-semibold text-secondary">Elementos diferenciadores</h3>
          <ul className="space-y-3 text-sm text-slate-700">
            {highlights.map((item) => (
              <li key={item} className="flex items-start gap-3 leading-relaxed">
                <span className="mt-[0.45rem] h-1.5 w-1.5 rounded-full bg-accent" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-primary text-white px-4 md:px-12 lg:px-24 py-10">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <p className="text-sm text-white/80">
          Design Arena · Transversalización CEA · Bogotá D.C. · {new Date().getFullYear()}
        </p>
        <nav className="flex gap-4 text-sm">
          <a href="#planes" className="hover:text-accent transition">
            Planes por nivel
          </a>
          <a href="#normativa" className="hover:text-accent transition">
            Normativa
          </a>
          <a href="#verificacion" className="hover:text-accent transition">
            Verificación
          </a>
        </nav>
      </div>
    </footer>
  );
}
