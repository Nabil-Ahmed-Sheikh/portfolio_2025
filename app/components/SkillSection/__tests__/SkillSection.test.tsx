import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import SkillSection from '../SkillSection';
import data from '../../../data/data.json';

describe('SkillSection', () => {
  it('renders the "skills." heading', () => {
    render(<SkillSection />);
    expect(screen.getByRole('heading', { name: 'skills.' })).toBeInTheDocument();
  });

  it('renders one skill category for each entry in data.skills', () => {
    render(<SkillSection />);
    data.skills.forEach((skill) => {
      expect(screen.getByText(skill.name)).toBeInTheDocument();
    });
  });

  it('renders all detail strings within each skill category', () => {
    render(<SkillSection />);
    data.skills.forEach((skill) => {
      skill.details.forEach((detail) => {
        expect(screen.getByText(detail)).toBeInTheDocument();
      });
    });
  });

  it('renders the correct total number of skill items', () => {
    const { container } = render(<SkillSection />);
    const items = container.querySelectorAll('[class*="skillItem"]');
    expect(items).toHaveLength(data.skills.length);
  });
});
