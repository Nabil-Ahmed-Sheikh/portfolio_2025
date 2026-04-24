import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import EducationSection from '../EducationSection';
import data from '../../../data/data.json';

describe('EducationSection', () => {
  it('renders the "education." heading', () => {
    render(<EducationSection />);
    expect(screen.getByRole('heading', { name: 'education.' })).toBeInTheDocument();
  });

  it('renders one item per education entry', () => {
    render(<EducationSection />);
    data.education.forEach((edu) => {
      expect(screen.getByText(edu.institution)).toBeInTheDocument();
    });
  });

  it('renders the degree for each education entry', () => {
    render(<EducationSection />);
    data.education.forEach((edu) => {
      expect(screen.getByText(edu.degree)).toBeInTheDocument();
    });
  });

  it('shows province for Canadian entries', () => {
    render(<EducationSection />);
    // University of Calgary entry has province "Alberta"
    expect(screen.getByText(/Alberta/)).toBeInTheDocument();
  });

  it('shows country for entries with no province', () => {
    render(<EducationSection />);
    // North South University entry has no province, shows Bangladesh
    expect(screen.getByText(/Bangladesh/)).toBeInTheDocument();
  });

  it('renders a university logo image for each education entry', () => {
    render(<EducationSection />);
    const logos = screen.getAllByAltText('University of Calgary Logo');
    expect(logos).toHaveLength(data.education.length);
  });

  it('renders the globe gif image', () => {
    render(<EducationSection />);
    expect(screen.getByAltText('Education')).toBeInTheDocument();
  });
});
