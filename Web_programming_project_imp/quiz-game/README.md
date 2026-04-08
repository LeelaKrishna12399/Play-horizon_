# Play Horizon — Arcade

<div align="center">
  <p><b>A browser-based gaming hub featuring three interactive games: Sudoku, Neon Snake, and QuizMaster.</b></p>
  <p><i>Crafted with a premium dark neon UI and smooth single-page navigation.</i></p>
</div>

---

## 🎯 1. Project Overview (Introduction)
- **Project Name**: Play Horizon - Arcade
- **Core Concept**: A static, single-page browser application (SPA) offering multiple mini-games within a unified, visually engaging environment.
- **Design Language**: Premium dark mode UI, neon accents, glassmorphism, and smooth interactive transitions.
- **Primary Objective**: Deliver a seamless, client-side gaming experience using modern web technologies without the need for complex backend servers or heavy JavaScript bundlers.

## ✨ 2. Key Highlights & Features
- **Centralized Home Hub**: A sleek landing dashboard serving as the gateway to all three distinct game modules.
- **Instant Playability**: Zero setup or installation required for players; instantly playable in any modern web browser.
- **Buildless Architecture**: Runs raw React with ES Modules directly in the browser—no Webpack, Vite, or Node.js compilation required.

## 🧠 3. Game Module: QuizMaster
- **Description**: A high-paced trivia challenge designed to test general knowledge.
- **Mechanics**: Players answer a 10-question timed quiz.
- **Scoring System**: Dynamic point allocation based on question difficulty and speed.

## 🐍 4. Game Module: Neon Snake
- **Description**: A modern, vibrant recreation of the classic arcade favorite.
- **Mechanics**: Real-time grid navigation where the player must collect items to grow while avoiding collision.
- **Controls**: Fully optimized for physical desktop keyboards (supporting both Arrow Keys and WASD layouts).

## 🧩 5. Game Module: Sudoku
- **Description**: A dynamically generated logic-based number puzzle.
- **Mechanics**: Evaluates board state in real-time, offering multiple difficulty configurations for replays.
- **Input Accessibility**: Dual-input support featuring both physical keyboard capture and a responsive on-screen numpad for seamless touch/mobile usage.

## 🛠 6. Technical Stack & Engineering
- **Core Web Standards**: HTML5, Vanilla CSS3, JavaScript (ES6+ Modules).
- **UI Framework Library**: **React 18** (implemented via direct `createElement` calls) for component-based rendering.
- **Iconography**: **Lucide React** utilized for crisp, scalable vector graphics.
- **Dependency Management**: Utlizes browser-native **Import Maps**, pulling libraries dynamically via the **esm.sh** CDN.

## 🚀 7. Deployment & Hosting
- **Hosting Platform**: Live hosted via **GitHub Pages**.
- **CI/CD Pipeline**: Streamlined continuous deployment configured through **GitHub Actions** (`deploy-pages.yml`).
- **Static Assets Delivery**: `.nojekyll` configuration ensures exact, raw file delivery without legacy Ruby/Jekyll processing overhead.
- **Performance**: Edge-cached delivery for rapid load times across global regions.

## 📂 8. Application Architecture
- **`index.html`**: The architectural entry point containing the Import Map and the primary application shell.
- **`js/` Directory**: Contains the single-page application router (`App.js`), raw game components (`Sudoku.js`, `Snake.js`, etc.), and application data.
- **`css/styles.css`**: Centralized stylesheet managing global custom properties, neon themes, and animations.
- **`assets/`**: Dedicated path for background images, branding, and UI assets.

## 💡 9. Conclusion & Future Scope
- **Educational Outcomes**: Demonstrates advanced Vanilla JavaScript usage, React without JSX, and modern ES module capabilities.
- **Future Enhancements**: 
  - Integrating a backend database for global cross-player leaderboards.
  - Adding Progressive Web App (PWA) support for offline mobile gameplay.
  - Expanding the library with additional mini-games like Tetris or Pac-Man.

---
> **Presentation Tip for AI Tools:** The sections above are already structured as individual slides. Use the H2 (##) headings as slide titles and the bullet points as slide content.
