import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
{/* App.tsx 의 export를 통해 App를 사용하게 한다.
  jsx  << StrictMode 태그의 구역을  */}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
