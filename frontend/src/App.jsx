import React from 'react'
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import NavBar from "./components/NavBar"

import Home from "./pages/Home.jsx"
import Dashboard from "./pages/Dashboard.jsx"

export default function App() {
  return (
    <BrowserRouter>
      <NavBar/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/dashboard" element={<Dashboard/>}/>
        <Route path="/admin" element={<h1>Admin</h1>}/>
      </Routes>
    </BrowserRouter>
  )
}
