import { levelPlans } from "@/utils/levels";

export function LevelSections() {
  return (
    <section id="planes" className="px-4 md:px-12 lg:px-24">
      <div className="max-w-6xl mx-auto space-y-16">
        {levelPlans.map((level) => (
          <article key={level.level} className="bg-white shadow-lg rounded-3xl p-8 md:p-12 space-y-8">
            <header className="space-y-4">
              <h2 className="text-3xl font-semibold text-primary">{level.level}</h2>
              <p className="text-lg text-slate-700 leading-relaxed">{level.descriptor}</p>
              <div className="grid gap-4 md:grid-cols-3">
                {level.resultadosEsperados.map((item, idx) => (
                  <div key={idx} className="bg-neutral rounded-2xl p-4 text-sm text-slate-700">
                    {item}
                  </div>
                ))}
              </div>
            </header>

            <section className="space-y-4">
              <h3 className="text-xl font-semibold text-secondary">Enfoque didáctico</h3>
              <ul className="grid gap-3 md:grid-cols-3 text-sm text-slate-700">
                {level.enfoqueDidactico.map((item, idx) => (
                  <li key={idx} className="bg-slate-50 border border-slate-200 rounded-2xl p-4">
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section className="space-y-4">
              <h3 className="text-xl font-semibold text-secondary">Normativa clave por nivel</h3>
              <ul className="grid gap-3 md:grid-cols-2 text-sm text-slate-700">
                {level.normativaClave.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-1 h-2 w-2 rounded-full bg-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="space-y-10">
              {level.plans.map((plan) => (
                <div key={plan.grade} className="border border-slate-200 rounded-3xl p-6 md:p-8 space-y-6">
                  <header className="space-y-3">
                    <h4 className="text-2xl font-semibold text-primary">{plan.grade}</h4>
                    <p className="text-base text-slate-700 leading-relaxed">{plan.proposito}</p>
                  </header>

                  <div className="grid gap-6 md:grid-cols-2">
                    <DescriptorList title="Estándares priorizados" items={plan.estandares} />
                    <DescriptorList title="Derechos básicos de aprendizaje" items={plan.derechosBasicos} />
                  </div>

                  <div className="space-y-6">
                    <DescriptorList title="Orientaciones didácticas" items={plan.orientaciones} />
                    <DescriptorList title="Estrategias de aula" items={plan.estrategias} />
                    <DescriptorList title="Recursos sugeridos" items={plan.recursos} />
                    <DescriptorList title="Actividades clave" items={plan.actividades} />
                    <DescriptorList title="Evaluación formativa" items={plan.evaluacion} />
                  </div>
                </div>
              ))}
            </section>
          </article>
        ))}
      </div>
    </section>
  );
}

function DescriptorList({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="space-y-2">
      <h5 className="text-lg font-medium text-secondary">{title}</h5>
      <ul className="space-y-2 text-sm text-slate-700">
        {items.map((item, idx) => (
          <li key={idx} className="bg-slate-50 border border-slate-200 rounded-2xl p-4 leading-relaxed">
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
