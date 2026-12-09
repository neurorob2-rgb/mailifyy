import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './metallic-minimalist-theme.css'
import App from './App.jsx'
import "./mailify-pro-theme.css";
import "./themeSwitcher.js";
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)