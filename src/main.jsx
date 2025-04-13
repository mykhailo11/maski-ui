import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './config/localization.js';
import './index.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Layout from './layouts/Layout.jsx';
import Home from './layouts/home/Home.jsx';
import Shows from './layouts/shows/Shows.jsx';
import Actors from './layouts/actors/Actors.jsx';
import Theater from './layouts/theater/Theater.jsx';
import Reviews from './layouts/reviews/Reviews.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Layout/>}>
          <Route path='' element={<Home/>}/>
          <Route path='shows' element={<Shows extended={false} title="shows"/>}/>
          <Route path='poster' element={<Shows extended={true} title="poster"/>}/>
          <Route path='actors' element={<Actors />}/>
          <Route path='theater' element={<Theater />}/>
          <Route path='reviews' element={<Reviews/>} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
)
