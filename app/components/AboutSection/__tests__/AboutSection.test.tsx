import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { useGSAP } from '@gsap/react';
import AboutSection from '../AboutSection';
import data from '../../../data/data.json';

describe('AboutSection', () => {
  it('renders the "about." heading', () => {
    render(<AboutSection />);
    expect(screen.getByRole('heading', { name: 'about.' })).toBeInTheDocument();
  });

  it('renders the "Download Resume" button', () => {
    render(<AboutSection />);
    expect(screen.getByRole('button', { name: 'Download Resume' })).toBeInTheDocument();
  });

  it('renders aboutMeDescription1 from data.json', () => {
    render(<AboutSection />);
    expect(screen.getByText(data.aboutMeDescription1)).toBeInTheDocument();
  });

  it('renders aboutMeDescription2 from data.json', () => {
    render(<AboutSection />);
    expect(screen.getByText(data.aboutMeDescription2)).toBeInTheDocument();
  });

  it('renders the profile picture with alt="Profile"', () => {
    render(<AboutSection />);
    expect(screen.getByAltText('Profile')).toBeInTheDocument();
  });

  it('calls useGSAP on mount', () => {
    render(<AboutSection />);
    expect(vi.mocked(useGSAP)).toHaveBeenCalled();
  });

  it('renders without throwing when GSAP is mocked', () => {
    expect(() => render(<AboutSection />)).not.toThrow();
  });
});
