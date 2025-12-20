# Visual Editor Testbed

A comprehensive React application designed as a testing environment for visual editing tools, browser extensions, CSS manipulation libraries, and UI development workflows.

## Screenshots

| Light Mode | Dark Mode |
|------------|-----------|
| ![Light Mode](./assets/screenshot-light.png) | ![Dark Mode](./assets/screenshot-dark.png) |

## What is this?

This testbed provides a rich collection of UI components and CSS scenarios that are useful for:

- **Browser extension development** - Test visual editing, CSS inspection, or DOM manipulation extensions
- **Visual editing tools** - Validate CSS property changes across diverse layouts and components
- **CSS library testing** - Verify styling libraries work correctly with various CSS features
- **UI/UX experimentation** - Prototype and test design patterns in a controlled environment
- **Learning CSS** - Explore how different CSS properties behave in practice

## Features

- **20 test sections** covering a wide range of CSS and layout scenarios
- **Dark/Light theme toggle** with system preference detection
- **Collapsible sidebar** navigation
- **Lazy-loaded components** for fast initial load
- **Responsive design** that adapts to different screen sizes

## Test Sections

| Section | Description |
|---------|-------------|
| Flexbox Layouts | Flex container and item properties |
| CSS Grid Layouts | Grid templates, areas, and alignment |
| Positioning | Static, relative, absolute, fixed, sticky |
| Typography | Fonts, text styling, and spacing |
| Box Model | Margins, padding, borders, sizing |
| Colors & Backgrounds | Colors, gradients, background properties |
| Shadows & Effects | Box shadows, text shadows, filters |
| Transforms & Animations | 2D/3D transforms, transitions, keyframes |
| Forms & Inputs | Input fields, buttons, form controls |
| Navigation | Menus, breadcrumbs, tabs |
| Cards & Containers | Card layouts and container patterns |
| Tables & Lists | Table styling and list variations |
| Media Elements | Images, video placeholders, aspect ratios |
| Nested Complexity | Deeply nested component structures |
| Edge Cases | Unusual CSS scenarios and edge cases |
| Responsive Elements | Media query behaviors |
| Interactive States | Hover, focus, active states |
| Z-Index & Stacking | Stacking contexts and layering |
| Overflow & Scroll | Overflow handling and scroll behaviors |
| Pseudo Elements | ::before, ::after, and other pseudo elements |

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd visual-editor-testbed

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint |

## Tech Stack

- **React 19** - UI framework
- **Vite** - Build tool and dev server
- **CSS Custom Properties** - Theming system
- **ESLint** - Code linting

## Project Structure

```
src/
├── App.jsx          # Main application component
├── App.css          # Global styles and CSS variables
├── index.css        # Base styles
├── main.jsx         # Application entry point
└── components/      # Test section components
    ├── LayoutFlexbox.jsx
    ├── LayoutGrid.jsx
    ├── Typography.jsx
    └── ... (20 components total)
```

## Contributing

Contributions are welcome! If you have ideas for additional test scenarios or improvements, feel free to open an issue or submit a pull request.

## License

MIT
