const checklistItems = [
  {
    title: "Verificación documental",
    detail:
      "Comprobar que cada fuente posee DOI, ISBN o URL oficial (MEN, SED, Concejo de Bogotá). Registrar fecha de consulta y responsable."
  },
  {
    title: "Pertinencia curricular",
    detail:
      "Cruzar los contenidos con los DBA, estándares de competencias y orientaciones SED para garantizar coherencia vertical entre grados."
  },
  {
    title: "Participación comunitaria",
    detail:
      "Validar actividades y recursos con consejos de padres, organizaciones afrodescendientes locales y personerías estudiantiles."
  },
  {
    title: "Enfoque diferencial",
    detail:
      "Aplicar la Guía 55 del MEN (2019) y la Política Distrital de Etnoeducación (2022) para asegurar accesibilidad, pertinencia lingüística y ajustes razonables."
  },
  {
    title: "Evaluación y sistematización",
    detail:
      "Recolección de evidencia (portafolios, rúbricas, productos) y sistematización de aprendizajes en repositorios institucionales."
  }
];

export function VerificationChecklist() {
  return (
    <section className="px-4 md:px-12 lg:px-24 py-16 bg-gradient-to-r from-white to-neutral" id="verificacion">
      <div className="max-w-6xl mx-auto space-y-6">
        <header className="space-y-3">
          <h2 className="text-3xl font-semibold text-primary">Checklist de autenticidad y pertinencia</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Instrumento de control interno para comités de calidad, coordinaciones académicas y equipos de innovación.
          </p>
        </header>

        <ul className="grid gap-6 md:grid-cols-2">
          {checklistItems.map((item) => (
            <li key={item.title} className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-3">
              <h3 className="text-xl font-semibold text-secondary">{item.title}</h3>
              <p className="text-sm leading-relaxed text-slate-700">{item.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
