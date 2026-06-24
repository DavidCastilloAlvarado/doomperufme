'use client';

import { useState, useEffect, useRef, type ReactNode } from 'react';
import Image from 'next/image';
import type { NewsItem } from './News';

interface NewsClientProps {
  items: NewsItem[];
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

export default function NewsClient({ items }: NewsClientProps) {
  return (
    <FadeInOnScroll>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center">
        {items.map((item) => (
          <a
            key={item.id}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.title}
            className="w-full max-w-sm bg-white rounded-lg overflow-hidden hover:scale-[1.02] transition-transform duration-200"
          >
            <div className="w-full aspect-video relative">
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover"
              />
            </div>
            <div className="p-4">
              <h3 className="text-sm md:text-base font-semibold text-gray-800 leading-tight">
                {item.title}
              </h3>
              <p className="text-xs text-gray-500 mt-2">Added {item.date}</p>
            </div>
          </a>
        ))}
      </div>
    </FadeInOnScroll>
  );
}
