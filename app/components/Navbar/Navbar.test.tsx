import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import Navbar from './Navbar';

vi.mock('next/navigation', () => ({
  usePathname: () => '/',
}));

vi.mock('next/link', () => ({
  default: ({
    children,
    href,
    className,
  }: {
    children: React.ReactNode;
    href: string;
    className?: string;
  }) => (
    <a href={href} className={className}>
      {children}
    </a>
  ),
}));

describe('Navbar', () => {
  it('renders the branding link', () => {
    render(<Navbar />);
    expect(screen.getByText('Doom Perú')).toBeTruthy();
  });

  it('renders homepage section links', () => {
    render(<Navbar />);
    expect(screen.getByText('Inicio')).toBeTruthy();
    expect(screen.getByText('Noticias')).toBeTruthy();
    expect(screen.getByText('Dualidad')).toBeTruthy();
    expect(screen.getByText('Acerca de')).toBeTruthy();
  });

  it('renders page links', () => {
    render(<Navbar />);
    expect(screen.getByText('FAQ')).toBeTruthy();
    expect(screen.getByText('Privacidad')).toBeTruthy();
    expect(screen.getByText('Términos')).toBeTruthy();
  });

  it('renders the mobile hamburger button', () => {
    render(<Navbar />);
    const button = screen.getByRole('button', { name: /Toggle menu/ });
    expect(button).toBeTruthy();
  });
});
