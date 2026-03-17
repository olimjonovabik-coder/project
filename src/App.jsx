import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from './Pages/Layout'
import Addstudents from './Pages/Addstudents'
import Update from './Pages/Update'
import Info from './Pages/Info'
import About from './Pages/About'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Layout />}>
          <Route path='/' element={<About/>}/>
          <Route path='/more/:id' element={<Info/>} />
          <Route path='/update/:id' element ={<Update/>} />
          <Route path='/Addstudents/' element={<Addstudents/>}/>
        </Route>
      </Routes>
    </div>
  )
}

export default App