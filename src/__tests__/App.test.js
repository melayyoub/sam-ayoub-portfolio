import { render, screen } from '@testing-library/react';
import resumeData from '../../public/assets/resume.json';
import App from '../App';

jest.mock('../components/Office3D', () => () => null);
jest.mock('../components/AIChat', () => () => null);

test('loads the resume data and renders the portfolio', async () => {
  window.IntersectionObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
  global.fetch = jest.fn(() => Promise.resolve({ json: () => Promise.resolve(resumeData) }));
  render(<App />);
  expect(await screen.findByRole('heading', { level: 1 })).toHaveTextContent('Sam Ayoub, MBA');
  expect(screen.getByText(/All rights reserved/)).toBeInTheDocument();
});
