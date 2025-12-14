import React from 'react';
import { render, screen, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeProvider, useTheme } from './ThemeContext';

// Test component to access theme context
const TestComponent = () => {
  const { theme, toggleTheme } = useTheme();
  return (
    <div>
      <div data-testid="current-theme">{theme}</div>
      <button onClick={toggleTheme}>Toggle</button>
    </div>
  );
};

describe('ThemeContext', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute('data-theme');
  });

  afterEach(() => {
    localStorage.clear();
  });

  describe('Functionality Tests', () => {
    test('provides default theme as light', () => {
      render(
        <ThemeProvider>
          <TestComponent />
        </ThemeProvider>
      );
      
      expect(screen.getByTestId('current-theme')).toHaveTextContent('light');
    });

    test('toggles theme from light to dark', async () => {
      const user = userEvent.setup();
      render(
        <ThemeProvider>
          <TestComponent />
        </ThemeProvider>
      );
      
      expect(screen.getByTestId('current-theme')).toHaveTextContent('light');
      
      await user.click(screen.getByRole('button'));
      expect(screen.getByTestId('current-theme')).toHaveTextContent('dark');
    });

    test('toggles theme from dark to light', async () => {
      const user = userEvent.setup();
      localStorage.setItem('theme', 'dark');
      
      render(
        <ThemeProvider>
          <TestComponent />
        </ThemeProvider>
      );
      
      expect(screen.getByTestId('current-theme')).toHaveTextContent('dark');
      
      await user.click(screen.getByRole('button'));
      expect(screen.getByTestId('current-theme')).toHaveTextContent('light');
    });

    test('saves theme to localStorage on toggle', async () => {
      const user = userEvent.setup();
      render(
        <ThemeProvider>
          <TestComponent />
        </ThemeProvider>
      );
      
      await user.click(screen.getByRole('button'));
      expect(localStorage.getItem('theme')).toBe('dark');
      
      await user.click(screen.getByRole('button'));
      expect(localStorage.getItem('theme')).toBe('light');
    });

    test('loads theme from localStorage on mount', () => {
      localStorage.setItem('theme', 'dark');
      
      render(
        <ThemeProvider>
          <TestComponent />
        </ThemeProvider>
      );
      
      expect(screen.getByTestId('current-theme')).toHaveTextContent('dark');
    });

    test('applies theme to document root', () => {
      render(
        <ThemeProvider>
          <TestComponent />
        </ThemeProvider>
      );
      
      expect(document.documentElement.getAttribute('data-theme')).toBe('light');
    });

    test('updates document root when theme changes', async () => {
      const user = userEvent.setup();
      render(
        <ThemeProvider>
          <TestComponent />
        </ThemeProvider>
      );
      
      await user.click(screen.getByRole('button'));
      expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
      
      await user.click(screen.getByRole('button'));
      expect(document.documentElement.getAttribute('data-theme')).toBe('light');
    });

    test('theme persists across page reloads', () => {
      // Simulate first render
      const { unmount } = render(
        <ThemeProvider>
          <TestComponent />
        </ThemeProvider>
      );
      
      act(() => {
        screen.getByRole('button').click();
      });
      
      unmount();
      
      // Simulate page reload
      render(
        <ThemeProvider>
          <TestComponent />
        </ThemeProvider>
      );
      
      expect(screen.getByTestId('current-theme')).toHaveTextContent('dark');
    });
  });

  describe('Error Handling', () => {
    test('throws error when useTheme is used outside ThemeProvider', () => {
      // Suppress console.error for this test
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation();
      
      expect(() => {
        render(<TestComponent />);
      }).toThrow('useTheme must be used within a ThemeProvider');
      
      consoleSpy.mockRestore();
    });
  });
});