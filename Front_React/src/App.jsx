import { useState } from 'react'
import './App.css'
import { BrowserRouter, Routes, Route, Navigate} from 'react-router-dom';
import './i18n/i18n.js';
import Register from './page/Register'
import Login from './page/Login';
import Main from './page/Main';
import PrivateRoute from './components/PrivateRoute';
import RequestReset from './page/RequestReset';
import VerifyCode from './page/VerifyCode';
import ChangePassword from './page/ChangePassword';
import Profile from './page/Profile';

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/request-reset" element={<RequestReset />} />
          <Route path="/verify-code" element={<VerifyCode />} />
          <Route path="/change-password" element={<ChangePassword />} />

          {/* Все приватные маршруты — внутри PrivateRoute */}
          <Route element={ <PrivateRoute />}>
            <Route path='/' element={<Main />}/>
            <Route path='/profile' element={<Profile />}/>
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
