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
      name: 'doomperu.comms.inbox@pm.me',
    });
    expect(emailLink).toBeTruthy();
    expect(emailLink.getAttribute('href')).toBe(
      'mailto:doomperu.comms.inbox@pm.me',
    );
  });

  it('renders cronograma dates', () => {
    render(<About />);
    expect(screen.getByText(/12 de abril de 2026/)).toBeTruthy();
    expect(screen.getByText(/7 de junio de 2026/)).toBeTruthy();
    expect(screen.getByText(/3 de julio de 2026/)).toBeTruthy();
    expect(screen.getByText(/7 de julio de 2026/)).toBeTruthy();
    expect(screen.getByText(/Julio 2026/)).toBeTruthy();
    expect(screen.getByText(/28 de julio de 2026/)).toBeTruthy();
  });

  it('renders cronograma descriptions', () => {
    render(<About />);
    expect(screen.getByText(/Primera vuelta electoral/)).toBeTruthy();
    expect(screen.getByText(/Segunda vuelta electoral \(si aplica\)/)).toBeTruthy();
    expect(screen.getByText(/Inicio del proceso de proclamación/)).toBeTruthy();
    expect(screen.getByText(/Cierre del proceso de proclamación \(plazo definitivo, sin prórroga\)/)).toBeTruthy();
    expect(screen.getByText(/Proclamación oficial del presidente electo por el Pleno del JNE/)).toBeTruthy();
    const cronogramaList = screen.getByRole('list');
    const items = cronogramaList.querySelectorAll('li');
    expect(items).toHaveLength(6);
    const lastItem = items[5];
    expect(lastItem.textContent).toContain('28 de julio de 2026');
    expect(lastItem.textContent).toContain('Juramento Presidencial');
  });
});
