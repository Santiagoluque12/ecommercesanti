import ItemListContainer from './components/ItemListContainer.jsx'
import './App.css'
import NavBarContainer from './components/NavBarContainer.jsx'
import { BrowserRouter, Route, Routes } from 'react-router'
import ItemDetailContainer from './components/ItemDetailContainer.jsx'
import CardContainer from './components/CardContainer.jsx'
import CheckOutContainer from './components/CheckOutContainer.jsx'


function App() {
  return (
    <BrowserRouter>
      <NavBarContainer />
      <Routes>
        <Route path='/' element={<ItemListContainer />} />
        <Route path="/categorias/:categoryId" element= {<ItemListContainer/>}/>
        <Route path ="/producto/:id" element={<ItemDetailContainer/>} />
        <Route path='/productos/carrito' element={<CardContainer/>} />
        <Route path="/carrito/usuario" element={<CheckOutContainer/>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App