import React from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import { Header } from './components/Header';
import './styles/global.css';

function App() {
  return (
    <ThemeProvider>
      <div className="app">
        <Header />
        <main className="app-content">
          <h2>Welcome to the Dark Mode Demo</h2>
          <p>
            Click the toggle in the top-right corner to switch between light and dark modes.
            Your preference will be saved and persist across page reloads.
          </p>
          <section>
            <h3>Features</h3>
            <ul>
              <li>Smooth transitions between themes</li>
              <li>Persistent theme preference</li>
              <li>Keyboard accessible</li>
              <li>Screen reader friendly</li>
              <li>WCAG 2.1 AA compliant contrast ratios</li>
            </ul>
          </section>
        </main>
      </div>
    </ThemeProvider>
  );
}

export default App;