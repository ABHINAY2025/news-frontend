import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { BrowserRouter } from "react-router-dom"; 
import { NewsProvider } from './context/NewsContext.jsx';

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    {/* <StrictMode> */}
      <NewsProvider>
        <App />
      </NewsProvider>
    {/* </StrictMode> */}
  </BrowserRouter>,
)
