import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { useRouter } from 'next/navigation';
import ProjectsPage from '../page';
import projects from '../../data/project.json';

describe('ProjectsPage', () => {
  let mockPush: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    mockPush = vi.fn();
    vi.mocked(useRouter).mockReturnValue({
      push: mockPush,
      replace: vi.fn(),
      prefetch: vi.fn(),
      back: vi.fn(),
      forward: vi.fn(),
    });
    vi.clearAllMocks();
    mockPush = vi.fn();
    vi.mocked(useRouter).mockReturnValue({ push: mockPush, replace: vi.fn(), prefetch: vi.fn(), back: vi.fn(), forward: vi.fn() });
  });

  it('renders the "Projects" heading', () => {
    render(<ProjectsPage />);
    expect(screen.getByRole('heading', { name: 'Projects' })).toBeInTheDocument();
  });

  it('renders one card per project in project.json', () => {
    render(<ProjectsPage />);
    projects.projects.forEach((proj) => {
      expect(screen.getByText(proj.title)).toBeInTheDocument();
    });
  });

  it('renders the description for each project', () => {
    render(<ProjectsPage />);
    projects.projects.forEach((proj) => {
      expect(screen.getByText(proj.description)).toBeInTheDocument();
    });
  });

  it('renders each technology tag for each project', () => {
    render(<ProjectsPage />);
    projects.projects.forEach((proj) => {
      proj.technologies.forEach((tech) => {
        expect(screen.getByText(tech)).toBeInTheDocument();
      });
    });
  });

  it('renders the project image for each card', () => {
    render(<ProjectsPage />);
    const images = screen.getAllByRole('img');
    expect(images.length).toBeGreaterThanOrEqual(projects.projects.length);
  });

  it('renders a "View Details →" button on each card', () => {
    render(<ProjectsPage />);
    const btns = screen.getAllByText('View Details →');
    expect(btns).toHaveLength(projects.projects.length);
  });

  it('calls router.push with the project id when a card is clicked', () => {
    render(<ProjectsPage />);
    const firstCard = screen.getByText(projects.projects[0].title).closest('[class*="projectCard"]')!;
    fireEvent.click(firstCard);
    expect(mockPush).toHaveBeenCalledWith(`/projects/${projects.projects[0].id}`);
  });

  it('renders "Live Link ↗" only for projects with a non-empty link', () => {
    render(<ProjectsPage />);
    const liveLinks = screen.getAllByText('Live Link ↗');
    const projectsWithLinks = projects.projects.filter((p) => p.link);
    expect(liveLinks).toHaveLength(projectsWithLinks.length);
  });

  it('the live link has target="_blank" and rel="noopener noreferrer"', () => {
    render(<ProjectsPage />);
    const liveLink = screen.getAllByText('Live Link ↗')[0].closest('a')!;
    expect(liveLink).toHaveAttribute('target', '_blank');
    expect(liveLink).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('clicking a live link does NOT call router.push (stopPropagation)', () => {
    render(<ProjectsPage />);
    const liveLink = screen.getAllByText('Live Link ↗')[0];
    fireEvent.click(liveLink);
    expect(mockPush).not.toHaveBeenCalled();
  });
});
