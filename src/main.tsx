import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Side-effect import: this runs i18n.init() before App ever renders,
// so the first render already has the right language loaded.
import './i18n'

import './styles/index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
