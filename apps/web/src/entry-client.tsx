import '@fontsource/noto-nastaliq-urdu/arabic-500.css';
import '@fontsource/noto-nastaliq-urdu/arabic-700.css';
import '@fontsource/reem-kufi/latin-700.css';
import '@fontsource/source-sans-3/latin-400.css';
import '@fontsource/source-sans-3/latin-ext-400.css';
import '@fontsource/source-sans-3/latin-600.css';
import '@siyar/scenes/scenes.css';
import './styles/base.css';
import './styles/banner.css';
import './styles/shelf.css';
import './styles/story.css';
import './styles/intro-player.css';
import './styles/listening-mode.css';
import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter, MemoryRouter } from 'react-router';
import { App } from './app.tsx';

const root = document.getElementById('root');
if (!root) throw new Error('index.html has no #root');

const Router = import.meta.env.MODE === 'standalone' ? MemoryRouter : BrowserRouter;
const app = (
  <StrictMode>
    <Router>
      <App />
    </Router>
  </StrictMode>
);

// Built pages arrive with their HTML in place. The development server sends an empty root.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
