import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Register from './pages/Register'
import Login from './pages/Login'
import EmployeeListPage from './pages/EmployeeListPage'
import AddEmployee from './pages/AddEmployee'
import EditEmployee from './pages/EditEmployee'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Register/>} />
      <Route path="/login" element={<Login/>} />
      <Route path="/employees" element={<EmployeeListPage/>} />
      <Route path='/employee/add' element={<AddEmployee />} />
      <Route path='/employee/edit/:id' element={<EditEmployee />} />
    </Routes>
    </BrowserRouter>
      
    </>
  )
}

export default App
