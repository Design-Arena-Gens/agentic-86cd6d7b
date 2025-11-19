export function Hero() {
  return (
    <section className="bg-gradient-to-br from-primary via-secondary to-accent text-white px-4 md:px-12 lg:px-24 py-20">
      <div className="max-w-5xl mx-auto space-y-6">
        <p className="uppercase tracking-[0.35em] text-sm font-semibold text-neutral/90">
          Design Arena · Bogotá · Cátedra de Estudios Afrocolombianos
        </p>
        <h1 className="text-4xl md:text-5xl font-bold leading-tight">
          Plan maestro para transversalizar la Cátedra de Estudios Afrocolombianos en colegios oficiales de Bogotá
        </h1>
        <p className="text-lg md:text-xl text-white/90 leading-relaxed">
          Propuesta integral alineada con estándares nacionales, políticas distritales y evidencias académicas recientes
          (2015-2024) para básica primaria, básica secundaria y media. Incluye orientaciones didácticas, recursos,
          evaluación y rutas de verificación.
        </p>
        <nav className="flex flex-wrap gap-4 text-sm">
          <a
            href="#planes"
            className="bg-white text-primary px-6 py-3 rounded-full font-semibold hover:bg-neutral hover:text-primary transition"
          >
            Planes por nivel
          </a>
          <a
            href="#normativa"
            className="border border-white/70 px-6 py-3 rounded-full font-semibold hover:bg-white/10 transition"
          >
            Marco normativo
          </a>
        </nav>
      </div>
    </section>
  );
}
