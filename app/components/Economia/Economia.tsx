import { promises as fs } from 'fs';
import path from 'path';
import EconomiaClient from './EconomiaClient';

export interface EconomiaItem {
  id: number;
  title: string;
  date: string;
  url: string;
  source: string;
  category: 'negative' | 'positive';
  summary: string;
  image: string;
}

export default async function Economia() {
  const filePath = path.join(process.cwd(), 'public', 'data', 'economia.json');
  const data = await fs.readFile(filePath, 'utf-8');
  const items: EconomiaItem[] = JSON.parse(data);

  return (
    <section id="economia" className="min-h-screen bg-[var(--color-background3)] px-4 py-20">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-[var(--color-primary1)]">
          ECONOMÍA
        </h2>

        <EconomiaClient items={items} />
      </div>
    </section>
  );
}
