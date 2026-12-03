import './App.css'
import SideNav from './components/SideNav'
import { Routes, Route, BrowserRouter } from 'react-router-dom'
import Home from './Pages/Home'
import { About } from './Pages/About'
import Settings from './Pages/Settings'

function App() {

  return (
    <>
      <BrowserRouter>
      <Routes>
          <Route path='/' element={<Home />}></Route>
          <Route path='/about' element={<About/>} />
          <Route path='/settings' element={<Settings/>}/>
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
