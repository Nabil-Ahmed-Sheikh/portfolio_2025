import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import ExperienceSection from '../ExperienceSection';
import data from '../../../data/data.json';

describe('ExperienceSection', () => {
  it('renders the "experience." heading', () => {
    render(<ExperienceSection />);
    expect(screen.getByRole('heading', { name: 'experience.' })).toBeInTheDocument();
  });

  it('renders a Timeline containing all experience entries', () => {
    render(<ExperienceSection />);
    // start_dates may not be unique; use getAllByText and assert at least one match
    data.experience.forEach((exp) => {
      expect(screen.getAllByText(new RegExp(exp.start_date)).length).toBeGreaterThanOrEqual(1);
    });
  });

  it('renders the correct number of timeline date entries', () => {
    render(<ExperienceSection />);
    // Each experience renders "start_date - end_date" as a paragraph
    const dateItems = screen.getAllByText(/ - /);
    expect(dateItems.length).toBeGreaterThanOrEqual(data.experience.length);
  });

  it('renders at least one entry for each unique company', () => {
    render(<ExperienceSection />);
    const uniqueCompanies = [...new Set(data.experience.map((e) => e.company))];
    uniqueCompanies.forEach((company) => {
      expect(screen.getAllByText(company).length).toBeGreaterThanOrEqual(1);
    });
  });
});
