import { useState } from 'react'
import './App.css'
import { BrowserRouter, Routes, Route, Navigate} from 'react-router-dom';
import Register from './page/Register'

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={ <Navigate to='/register' replace />}/>
          <Route path="/register" element={<Register />} />
          {/* <Route path="/login" element={<LoginPage />} /> */}
          
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
