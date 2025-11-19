import { normativeFramework, researchSources } from "@/utils/references";

export function NormativeTable() {
  return (
    <section id="normativa" className="px-4 md:px-12 lg:px-24 py-16 bg-white">
      <div className="max-w-6xl mx-auto space-y-10">
        <header className="space-y-3">
          <h2 className="text-3xl font-semibold text-primary">Marco normativo y fuentes validadas</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Se priorizan documentos expedidos entre 2015 y 2024 con vigencia nacional o distrital. Cada fuente incluye
            información para verificar autenticidad y pertinencia.
          </p>
        </header>

        <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-lg">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-neutral">
              <tr className="text-left text-sm font-semibold text-slate-600">
                <th className="px-6 py-4">Documento</th>
                <th className="px-6 py-4">Alcance</th>
                <th className="px-6 py-4">Aplicabilidad en Bogotá</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-100 text-sm text-slate-700">
              {normativeFramework.map((item) => (
                <tr key={item.title} className="align-top">
                  <td className="px-6 py-5 w-1/3">
                    <div className="font-semibold text-secondary">{item.title}</div>
                    <div className="text-xs uppercase tracking-wide text-slate-500 mt-1">
                      {item.issuer} · {item.year}
                    </div>
                    {item.link ? (
                      <a
                        href={item.link}
                        className="text-accent text-xs mt-2 inline-flex items-center gap-2"
                        target="_blank"
                        rel="noreferrer"
                      >
                        Ver documento
                        <span aria-hidden>↗</span>
                      </a>
                    ) : null}
                  </td>
                  <td className="px-6 py-5">{item.scope}</td>
                  <td className="px-6 py-5">{item.applicability}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <section className="space-y-6">
          <h3 className="text-2xl font-semibold text-primary">Fuentes académicas y técnicas (últimos 10 años)</h3>
          <div className="grid gap-6 md:grid-cols-2">
            {researchSources.map((source) => (
              <article key={source.id} className="border border-slate-200 rounded-3xl p-6 bg-slate-50 space-y-3">
                <header className="space-y-1">
                  <h4 className="text-base font-semibold text-secondary">Referencia {source.id}</h4>
                  <p className="text-sm leading-relaxed text-slate-700">{source.citation}</p>
                </header>
                <p className="text-sm text-slate-700">
                  <span className="font-semibold text-primary">Pertinencia:</span> {source.relevance}
                </p>
                <p className="text-sm text-slate-700">
                  <span className="font-semibold text-primary">Verificación:</span> {source.validation}
                </p>
                <a
                  href={source.url}
                  className="inline-flex items-center gap-2 text-sm text-accent"
                  target="_blank"
                  rel="noreferrer"
                >
                  Acceder a la fuente
                  <span aria-hidden>↗</span>
                </a>
              </article>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}
