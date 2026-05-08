import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import "./styles/index.css";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div className="bg-red-100 text-2xl p-10">
      If this is red, Tailwind works!
    </div>
  </StrictMode>,
)
