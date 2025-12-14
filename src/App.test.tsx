import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import App from './App';

expect.extend(toHaveNoViolations);

describe('App Integration Tests', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test('renders without crashing', () => {
    render(<App />);
    expect(screen.getByText(/Welcome to the Dark Mode Demo/i)).toBeInTheDocument();
  });

  test('renders header with toggle', () => {
    render(<App />);
    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /toggle dark mode/i })).toBeInTheDocument();
  });

  test('has no accessibility violations', async () => {
    const { container } = render(<App />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('displays feature list', () => {
    render(<App />);
    expect(screen.getByText(/Smooth transitions between themes/i)).toBeInTheDocument();
    expect(screen.getByText(/Persistent theme preference/i)).toBeInTheDocument();
    expect(screen.getByText(/Keyboard accessible/i)).toBeInTheDocument();
    expect(screen.getByText(/Screen reader friendly/i)).toBeInTheDocument();
    expect(screen.getByText(/WCAG 2.1 AA compliant contrast ratios/i)).toBeInTheDocument();
  });
});