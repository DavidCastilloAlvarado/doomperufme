export default function About() {
  return (
    <section
      id="about"
      className="min-h-screen bg-[var(--color-background3)] px-4 py-20"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-[var(--color-primary1)]">
          Acerca del Juramento Presidencial
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          <div className="bg-[var(--color-background2)] rounded-2xl p-8 md:p-10 border border-[var(--color-primary2)]/10">
            <h3 className="text-xl md:text-2xl font-bold text-[var(--color-accent1)] mb-4">
              Qu&eacute; es el Juramento Presidencial
            </h3>
            <p className="text-[var(--color-primary2)] leading-relaxed mb-4">
              El juramento presidencial es la ceremonia oficial en la cual el
              presidente electo del Per&uacute; asume formalmente el cargo y
              toma posesi&oacute;n de sus funciones constitucionales. Este acto
              se realiza frente al Congreso de la Rep&uacute;blica, donde el
              mandatario jura cumplir con la Constituci&oacute;n y las leyes de
              la naci&oacute;n.
            </p>
            <p className="text-[var(--color-primary2)] leading-relaxed">
              La ceremonia marca el inicio oficial del mandato presidencial y
              representa la transici&oacute;n de poder democr&aacute;tica dentro
              del sistema pol&iacute;tico peruano.
            </p>
          </div>

          <div className="bg-[var(--color-background2)] rounded-2xl p-8 md:p-10 border border-[var(--color-primary2)]/10">
            <h3 className="text-xl md:text-2xl font-bold text-[var(--color-accent2)] mb-4">
              Proceso Electoral 2026
            </h3>
            <p className="text-[var(--color-primary2)] leading-relaxed mb-4">
              Las elecciones generales del Per&uacute; de 2026 son un evento
              democr&aacute;tico fundamental para determinar la direcci&oacute;n
              pol&iacute;tica y econ&oacute;mica de la naci&oacute;n por los
              pr&oacute;ximos cinco a&ntilde;os.
            </p>
            <p className="text-[var(--color-primary2)] leading-relaxed">
              El proceso electoral incluye primera vuelta, segunda vuelta (si es
              necesario), y culmina con la ceremonia de juramento donde el
              presidente electo asume oficialmente sus responsabilidades.
            </p>
          </div>
        </div>

        <div className="mt-12 bg-[var(--color-background2)] rounded-2xl p-8 md:p-10 border border-[var(--color-primary2)]/10">
          <h3 className="text-xl md:text-2xl font-bold text-[var(--color-accent1)] mb-6 text-center">
            Cronograma 2026
          </h3>
          <div className="max-w-2xl mx-auto">
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="text-[var(--color-accent1)] mt-1">▸</span>
                <span className="text-[var(--color-primary2)]">
                  <strong className="text-[var(--color-primary1)]">
                    12 de abril de 2026:
                  </strong>{' '}
                  Primera vuelta electoral
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[var(--color-accent1)] mt-1">▸</span>
                <span className="text-[var(--color-primary2)]">
                  <strong className="text-[var(--color-primary1)]">
                    7 de junio de 2026:
                  </strong>{' '}
                  Segunda vuelta electoral (si aplica)
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[var(--color-accent1)] mt-1">▸</span>
                <span className="text-[var(--color-primary2)]">
                  <strong className="text-[var(--color-primary1)]">
                    3 de julio de 2026:
                  </strong>{' '}
                  Inicio del proceso de proclamación
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[var(--color-accent1)] mt-1">▸</span>
                <span className="text-[var(--color-primary2)]">
                  <strong className="text-[var(--color-primary1)]">
                    7 de julio de 2026:
                  </strong>{' '}
                  Cierre del proceso de proclamación (plazo definitivo, sin prórroga)
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[var(--color-accent1)] mt-1">▸</span>
                <span className="text-[var(--color-primary2)]">
                  <strong className="text-[var(--color-primary1)]">
                    Julio 2026:
                  </strong>{' '}
                  Proclamación oficial del presidente electo por el Pleno del JNE
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[var(--color-accent1)] mt-1">▸</span>
                <span className="text-[var(--color-primary2)]">
                  <strong className="text-[var(--color-primary1)]">
                    28 de julio de 2026:
                  </strong>{' '}
                  Juramento Presidencial
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="text-[var(--color-primary2)] text-sm">
             Contacto:{' '}
             <a
               href="mailto:doomperu.comms.inbox@pm.me"
               className="text-[var(--color-accent1)] hover:underline"
             >
               doomperu.comms.inbox@pm.me
             </a>
           </p>
        </div>
      </div>
    </section>
  );
}
