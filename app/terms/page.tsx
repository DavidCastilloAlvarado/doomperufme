import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Términos y Condiciones - Doom Perú',
  description: 'Términos y condiciones de uso de Doom Perú.',
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[var(--color-background1)]">
      <div className="max-w-4xl mx-auto px-4 py-20">
        <h1 className="text-3xl md:text-4xl font-bold text-center mb-12 text-[var(--color-primary1)]">
          Términos y Condiciones
        </h1>

        <div className="prose prose-invert max-w-none">
          <div className="mb-8">
            <h2 className="text-xl font-bold text-[var(--color-accent1)] mb-3">
              1. Aceptación de los términos
            </h2>
            <p className="text-[var(--color-primary2)] leading-relaxed">
              Al acceder y utilizar el sitio web Doom Perú{' '}
              <a
                href="https://www.doomperu.com"
                className="text-[var(--color-accent1)] hover:underline"
              >
                www.doomperu.com
              </a>
              , usted acepta estar sujeto a estos términos y condiciones de uso.
              Si no está de acuerdo con alguno de estos términos, le
              solicitamos no utilizar nuestros servicios.
            </p>
          </div>

          <div className="mb-8">
            <h2 className="text-xl font-bold text-[var(--color-accent1)] mb-3">
              2. Contenido informativo
            </h2>
            <p className="text-[var(--color-primary2)] leading-relaxed">
              El contenido proporcionado en este sitio web es exclusivamente con
              fines informativos. La información sobre el juramento presidencial
              y el proceso electoral del Perú 2026 se presenta como referencia
              general y no constituye asesoramiento legal o político.
            </p>
            <p className="text-[var(--color-primary2)] leading-relaxed mt-3">
              Nos esforzamos por mantener la información actualizada y precisa,
              pero no garantizamos que toda la información sea completamente
              exacta, completa o actual. Recomendamos verificar la información
              con fuentes oficiales cuando sea necesario.
            </p>
          </div>

          <div className="mb-8">
            <h2 className="text-xl font-bold text-[var(--color-accent1)] mb-3">
              3. Limitación de responsabilidad
            </h2>
            <p className="text-[var(--color-primary2)] leading-relaxed">
              Doom Perú y su propietario, David Castillo, no serán
              responsables de ningún daño directo, indirecto, incidental o
              consequential que resulte del uso o la imposibilidad de usar este
              sitio web, incluyendo pero no limitado a errores u omisiones en el
              contenido.
            </p>
            <p className="text-[var(--color-primary2)] leading-relaxed mt-3">
              El uso de este sitio web es bajo su propio riesgo. No hacemos
              garantías de ningún tipo, ya sean explícitas o implícitas, con
              respecto al funcionamiento del sitio o la exactitud del contenido.
            </p>
          </div>

          <div className="mb-8">
            <h2 className="text-xl font-bold text-[var(--color-accent1)] mb-3">
              4. Propiedad intelectual
            </h2>
            <p className="text-[var(--color-primary2)] leading-relaxed">
              Todo el contenido de este sitio web, incluyendo textos, diseños,
              gráficos, logotipos e iconos, es propiedad de Doom Perú y está
              protegido por las leyes de propiedad intelectual y derechos de
              autor aplicables.
            </p>
            <p className="text-[var(--color-primary2)] leading-relaxed mt-3">
              No se permite la reproducción, distribución o modificación del
              contenido sin el consentimiento expreso del propietario, excepto
              para uso personal no comercial.
            </p>
          </div>

          <div className="mb-8">
            <h2 className="text-xl font-bold text-[var(--color-accent1)] mb-3">
              5. Enlaces a sitios de terceros
            </h2>
            <p className="text-[var(--color-primary2)] leading-relaxed">
              Este sitio web puede contener enlaces a sitios web de terceros que
              no son operados ni controlados por Doom Perú. No somos
              responsables del contenido, políticas de privacidad o prácticas de
              sitios web de terceros.
            </p>
          </div>

          <div className="mb-8">
            <h2 className="text-xl font-bold text-[var(--color-accent1)] mb-3">
              6. Publicidad
            </h2>
            <p className="text-[var(--color-primary2)] leading-relaxed">
              Este sitio web puede contener anuncios publicitarios proporcionados
              por Google AdSense. La visualización de anuncios está sujeta a las
              políticas y prácticas de Google AdSense. Al hacer clic en los
              anuncios, usted será redirigido a sitios de terceros.
            </p>
          </div>

          <div className="mb-8">
            <h2 className="text-xl font-bold text-[var(--color-accent1)] mb-3">
              7. Ley aplicable
            </h2>
            <p className="text-[var(--color-primary2)] leading-relaxed">
              Estos términos y condiciones se rigen por las leyes del Perú.
              Cualquier disputa relacionada con el uso de este sitio web estará
              sujeta a la jurisdicción de los tribunales competentes del Perú.
            </p>
          </div>

          <div className="mb-8">
            <h2 className="text-xl font-bold text-[var(--color-accent1)] mb-3">
              8. Contacto
            </h2>
            <p className="text-[var(--color-primary2)] leading-relaxed">
              Para consultas sobre estos términos y condiciones, puede
              contactarnos en{' '}
              <a
                href="mailto:david.castillo.comms.inbox@pm.me"
                className="text-[var(--color-accent1)] hover:underline"
              >
                david.castillo.comms.inbox@pm.me
              </a>
              .
            </p>
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/"
              className="text-[var(--color-accent1)] hover:underline"
            >
              ← Volver al inicio
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
