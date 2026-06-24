export default function Duality() {
  return (
    <section
      id="duality"
      className="min-h-screen bg-[var(--color-background3)] px-4 py-20"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
          DUALIDAD
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          <div className="bg-[var(--color-background2)] rounded-2xl p-8 md:p-12 border border-[var(--color-primary2)]/10">
            <h3 className="text-2xl md:text-3xl font-bold text-[var(--color-accent1)] mb-4">
              Construcci&oacute;n
            </h3>
            <p className="text-[var(--color-primary2)] leading-relaxed">
              La reconstrucci&oacute;n de una naci&oacute;n comienza con la
              visi&oacute;n de su pueblo.
            </p>
          </div>

          <div className="bg-[var(--color-background2)] rounded-2xl p-8 md:p-12 border border-[var(--color-primary2)]/10">
            <h3 className="text-2xl md:text-3xl font-bold text-[var(--color-accent2)] mb-4">
              Destrucci&oacute;n
            </h3>
            <p className="text-[var(--color-primary2)] leading-relaxed">
              Lo que cae da paso a lo que se levanta. El fin es un nuevo
              comienzo.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
