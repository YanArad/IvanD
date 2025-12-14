import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, toHaveNoViolations } from 'jest-axe';
import { DarkModeToggle } from './DarkModeToggle';
import { ThemeProvider } from '../contexts/ThemeContext';

expect.extend(toHaveNoViolations);

const renderWithTheme = (component: React.ReactElement) => {
  return render(<ThemeProvider>{component}</ThemeProvider>);
};

describe('DarkModeToggle', () => {
  describe('Functionality Tests', () => {
    test('renders toggle button', () => {
      renderWithTheme(<DarkModeToggle />);
      const button = screen.getByRole('button', { name: /toggle dark mode/i });
      expect(button).toBeInTheDocument();
    });

    test('displays moon icon in light mode by default', () => {
      renderWithTheme(<DarkModeToggle />);
      const button = screen.getByRole('button');
      expect(button).toHaveTextContent('🌙');
    });

    test('toggles theme on click', async () => {
      const user = userEvent.setup();
      renderWithTheme(<DarkModeToggle />);
      
      const button = screen.getByRole('button', { name: /toggle dark mode/i });
      
      // Initially shows moon (light mode)
      expect(button).toHaveTextContent('🌙');
      
      // Click to switch to dark mode
      await user.click(button);
      expect(button).toHaveTextContent('☀️');
      
      // Click again to switch back to light mode
      await user.click(button);
      expect(button).toHaveTextContent('🌙');
    });

    test('theme persists after toggle', async () => {
      const user = userEvent.setup();
      localStorage.clear();
      
      renderWithTheme(<DarkModeToggle />);
      const button = screen.getByRole('button', { name: /toggle dark mode/i });
      
      // Toggle to dark mode
      await user.click(button);
      
      // Check localStorage was updated
      expect(localStorage.getItem('theme')).toBe('dark');
      
      // Toggle back to light mode
      await user.click(button);
      expect(localStorage.getItem('theme')).toBe('light');
    });

    test('loads saved theme from localStorage', () => {
      localStorage.setItem('theme', 'dark');
      
      renderWithTheme(<DarkModeToggle />);
      const button = screen.getByRole('button');
      
      // Should show sun icon since theme is dark
      expect(button).toHaveTextContent('☀️');
      
      localStorage.clear();
    });
  });

  describe('Accessibility Tests', () => {
    test('button has accessible label', () => {
      renderWithTheme(<DarkModeToggle />);
      const button = screen.getByRole('button', { name: /toggle dark mode/i });
      expect(button).toHaveAttribute('aria-label', 'Toggle dark mode');
    });

    test('button has title for tooltip', () => {
      renderWithTheme(<DarkModeToggle />);
      const button = screen.getByRole('button');
      expect(button).toHaveAttribute('title', 'Toggle Dark Mode');
    });

    test('icon has aria-hidden attribute', () => {
      renderWithTheme(<DarkModeToggle />);
      const icon = screen.getByRole('button').querySelector('.toggle-icon');
      expect(icon).toHaveAttribute('aria-hidden', 'true');
    });

    test('button is keyboard accessible', async () => {
      const user = userEvent.setup();
      renderWithTheme(<DarkModeToggle />);
      
      const button = screen.getByRole('button', { name: /toggle dark mode/i });
      
      // Tab to focus the button
      await user.tab();
      expect(button).toHaveFocus();
      
      // Press Enter to toggle
      await user.keyboard('{Enter}');
      expect(button).toHaveTextContent('☀️');
      
      // Press Space to toggle back
      await user.keyboard(' ');
      expect(button).toHaveTextContent('🌙');
    });

    test('has no accessibility violations', async () => {
      const { container } = renderWithTheme(<DarkModeToggle />);
      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });

    test('maintains focus after theme toggle', async () => {
      const user = userEvent.setup();
      renderWithTheme(<DarkModeToggle />);
      
      const button = screen.getByRole('button', { name: /toggle dark mode/i });
      
      await user.click(button);
      expect(button).toHaveFocus();
    });
  });

  describe('Browser Compatibility', () => {
    test('button type is set to button', () => {
      renderWithTheme(<DarkModeToggle />);
      const button = screen.getByRole('button');
      expect(button).toHaveAttribute('type', 'button');
    });

    test('applies correct CSS classes', () => {
      renderWithTheme(<DarkModeToggle />);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('dark-mode-toggle');
      
      const container = button.closest('.dark-mode-toggle-container');
      expect(container).toBeInTheDocument();
    });
  });
});