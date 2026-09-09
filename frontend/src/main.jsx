import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'

/* scripts/prerender-head.mjs bakes a per-route <head> into the static
   HTML so crawlers that never run JavaScript — WhatsApp, Facebook,
   LinkedIn, X, Slack — get real titles, descriptions, images and
   JSON-LD. Once React is about to mount it renders its own copies via
   <Seo>, so the static ones are removed here to leave exactly one of
   each. Values are identical either way; both come from src/data/seo.js. */
document
  .querySelectorAll("[data-prerendered-seo]")
  .forEach((node) => node.remove());

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <StrictMode>
      <App />
    </StrictMode>
  </BrowserRouter>,
)
