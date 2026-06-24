import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import About from './About';

describe('About', () => {
  it('renders the section with correct heading', () => {
    render(<About />);
    expect(
      screen.getByRole('heading', {
        name: 'Acerca del Juramento Presidencial',
      }),
    ).toBeTruthy();
  });

  it('renders all subsection headings', () => {
    render(<About />);
    const headings = screen.getAllByRole('heading');
    expect(headings).toHaveLength(4);
    expect(headings[0].textContent).toBe('Acerca del Juramento Presidencial');
    expect(headings[1].textContent).toBe('Qué es el Juramento Presidencial');
    expect(headings[2].textContent).toBe('Proceso Electoral 2026');
    expect(headings[3].textContent).toBe('Cronograma 2026');
  });

  it('renders the contact email link', () => {
    render(<About />);
    const emailLink = screen.getByRole('link', {
      name: 'david.castillo.comms.inbox@pm.me',
    });
    expect(emailLink).toBeTruthy();
    expect(emailLink.getAttribute('href')).toBe(
      'mailto:david.castillo.comms.inbox@pm.me',
    );
  });

  it('renders cronograma dates', () => {
    render(<About />);
    expect(screen.getByText(/Abril 2026/)).toBeTruthy();
    expect(screen.getByText(/Julio 2026/)).toBeTruthy();
  });
});
