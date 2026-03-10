import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { HarborProvider } from '@harbor-baas/react'
import harborConfig from '__HARBOR_CONFIG_PATH__'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HarborProvider config={harborConfig}>
      <App />
    </HarborProvider>
  </StrictMode>,
)
