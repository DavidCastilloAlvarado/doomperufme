import Countdown from '../Countdown/Countdown';
import { TARGET_DATE, TARGET_LABEL } from '../../styles/theme';

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex flex-col items-center justify-center min-h-screen text-center px-4 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-background3)] via-[var(--color-background1)] to-[var(--color-background2)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.08),transparent_70%)]" />

      <div className="relative z-10">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight">
          JURAMENTO PRESIDENCIAL
          <br />
          <span className="text-[var(--color-accent1)]">PERU 2026</span>
        </h1>

        <div className="mt-6 mb-10">
          <div className="flex items-center justify-center gap-4">
            <div className="h-px w-16 md:w-24 bg-[var(--color-primary2)]" />
            <p className="text-xs md:text-sm text-[var(--color-primary2)] uppercase tracking-widest">
              Countdown to {TARGET_LABEL}
            </p>
            <div className="h-px w-16 md:w-24 bg-[var(--color-primary2)]" />
          </div>
        </div>

        <Countdown targetDate={TARGET_DATE} />
      </div>
    </section>
  );
}
