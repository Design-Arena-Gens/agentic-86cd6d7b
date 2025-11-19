const roadmap = [
  {
    title: "Diagnóstico participativo inicial",
    items: [
      "Aplicar encuestas rápidas a docentes, estudiantes y familias afrodescendientes para identificar prácticas existentes y brechas (R2, R7).",
      "Revisar el PEI, planes de estudio y manuales de convivencia para ubicar nodos de transversalización.",
      "Construir una línea de base con indicadores de participación, clima escolar y logros académicos desagregados por enfoque étnico."
    ]
  },
  {
    title: "Planeación curricular integrada",
    items: [
      "Diseñar proyectos interdisciplinarios trimestrales articulando Ciencias Sociales, Lenguaje, Artes, Tecnología y Ética.",
      "Alinear cada unidad con los DBA y estándares priorizados, incorporando objetivos de aprendizaje socioemocional.",
      "Definir instrumentos de evaluación formativa coherentes con el enfoque diferencial (rúbricas, diarios reflexivos, portafolios)."
    ]
  },
  {
    title: "Gestión de recursos y alianzas",
    items: [
      "Activar redes con el Instituto Distrital de Patrimonio Cultural, IDARTES, IDPAC e IDEP para co-crear materiales y mentorías.",
      "Aprovechar bibliotecas públicas, museos locales y plataformas digitales abiertas para garantizar accesibilidad.",
      "Gestionar proyectos financiados por el Fondo de Servicios Educativos y convocatorias de la SED con foco en etnoeducación."
    ]
  },
  {
    title: "Formación docente y acompañamiento",
    items: [
      "Implementar comunidades profesionales de aprendizaje basadas en estudio de casos y co-planificación.",
      "Utilizar el libro de Velásquez Mosquera (2024) [R1] como guía metodológica y adaptar rúbricas.",
      "Establecer mentorías con expertos afrodescendientes (academia, líderes comunitarios, artistas) para retroalimentar las clases."
    ]
  },
  {
    title: "Seguimiento, evaluación y mejora continua",
    items: [
      "Monitorear avances trimestrales con matrices de evidencias y socialización de aprendizajes significativos.",
      "Elaborar informes de cierre con recomendaciones para ajustes curriculares y proyección al año siguiente.",
      "Divulgar experiencias exitosas en redes distritales (RIDE, IDEP) para fortalecer la sostenibilidad."
    ]
  }
];

export function ImplementationRoadmap() {
  return (
    <section className="px-4 md:px-12 lg:px-24 py-16 bg-neutral" id="ruta">
      <div className="max-w-6xl mx-auto space-y-6">
        <header className="space-y-3">
          <h2 className="text-3xl font-semibold text-primary">Ruta de implementación</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Secuencia sugerida para directivos, coordinaciones académicas y equipos docentes que garantiza la
            transversalización de la CEA con enfoque territorial y participación comunitaria.
          </p>
        </header>

        <div className="grid gap-6 md:grid-cols-2">
          {roadmap.map((step) => (
            <article key={step.title} className="bg-white border border-slate-200 rounded-3xl p-6 space-y-4 shadow-sm">
              <h3 className="text-xl font-semibold text-secondary">{step.title}</h3>
              <ul className="space-y-3 text-sm text-slate-700">
                {step.items.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 leading-relaxed">
                    <span className="mt-[0.45rem] h-1.5 w-1.5 rounded-full bg-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
