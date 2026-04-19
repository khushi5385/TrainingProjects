import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Counter from './components/Counter.jsx'
import Switch from './components/Switch.jsx'
import Todo from './components/Todo.jsx'
import Regform from './components/Form.jsx'
import './components/Counter.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
