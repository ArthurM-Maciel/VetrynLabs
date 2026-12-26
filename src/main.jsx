import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './base.css'
import App from './App.jsx'
import Cursor from './Cursor.jsx'
import Menu from './Menu.jsx'
import Reserva from './Reserva.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Reserva>
      <Menu />
      <App />
      <Cursor />
    </Reserva>
  </StrictMode>,
)
