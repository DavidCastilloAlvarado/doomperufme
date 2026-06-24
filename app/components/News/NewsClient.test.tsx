import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import NewsClient from './NewsClient';
import type { NewsItem } from './News';

const mockItems: NewsItem[] = [
  {
    id: 1,
    title: 'Test Article One',
    date: '1st Jan, 2024',
    url: 'https://example.com/1',
    image: '/images/news/card-1.webp',
  },
  {
    id: 2,
    title: 'Test Article Two',
    date: '2nd Feb, 2024',
    url: 'https://example.com/2',
    image: '/images/news/card-2.webp',
  },
  {
    id: 3,
    title: 'Test Article Three',
    date: '3rd Mar, 2024',
    url: 'https://example.com/3',
    image: '/images/news/card-3.webp',
  },
];

describe('NewsClient', () => {
  it('renders all news cards', () => {
    render(<NewsClient items={mockItems} />);

    mockItems.forEach((item) => {
      expect(screen.getByText(item.title)).toBeInTheDocument();
    });
  });

  it('renders "Added" label with date for each card', () => {
    render(<NewsClient items={mockItems} />);

    mockItems.forEach((item) => {
      expect(screen.getByText(`Added ${item.date}`)).toBeInTheDocument();
    });
  });

  it('creates links with correct URLs and target="_blank"', () => {
    render(<NewsClient items={mockItems} />);

    mockItems.forEach((item) => {
      const link = screen.getByRole('link', { name: item.title });
      expect(link).toHaveAttribute('href', item.url);
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    });
  });

  it('renders images for each card', () => {
    render(<NewsClient items={mockItems} />);

    const images = screen.getAllByRole('img');
    expect(images).toHaveLength(mockItems.length);

    mockItems.forEach((item) => {
      const img = screen.getByAltText(item.title);
      expect(img.getAttribute('src')).toContain(encodeURIComponent(item.image));
    });
  });

  it('renders no cards when items array is empty', () => {
    render(<NewsClient items={[]} />);

    expect(screen.queryAllByRole('link', { name: /article/i })).toHaveLength(0);
  });
});
