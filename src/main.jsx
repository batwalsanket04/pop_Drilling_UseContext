import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
 
import Contextdata from './Contextdata.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App
    
    name="sanket"
    email="batwalsanket@gmail.com"
    /> */}


    {/* Context AIP */}
    <Contextdata/>
  </StrictMode>
)
