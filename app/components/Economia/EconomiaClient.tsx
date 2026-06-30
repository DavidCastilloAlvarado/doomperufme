'use client';

import { useState, useEffect, useRef, type ReactNode } from 'react';
import Image from 'next/image';
import type { EconomiaItem } from './Economia';

interface EconomiaClientProps {
  items: EconomiaItem[];
}

function FadeInOnScroll({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-500 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
      }`}
    >
      {children}
    </div>
  );
}

export default function EconomiaClient({ items }: EconomiaClientProps) {
  const negativeItems = items.filter((item) => item.category === 'negative');
  const positiveItems = items.filter((item) => item.category === 'positive');

  const borderColor = (category: EconomiaItem['category']) =>
    category === 'negative' ? 'border-red-500/20' : 'border-emerald-500/20';

  // Merge into alternating array (negative first in each pair)
  const mergedItems: EconomiaItem[] = [];
  const maxLen = Math.max(negativeItems.length, positiveItems.length);
  for (let i = 0; i < maxLen; i++) {
    if (negativeItems[i]) mergedItems.push(negativeItems[i]);
    if (positiveItems[i]) mergedItems.push(positiveItems[i]);
  }

  return (
    <FadeInOnScroll>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch auto-rows-max">
        {mergedItems.map((item) => (
          <Card key={item.id} item={item} borderColor={borderColor(item.category)} />
        ))}
      </div>
    </FadeInOnScroll>
  );
}

function Card({
  item,
  borderColor: borderClass,
}: {
  item: EconomiaItem;
  borderColor: string;
}) {
  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={item.title}
      className={`block bg-[var(--color-background2)] rounded-2xl p-6 md:p-8 border ${borderClass} hover:scale-[1.01] transition-transform duration-200`}
    >
      <div className="w-full aspect-[16/9] relative mb-5 rounded-xl overflow-hidden">
        <Image
          src={item.image}
          alt={item.title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
        />
      </div>

      <h3 className="text-lg md:text-xl font-semibold text-[var(--color-primary1)] leading-snug mb-3">
        {item.title}
      </h3>

      <p className="text-sm text-[var(--color-primary2)] mb-1">
        {item.source} &middot; {item.date}
      </p>

      <p className="text-sm md:text-base text-[var(--color-primary2)] leading-relaxed">
        {item.summary}
      </p>

      <p className="text-sm text-[var(--color-accent1)] mt-4 font-medium">
        Leer artículo completo &rarr;
      </p>
    </a>
  );
}
