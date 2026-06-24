import Image from 'next/image';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[var(--color-background2)] border-t border-[var(--color-primary2)]/10 py-8 px-4">
      <div className="max-w-6xl mx-auto flex flex-col items-center gap-4">
        <Link href="/">
          <Image
            src="/images/logo.webp"
            alt="Doom Perú"
            width={40}
            height={40}
            className="rounded-full"
            priority
          />
        </Link>
        <div className="text-center space-y-1">
          <p className="text-[var(--color-primary2)] text-sm">
            Contacto:{' '}
            <a
              href="mailto:david.castillo.comms.inbox@pm.me"
              className="text-[var(--color-accent1)] hover:underline"
            >
              david.castillo.comms.inbox@pm.me
            </a>
          </p>
          <p className="text-[var(--color-primary2)]/60 text-xs">
            &copy; {new Date().getFullYear()} Doom Perú. Todos los derechos
            reservados.
          </p>
        </div>
        <div className="flex gap-4">
          <Link
            href="/privacy"
            className="text-[var(--color-primary2)]/60 text-xs hover:text-[var(--color-accent1)] transition-colors"
          >
            Privacidad
          </Link>
          <Link
            href="/terms"
            className="text-[var(--color-primary2)]/60 text-xs hover:text-[var(--color-accent1)] transition-colors"
          >
            Términos
          </Link>
          <Link
            href="/faq"
            className="text-[var(--color-primary2)]/60 text-xs hover:text-[var(--color-accent1)] transition-colors"
          >
            FAQ
          </Link>
        </div>
      </div>
    </footer>
  );
}
