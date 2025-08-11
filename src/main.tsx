declare global {
  // Extend the global object type
  interface Global {
    global: typeof globalThis;
  }
}

if (typeof (globalThis as typeof globalThis & { global?: typeof globalThis }).global === "undefined") {
  (globalThis as typeof globalThis & { global: typeof globalThis }).global = globalThis;
}


import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
