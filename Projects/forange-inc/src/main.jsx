import React from 'react'
import ReactDOM from 'react-dom/client'
import Roots from './Roots';
import { Customers, GetStarted, Home, Pricing, Projects, Services,  } from "./components";
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from "react-router-dom";
import './index.css'

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={ <Roots /> }>
      <Route path="" element={ <Home /> } />
      <Route path="services" element={ <Services /> } />
      <Route path="customers" element={ <Customers /> } />
      <Route path="pricing" element={ <Pricing /> } />
      <Route path="projects" element={ <Projects /> } />
      <Route path="get-started" element={ <GetStarted /> } />
    </Route>
  )
)

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} /> 
  </React.StrictMode>,
)
