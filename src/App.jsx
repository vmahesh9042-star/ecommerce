import React from 'react'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Navbar from './Components/navbar/navbar'
import AboutUs from './Components/About/AboutUs'
import Feature from './Components/feature/feature'
import Service from './Components/Service/Service'

const App = () => {
  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path="/mahesh" element={<Navbar/>}/>
        <Route path="/vm" element={<AboutUs/>}/>
        <Route path="/feature" element={<Feature/>}/>
        <Route path="/service" element={<Service/>}/>
        <Route path="/help" element={<Help/>}/>
      </Routes>
      </BrowserRouter>
    </div>
  )
}
export default App