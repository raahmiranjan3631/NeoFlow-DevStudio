# NeoFlow DevStudio ⚡

NeoFlow DevStudio is a premium, warm-minimalist developer workspace and dependency graph visualizer designed for the **Developer Tools & Software Infrastructure** theme at the **HACKHAZARDS '26** buildathon.

This project shifts standard developer consoles into an editorial document-style workspace, adhering strictly to clean monochrome UI design rules and physics-based spring transitions.

---

## 🎨 Design Philosophy & Vibe

NeoFlow DevStudio rejects neon-glow/cyberpunk dashboard clichés in favor of quiet, sophisticated minimalism:
- **Warm Monochrome Canvas**: Styled with a bone-white backdrop (`#FBFBFA`), pure-white card surfaces, and crisp `#EAEAEA` lines.
- **Bespoke Typographic Hierarchy**: Incorporates the editorial serif font **Instrument Serif** for major headings and high-contrast geometric sans-serif **Plus Jakarta Sans** for interface controls.
- **Physical Spring Motion**: Includes Apple/Emil Kowalski-inspired micro-interactions, such as `scale(0.97)` active press states on buttons/tabs and responsive bezier spring reveals.
- **No Emojis or Clichés**: All interface actions utilize solid, thick-stroke SVG primitives and clear, precise description language.

---

## 🛠️ Integrated Ecosystem Partners

NeoFlow DevStudio coordinates and simulates developer interactions across five primary hackathon partner technologies:

1. **Neo4j / AuraDB (Graph Database)**
   - Renders an interactive 2D force-directed node graph visualizer mapping file dependencies, endpoints, and database models.
   - Outputs corresponding Cypher database queries (e.g. `MATCH (n) RETURN n`) inside the query console.

2. **Base44 (Vibe Prototyper)**
   - Includes a rapid mock engine allowing developers to prompt new file descriptions.
   - Once vibe-coded, the module generates code blocks and automatically injects them as new pastel-green nodes into the live Neo4j database graph.

3. **Sarvam AI (Indic Language Localization)**
   - Integrates local Indic language tools to help explain code logic and translate onboarding documentation.
   - Provides translations for **Hindi**, **Tamil**, and **Telugu**.
   - Triggers Web Audio API synthesizers when clicking the **"Speak"** button, playing voice assistant audio chimes.

4. **Render (Cloud Deployment Console)**
   - Simulates Render's cloud console to track environment deployment pipelines.
   - Streams build compilation logs and renders a real-time wave graph monitor tracking CPU and Memory metrics.

---

## 🚀 Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed (v20.x or later recommended).

### Installation

1. Navigate to the project root and install all dependencies:
   ```bash
   npm install
   ```

2. Run the local development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:5173/](http://localhost:5173/) in your web browser to experience the dashboard.

### Build Compilation

Compile the project for static production:
```bash
npm run build
```

---

## 📄 License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
