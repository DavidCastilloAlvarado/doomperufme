import type { Metadata } from 'next';
import Script from 'next/script';

export const metadata: Metadata = {
  title: 'Preguntas Frecuentes - Doom Perú',
  description:
    'Respuestas a las preguntas más comunes sobre el juramento presidencial del Perú 2026.',
};

const faqs = [
  {
    q: '¿Qué es el juramento presidencial?',
    a: 'El juramento presidencial es la ceremonia oficial en la cual el presidente electo del Perú asume formalmente el cargo. Durante este acto, realizado frente al Congreso de la República, el mandatario jura cumplir con la Constitución y las leyes de la nación. La ceremonia marca el inicio oficial del mandato presidencial.',
  },
  {
    q: '¿Cuándo es el juramento presidencial 2026?',
    a: 'El juramento presidencial está programado para el 28 de julio de 2026, coincidiendo con el Día de la Independencia del Perú. Esta fecha marca el inicio oficial del nuevo mandato presidencial.',
  },
  {
    q: '¿Dónde se realiza la ceremonia del juramento?',
    a: 'La ceremonia del juramento presidencial se realiza en el Congreso de la República del Perú, ubicado en la ciudad de Lima. Es el recinto oficial donde se llevan a cabo los actos solemnes de transición de poder.',
  },
  {
    q: '¿Quién puede ser presidente del Perú?',
    a: 'Según la Constitución del Perú, para ser presidente se requiere ser peruano de nacimiento, tener más de 35 años de edad, y estar en el goce de los derechos civiles. El mandato presidencial tiene una duración de 5 años.',
  },
  {
    q: '¿Cuáles son las funciones principales del presidente?',
    a: 'El presidente del Perú tiene diversas funciones incluyendo: representar a la nación, dirigir la política general del Gobierno, ejercer la función ejecutiva, expedir decretos y resoluciones, y ser el comandante supremo de las Fuerzas Armadas y de la Policía Nacional.',
  },
  {
    q: '¿Cuánto dura el mandato presidencial?',
    a: 'El mandato presidencial en el Perú tiene una duración de 5 años. El presidente no puede ser reelegido para el periodo inmediato siguiente, pero sí puede postularse nuevamente después de transcurrido al menos un periodo constitucional.',
  },
];

function FaqItem({
  q,
  a,
}: {
  q: string;
  a: string;
}) {
  return (
    <details className="group bg-[var(--color-background2)] rounded-xl border border-[var(--color-primary2)]/10">
      <summary className="flex items-center justify-between cursor-pointer p-6 list-none">
        <h3 className="text-lg font-semibold text-[var(--color-primary1)] pr-4">
          {q}
        </h3>
        <span className="text-[var(--color-accent1)] text-2xl group-open:rotate-45 transition-transform shrink-0">
          +
        </span>
      </summary>
      <div className="px-6 pb-6">
        <p className="text-[var(--color-primary2)] leading-relaxed">{a}</p>
      </div>
    </details>
  );
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.a,
    },
  })),
};

export default function FaqPage() {
  return (
    <main className="min-h-screen bg-[var(--color-background1)]">
      <Script
        id="faq-schema"
        type="application/ld+json"
        strategy="afterInteractive"
      >
        {JSON.stringify(faqSchema)}
      </Script>

      <div className="max-w-4xl mx-auto px-4 py-20">
        <h1 className="text-3xl md:text-4xl font-bold text-center mb-4 text-[var(--color-primary1)]">
          Preguntas Frecuentes
        </h1>
        <p className="text-[var(--color-primary2)] text-center mb-12 max-w-2xl mx-auto">
          Respuestas a las preguntas más comunes sobre el juramento presidencial
          y el proceso electoral del Perú 2026.
        </p>

        <div className="space-y-4">
          {faqs.map((faq) => (
            <FaqItem key={faq.q} q={faq.q} a={faq.a} />
          ))}
        </div>
      </div>
    </main>
  );
}
