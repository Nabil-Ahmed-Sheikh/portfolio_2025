import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import HeroSection from '../HeroSection';

describe('HeroSection', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('initial render', () => {
    it('renders the "NABIL" heading', () => {
      render(<HeroSection />);
      expect(screen.getByText('NABIL')).toBeInTheDocument();
    });

    it('renders the "AHMED" heading', () => {
      render(<HeroSection />);
      expect(screen.getByText('AHMED')).toBeInTheDocument();
    });

    it('renders the email address in the email button', () => {
      render(<HeroSection />);
      expect(screen.getByText(/nabil\.ahmednsu@gmail\.com/)).toBeInTheDocument();
    });

    it('renders the intro paragraph', () => {
      render(<HeroSection />);
      expect(screen.getByText(/Hello, you can check out what I'm working on/)).toBeInTheDocument();
    });

    it('renders the profile image', () => {
      render(<HeroSection />);
      expect(screen.getByAltText('Nabil Ahmed')).toBeInTheDocument();
    });

    it('does not show the CustomAlert initially', () => {
      render(<HeroSection />);
      expect(screen.queryByText('Email copied to clipboard!')).toBeNull();
    });

    it('renders without throwing when GSAP and Motion are mocked', () => {
      expect(() => render(<HeroSection />)).not.toThrow();
    });
  });

  describe('profile image toggle', () => {
    it('renders the profile image after clicking it', () => {
      render(<HeroSection />);
      const img = screen.getByAltText('Nabil Ahmed');
      fireEvent.click(img);
      expect(screen.getByAltText('Nabil Ahmed')).toBeInTheDocument();
    });

    it('image is still present after clicking twice', () => {
      render(<HeroSection />);
      const img = screen.getByAltText('Nabil Ahmed');
      fireEvent.click(img);
      fireEvent.click(screen.getByAltText('Nabil Ahmed'));
      expect(screen.getByAltText('Nabil Ahmed')).toBeInTheDocument();
    });
  });

  describe('email copy interaction', () => {
    it('calls navigator.clipboard.writeText with the correct email', () => {
      render(<HeroSection />);
      // The email button is the button that wraps the email text
      const emailBtn = screen.getByText(/nabil\.ahmednsu@gmail\.com/).closest('button')!;
      fireEvent.click(emailBtn);
      expect(navigator.clipboard.writeText).toHaveBeenCalledWith('nabil.ahmednsu@gmail.com');
    });

    it('shows the CustomAlert after clicking the email button', () => {
      render(<HeroSection />);
      const emailBtn = screen.getByText(/nabil\.ahmednsu@gmail\.com/).closest('button')!;
      fireEvent.click(emailBtn);
      expect(screen.getByText('Email copied to clipboard!')).toBeInTheDocument();
    });
  });

  describe('social links', () => {
    it('calls window.open with GitHub URL when GitHub icon is clicked', () => {
      const { container } = render(<HeroSection />);
      const socialContainer = container.querySelector('[class*="socialIconsContainer"]');
      expect(socialContainer).not.toBeNull();
      const icons = socialContainer!.querySelectorAll('svg');
      fireEvent.click(icons[0]);
      expect(window.open).toHaveBeenCalledWith('https://github.com/Nabil-Ahmed-Sheikh');
    });

    it('calls window.open with LinkedIn URL when LinkedIn icon is clicked', () => {
      const { container } = render(<HeroSection />);
      const socialContainer = container.querySelector('[class*="socialIconsContainer"]');
      expect(socialContainer).not.toBeNull();
      const icons = socialContainer!.querySelectorAll('svg');
      expect(icons.length).toBeGreaterThanOrEqual(2);
      fireEvent.click(icons[1]);
      expect(window.open).toHaveBeenCalledWith('https://www.linkedin.com/in/nabil-ahmed11/');
    });
  });
});
