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
import Test from './layouts/Test.jsx';
import Partners from './layouts/partners/Partners.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Layout/>}>
          <Route path='' element={<Home/>}/>
          <Route path='shows' element={<Shows itemTitleClassName="text-[var(--clr-yellow)]" itemClassName="text-white comp-card-show-catalogue" titleClassName="text-white" extended={false} title="shows" containerClassName="comp-shows"/>}/>
          <Route path='poster' element={<Shows itemClassName="comp-card-show" extended={true} title="poster"/>}/>
          <Route path='actors' element={<Actors />}/>
          <Route path='theater' element={<Theater />}/>
          <Route path='reviews' element={<Reviews/>} />
          <Route path='test' element={<Test/>} />
          <Route path='partners' element={<Partners/>}/>
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
)
