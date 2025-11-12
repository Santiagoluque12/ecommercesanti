import Navbar from'./components/Navbar.jsx'
import ItemListContainer from './components/ItemListContainer.jsx'
import './App.css'
import { BrowserRouter, Routes, Route } from "react-router";

import { dividerClasses } from '@mui/material';


function App() {
  return (
    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path='/' element={<ItemListContainer/>} />
      <Route path="/item/" element={<div></div>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
