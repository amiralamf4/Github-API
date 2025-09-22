import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx' 
import { BrowserRouter } from 'react-router-dom'
import ApiContext from './context/Apicontext.jsx'

import { ToastContainer } from 'react-toastify/unstyled'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ApiContext>
    <BrowserRouter>
    <App />
    <ToastContainer />
    </BrowserRouter>
    </ApiContext>
  </StrictMode>,
)
