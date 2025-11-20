import React from 'react'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Navbar from './Components/navbar/navbar'
import AboutUs from './Components/About/AboutUs'

const App = () => {
  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path="/mahesh" element={<Navbar/>}/>
        <Route path="/vm" element={<AboutUs/>}/>
      </Routes>
      </BrowserRouter>
    </div>
  )
}
export default App