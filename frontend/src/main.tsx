import '@fontsource-variable/figtree'
import '@fontsource-variable/gabarito'
import './styles/index.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './app/App'

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
