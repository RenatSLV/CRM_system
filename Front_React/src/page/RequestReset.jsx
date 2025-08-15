import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { requestReset, setEmail } from '../app/slices/resetPasswordSlice';
import { Navigate, useNavigate } from 'react-router-dom';

export default function RequestReset() {
  const [inputEmail, setInputEmail] = useState('');
  const dispatch = useDispatch();
  const { loading, error, requestSuccess } = useSelector(state => state.resetPassword);
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(setEmail(inputEmail));
    dispatch(requestReset(inputEmail));
  };
  
    // Следим за успехом и перенаправляем
    useEffect(() => {
        if (requestSuccess) {
            navigate('/verify-code')
        }
    }), [requestSuccess, navigate]

  return (
    <div>
      <h2>Восстановление пароля</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Введите email"
          value={inputEmail}
          onChange={(e) => setInputEmail(e.target.value)}
          required
        />
        <button type="submit" disabled={loading}>Отправить код</button>
      </form>
      {loading && <p>Загрузка...</p>}
      {error && <p style={{color:'red'}}>{error}</p>}
      {requestSuccess && <p style={{color:'green'}}>{requestSuccess}</p>}
    </div>
  );
}
