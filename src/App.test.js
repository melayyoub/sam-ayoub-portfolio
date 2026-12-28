import { render, screen } from '@testing-library/react';
import resumeData from '../public/assets/resume.json';
import Header from './components/Header';
import Resume from './components/Resume';

beforeAll(() => {
  window.IntersectionObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
});

test('header shows the name and primary actions', () => {
  render(<Header data={resumeData.main} />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Sam Ayoub, MBA');
  expect(screen.getByRole('button', { name: 'View Resume' })).toBeInTheDocument();
});

test('experience groups every role under a single employer entry', () => {
  render(<Resume data={resumeData.resume} />);
  const companies = new Set(resumeData.resume.work.map((job) => job.company));
  companies.forEach((company) => {
    expect(screen.getAllByRole('heading', { name: company })).toHaveLength(1);
  });
  resumeData.resume.work.forEach((job) => {
    expect(screen.getByText(job.title)).toBeInTheDocument();
  });
});
