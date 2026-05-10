
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './Pages/Home/Home'
import About from './Pages/About/About'
import Academics from './Pages/Academics/Academics'
import Admissions from './Pages/Admissions/admissions'
import Student from './Pages/Student/Student'
import Contact from './Pages/Contact/Contact'

function App() {

  return (
    <div>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/academics' element={<Academics/>}/>
        <Route path='/admissions' element={<Admissions/>}/>
        <Route path='/student' element={<Student/>}/>
        <Route path='/contact' element={<Contact/>}/>
      </Routes>
    </div>
  )
}

export default App
