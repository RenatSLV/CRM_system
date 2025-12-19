import { useState } from 'react'
import './App.css'
import 'react-phone-input-2/lib/style.css';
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
import Clients from './page/Clients.jsx'
import Tasks from './page/Tasks.jsx'
import Deals from './page/Deals.jsx'
import Notes from './page/Notes.jsx'
import Chat from './page/Chat.jsx';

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
            <Route path='/clients' element={<Clients />}/>
            <Route path='/tasks' element={<Tasks />}/>
            <Route path='/deals' element={<Deals />}/>
            <Route path='/notes' element={<Notes />}/>
            <Route path='/chat' element={<Chat />}/>
            <Route path='/chat/:userId?' element={<Chat />}/>
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
