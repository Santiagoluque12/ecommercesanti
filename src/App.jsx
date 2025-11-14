import NavBar from'./components/Navbar.jsx' 
import ItemListContainer from './components/ItemListContainer.jsx'
import './App.css'
import { BrowserRouter,Route,Routes } from 'react-router-dom' 


function App() {
  return (
    <BrowserRouter>
    <NavBar/>
    <Routes>
      <Route path='/' element={<ItemListContainer/>} />
      <Route path="/category/:categoryName" element={<ItemListContainer/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App