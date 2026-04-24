import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Timeline, { Experience } from '../Timeline';

const makeExp = (overrides: Partial<Experience> = {}): Experience => ({
  role: 'Engineer',
  company: 'Acme Corp',
  start_date: 'Jan 2023',
  end_date: 'Dec 2023',
  city: 'Calgary',
  province: 'AB',
  country: 'Canada',
  description: ['Did things'],
  ...overrides,
});

describe('Timeline', () => {
  it('renders nothing when given an empty array', () => {
    const { container } = render(<Timeline experiences={[]} />);
    expect(container.querySelector('[class*="timelineItem"]')).toBeNull();
  });

  it('renders the correct number of timeline items', () => {
    const exps = [makeExp({ company: 'A' }), makeExp({ company: 'B' }), makeExp({ company: 'C' })];
    render(<Timeline experiences={exps} />);
    expect(screen.getAllByText(/Jan 2023 - Dec 2023/)).toHaveLength(3);
  });

  it('renders role, company, start_date, and end_date for each experience', () => {
    render(<Timeline experiences={[makeExp()]} />);
    expect(screen.getByText('Acme Corp')).toBeInTheDocument();
    expect(screen.getByText(/Engineer/)).toBeInTheDocument();
    expect(screen.getByText('Jan 2023 - Dec 2023')).toBeInTheDocument();
  });

  it('renders city and province when province is present', () => {
    render(<Timeline experiences={[makeExp({ city: 'Calgary', province: 'AB', country: 'Canada' })]} />);
    expect(screen.getByText(/Calgary, AB, Canada/)).toBeInTheDocument();
  });

  it('omits province when province is an empty string', () => {
    render(<Timeline experiences={[makeExp({ city: 'Dhaka', province: '', country: 'Bangladesh' })]} />);
    expect(screen.getByText(/Dhaka, Bangladesh/)).toBeInTheDocument();
    expect(screen.queryByText(/Dhaka, ,/)).toBeNull();
  });

  it('renders each description item', () => {
    const exp = makeExp({ description: ['Task one', 'Task two'] });
    render(<Timeline experiences={[exp]} />);
    expect(screen.getByText('Task one')).toBeInTheDocument();
    expect(screen.getByText('Task two')).toBeInTheDocument();
  });

  it('applies timelineDotLast class only to the last item', () => {
    const exps = [makeExp({ company: 'First' }), makeExp({ company: 'Last' })];
    const { container } = render(<Timeline experiences={exps} />);
    const dots = container.querySelectorAll('[class*="timelineDot"]');
    expect(dots[0].className).toContain('timelineDot');
    expect(dots[0].className).not.toContain('timelineDotLast');
    expect(dots[1].className).toContain('timelineDotLast');
  });

  it('applies timelineDotLast to the only item in a single-item array', () => {
    const { container } = render(<Timeline experiences={[makeExp()]} />);
    const dot = container.querySelector('[class*="timelineDot"]');
    expect(dot?.className).toContain('timelineDotLast');
  });
});
