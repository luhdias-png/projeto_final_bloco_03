
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Footer from './components/footer/Footer'
import Navbar from './components/navbar/Navbar'
import Home from './pages/home/Home'
import Categorias from './pages/categorias/Categorias'

function App() {
  

  return (
    <>
      <BrowserRouter>
        <Navbar />
        <div className="min-h-80">
          <Routes>
            <Route path="/" element={<Home />}/>
            <Route path="/categorias" element={<Categorias />}/>
          </Routes>
        </div>
        
        <Footer />
      </BrowserRouter>
    </>
  )
}

export default App
