import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { verifyCode } from '../app/slices/resetPasswordSlice';
import { Navigate, useNavigate } from 'react-router-dom';

export default function VerifyCode() {
    const [code, setCode] = useState('');
    const dispatch = useDispatch();
    const { loading, error, verifySuccess, email } = useSelector(state => state.resetPassword);
    const navigate = useNavigate()

    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(verifyCode({ email, code }));
    };

    // Следим за успехом и перенаправляем
    useEffect(() => {
        if (verifySuccess) {
            navigate('/change-password')
        }
    }), [verifySuccess, navigate]

    return (
    <div>
      <h2>Подтверждение кода</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Введите код"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          required
        />
        <button type="submit" disabled={loading}>Подтвердить</button>
      </form>
      {loading && <p>Загрузка...</p>}
      {error && <p style={{color:'red'}}>{error}</p>}
      {verifySuccess && <p style={{color:'green'}}>{verifySuccess}</p>}
    </div>
  );
}
