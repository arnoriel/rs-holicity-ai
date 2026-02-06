import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css' // Pastikan ini ada agar Tailwind jalan
import { BrowserRouter } from 'react-router-dom' // Import ini

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter> {/* Tambahkan pembungkus ini */}
      <App />
    </BrowserRouter>
  </React.StrictMode>,
)