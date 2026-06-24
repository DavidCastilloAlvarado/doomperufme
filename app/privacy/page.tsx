import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Política de Privacidad - Doom Perú',
  description: 'Política de privacidad de Doom Perú. Información sobre cómo recopilamos y utilizamos sus datos.',
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[var(--color-background1)]">
      <div className="max-w-4xl mx-auto px-4 py-20">
        <h1 className="text-3xl md:text-4xl font-bold text-center mb-12 text-[var(--color-primary1)]">
          Política de Privacidad
        </h1>

        <div className="prose prose-invert max-w-none">
          <div className="mb-8">
            <h2 className="text-xl font-bold text-[var(--color-accent1)] mb-3">
              1. Responsable del tratamiento de datos
            </h2>
            <p className="text-[var(--color-primary2)] leading-relaxed">
              El responsable del tratamiento de los datos personales es David
              Castillo, propietario y operador de Doom Perú{' '}
              <a
                href="https://www.doomperu.com"
                className="text-[var(--color-accent1)] hover:underline"
              >
                www.doomperu.com
              </a>
              . Para consultas relacionadas con esta política, puede contactarnos
              en{' '}
              <a
                href="mailto:david.castillo.comms.inbox@pm.me"
                className="text-[var(--color-accent1)] hover:underline"
              >
                david.castillo.comms.inbox@pm.me
              </a>
              .
            </p>
          </div>

          <div className="mb-8">
            <h2 className="text-xl font-bold text-[var(--color-accent1)] mb-3">
              2. ¿Qué datos recopilamos?
            </h2>
            <p className="text-[var(--color-primary2)] leading-relaxed">
              Nuestro sitio web no recopila datos personales directamente. No
              requerimos registro de usuarios, ni formulario de contacto. Los
              únicos datos que se generan durante su visita son datos de
              navegación analítica a través de herramientas de terceros como
              Google Analytics.
            </p>
          </div>

          <div className="mb-8">
            <h2 className="text-xl font-bold text-[var(--color-accent1)] mb-3">
              3. ¿Cómo utilizamos los datos?
            </h2>
            <p className="text-[var(--color-primary2)] leading-relaxed">
              Los datos de navegación recopilados por Google Analytics se
              utilizan exclusivamente con fines estadísticos para entender cómo
              los visitantes interactúan con nuestro sitio y mejorar la
              experiencia del usuario. Estos datos no se utilizan para
              identificar personalmente a los usuarios.
            </p>
          </div>

          <div className="mb-8">
            <h2 className="text-xl font-bold text-[var(--color-accent1)] mb-3">
              4. Cookies de Google Analytics
            </h2>
            <p className="text-[var(--color-primary2)] leading-relaxed">
              Utilizamos Google Analytics para analizar el tráfico y el uso del
              sitio web. Google Analytics utiliza cookies para recopilar
              información de forma anónima sobre el comportamiento de los
              usuarios. Los datos recopilados se almacenan en servidores de
              Google y están sujetos a las políticas de privacidad de Google.
            </p>
          </div>

          <div className="mb-8">
            <h2 className="text-xl font-bold text-[var(--color-accent1)] mb-3">
              5. Cookies de Google AdSense
            </h2>
            <p className="text-[var(--color-primary2)] leading-relaxed">
              Nuestro sitio puede utilizar Google AdSense para mostrar anuncios.
              Google AdSense utiliza cookies para mostrar anuncios basados en su
              visita anterior a nuestros sitios u otros sitios web. Third-party
              vendors, including Google, use cookies to serve ads based on
              user&apos;s prior visits to websites.
            </p>
          </div>

          <div className="mb-8">
            <h2 className="text-xl font-bold text-[var(--color-accent1)] mb-3">
              6. Derechos del usuario
            </h2>
            <p className="text-[var(--color-primary2)] leading-relaxed">
              Usted tiene derecho a acceder, rectificar, suprimir y limitar el
              tratamiento de sus datos personales. Para ejercer estos derechos,
              puede contactarnos en{' '}
              <a
                href="mailto:david.castillo.comms.inbox@pm.me"
                className="text-[var(--color-accent1)] hover:underline"
              >
                david.castillo.comms.inbox@pm.me
              </a>
              . También puede oponerse al rastreo de Google Analytics siguiendo
              las instrucciones en el sitio web de Google.
            </p>
          </div>

          <div className="mb-8">
            <h2 className="text-xl font-bold text-[var(--color-accent1)] mb-3">
              7. Enlaces a sitios de terceros
            </h2>
            <p className="text-[var(--color-primary2)] leading-relaxed">
              Nuestro sitio puede contener enlaces a sitios web de terceros. No
              somos responsables de las prácticas de privacidad de estos sitios.
              Le recomendamos leer las políticas de privacidad de cada sitio que
              visite.
            </p>
          </div>

          <div className="mb-8">
            <h2 className="text-xl font-bold text-[var(--color-accent1)] mb-3">
              8. Cambios en esta política
            </h2>
            <p className="text-[var(--color-primary2)] leading-relaxed">
              Nos reservamos el derecho de actualizar esta política de
              privacidad en cualquier momento. Los cambios serán publicados en
              esta página con la fecha de última actualización.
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
