# Athena - Workflow Automation Platform

A sophisticated React application that replicates a workflow automation platform interface with drag-and-drop functionality, agent configuration, and visual workflow building.

## Features

- **Object Library Sidebar**: Expandable sections for LLMs, Agents, and Tools
- **Visual Workflow Canvas**: Drag-and-drop interface for building workflows
- **Agent Configuration Panel**: Detailed configuration options for AI agents
- **Tab Navigation**: Multiple views (Rag, Agents, Agents Flow)
- **Responsive Design**: Modern, clean interface with proper spacing

## Tech Stack

- React 18 with Vite
- React Router DOM for navigation
- Lucide React for icons
- CSS Modules for styling

## Getting Started

### Prerequisites

- Node.js (version 18 or higher recommended)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

### Development

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build

Build for production:
```bash
npm run build
```

### Preview

Preview the production build:
```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── MainLayout.jsx      # Main application layout
│   ├── TopNavigation.jsx   # Tab navigation component
│   ├── Sidebar.jsx         # Object library sidebar
│   ├── Canvas.jsx          # Workflow canvas area
│   ├── RightPanel.jsx      # Agent configuration panel
│   └── *.css              # Component styles
├── App.jsx                # Main application component
├── App.css               # Global styles
└── main.jsx              # Application entry point
```

## Component Overview

### MainLayout
The main container component that manages the overall layout and state coordination between components.

### TopNavigation
Tab-based navigation system allowing users to switch between different views (Rag, Agents, Agents Flow).

### Sidebar
Object library containing expandable sections for different tool categories including LLMs, Agents, and various tool types.

### Canvas
Visual workflow area where users can drag and drop components to build automation workflows. Features a grid background and interactive nodes.

### RightPanel
Configuration panel that appears when an agent is selected, providing detailed configuration options including model selection, parameters, and system prompts.

## Development Notes

- The application uses functional components with React hooks
- State management is handled through props and local component state
- CSS is modular with component-specific stylesheets
- The design follows modern UI/UX principles with proper visual hierarchy

## Future Enhancements

- Add drag-and-drop functionality between sidebar and canvas
- Implement node connections and workflow validation
- Add more tool types and configuration options
- Implement data persistence and export functionality
- Add real-time collaboration features+ Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
