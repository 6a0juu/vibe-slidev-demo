# GEMINI.md - OpenClaw Gov Slidev Demo

## Project Overview
This project is a high-fidelity, interactive presentation demo built with **Slidev**. It showcases the application of **OpenClaw** (an AI agent framework) in government scenarios. The demo is designed to be visually appealing and functional, demonstrating advanced features like interactive React dashboards, custom transitions, and complex flowcharts.

### Main Technologies
- **[Slidev](https://sli.dev/):** The core presentation framework (based on Vite, Vue, and Markdown).
- **React (v19):** Used for advanced interactive components via `slidev-addon-react`.
- **Mermaid.js:** For rendering business process flowcharts.
- **Vanilla CSS & Tailwind:** For custom styling and responsive layouts.
- **Vue:** For custom navigation controls (`custom-nav-controls.vue`).

### Key Features
- **Interactive Cockpit:** A real-time React dashboard (`GovernanceCockpit.tsx`) showing simulation data for consultation, approval, and risk management.
- **Business Process Maps:** Mermaid diagrams showing the synergy between human and AI in government workflows.
- **Advanced Navigation:** Custom links (`Link` component) and a table of contents (`Toc`).
- **Visual Polish:** Extensive use of `v-motion` for entrance animations and the View Transitions API for "global-to-local" zooming effects.
- **Theming:** Heavily customized `seriph` theme with a professional "Gov-Tech" aesthetic.

---

## Building and Running

### Prerequisites
- Node.js (Latest LTS recommended)
- `npm` or `pnpm`

### Commands
> **Note:** These commands are inferred from the `package.json` definition found in `prompt.txt`. Ensure a `package.json` exists in the root before running.

- **Install Dependencies:**
  ```bash
  npm install
  ```
- **Start Development Server:**
  ```bash
  npm run dev
  ```
  Runs the slidev server (usually at `http://localhost:3030`).
- **Build for Production:**
  ```bash
  npm run build
  ```
  Generates a static site in the `dist/` directory.
- **Export to PDF:**
  ```bash
  npm run export
  ```

---

## Directory Structure & Key Files

- `slides.md`: **Entry Point.** Contains all slide content, frontmatter configuration, and layout definitions.
- `react-components/`:
  - `GovernanceCockpit.tsx`: The primary React-based interactive dashboard.
  - `index.ts`: Exports components for use in `slides.md`.
- `styles/index.css`: Global CSS variables and component-level styling (e.g., `.hero-shell`, `.panel-card`).
- `custom-nav-controls.vue`: A custom Vue component providing additional UI controls (like Zoom).
- `prompt.txt`: A reference file containing the source code of the project's components and configuration.

---

## Development Conventions

- **Interactive Elements:** Use React components for high-complexity stateful UI. Pass them to Slidev using the `<React is="ComponentName" />` syntax.
- **Styling:**
  - Use the pre-defined CSS variables in `styles/index.css` (e.g., `--oc-teal`, `--oc-ink`) to maintain brand consistency.
  - Prefer Slidev's built-in Tailwind classes for layout adjustments.
- **Animations:** Use `v-click` for simple step-throughs and `v-motion` for fine-grained entrance animations.
- **Navigation:** Use the `<Link to="alias" />` component for internal routing between slides.
- **Assets:** Most visuals are generated via CSS (gradients, grids) to keep the project lightweight and "code-driven".
