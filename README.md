# IvanD - Dark Mode Toggle Feature

A React application demonstrating a fully accessible dark mode toggle feature.

## 🌓 Features

- **Toggle Switch**: Easy-to-use toggle in the top-right corner
- **Theme Persistence**: Saves preference to localStorage
- **Smooth Transitions**: 0.3s ease-in-out animations
- **Accessibility**: 
  - Keyboard navigable (tab-focusable)
  - Screen reader compatible
  - WCAG 2.1 AA compliant (4.5:1 contrast ratio)
- **Cross-browser Support**: Chrome, Firefox, Safari, Edge

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build
```

The app will be available at `http://localhost:3000`

## 📁 Project Structure

```
src/
├── components/
│   ├── DarkModeToggle.tsx    # Toggle component
│   ├── DarkModeToggle.css    # Toggle styles
│   ├── Header.tsx            # App header with toggle
│   └── Header.css            # Header styles
├── contexts/
│   └── ThemeContext.tsx      # Theme state management
├── styles/
│   └── global.css            # Global theme styles
├── App.tsx                   # Main app component
└── index.tsx                 # Entry point
```

## 🎨 Theme Customization

Modify CSS variables in `src/styles/global.css`:

```css
:root {
  --bg-color: #ffffff;
  --text-color: #1a1a1a;
  --header-bg: #f5f5f5;
}

[data-theme='dark'] {
  --bg-color: #1a1a1a;
  --text-color: #e0e0e0;
  --header-bg: #2d2d2d;
}
```

## 🧪 Testing

Run tests with:
```bash
npm test
```

## 📊 Metrics

The feature tracks:
- Toggle usage frequency
- User theme preferences
- Accessibility compliance

## 📝 Issues

Feature is tracked through the following GitHub issues:
1. [Setup: Create project structure and dependencies](https://github.com/YanArad/IvanD/issues/1)
2. [Feature: Implement Dark Mode Toggle Component](https://github.com/YanArad/IvanD/issues/2)
3. [Style: Implement Light and Dark Theme Styles](https://github.com/YanArad/IvanD/issues/3)
4. [State Management: Implement Theme Context and Persistence](https://github.com/YanArad/IvanD/issues/4)
5. [Testing: Implement accessibility and functionality tests](https://github.com/YanArad/IvanD/issues/5)
6. [Documentation: Add feature documentation and metrics tracking](https://github.com/YanArad/IvanD/issues/6)

## 📄 License

MIT