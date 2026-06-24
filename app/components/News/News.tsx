import { promises as fs } from 'fs';
import path from 'path';
import NewsClient from './NewsClient';

export interface NewsItem {
  id: number;
  title: string;
  date: string;
  url: string;
  image: string;
}

export default async function News() {
  const filePath = path.join(process.cwd(), 'public', 'data', 'news.json');
  const data = await fs.readFile(filePath, 'utf-8');
  const items: NewsItem[] = JSON.parse(data);

  return (
    <section id="news" className="bg-[var(--color-background2)] py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 text-[var(--color-primary1)]">
          Elecciones y Juramento Presidencial 2026 (Noticias)
        </h2>

        <NewsClient items={items} />
      </div>
    </section>
  );
}
