import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './config/localization.js';
import './index.css'
import App from './App.jsx'
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Layout from './layouts/Layout.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Layout/>}>
          <Route path='' element={<App/>}/>
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
)
