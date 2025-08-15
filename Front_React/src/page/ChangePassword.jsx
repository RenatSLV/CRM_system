import React, { useState, useEffect} from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { changePassword } from '../app/slices/resetPasswordSlice';
import { Navigate, useNavigate } from 'react-router-dom';

export default function ChangePassword() {
    const [password, setPassword] = useState('');
    const [code, setCode] = useState('');
    const dispatch = useDispatch();
    const { loading, error, changeSuccess, email } = useSelector(state => state.resetPassword);
    const navigate = useNavigate();


    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(changePassword({ email, code, new_password: password }));
    };

    // Следим за успехом и перенаправляем
    useEffect(() => {
        if (changeSuccess) {
            navigate('/login')
        }
    }), [changeSuccess, navigate]

    return (
        <div>
            <h2>Смена пароля</h2>
            <form onSubmit={handleSubmit}>
                <input
                type="text"
                placeholder="Код подтверждения"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                required
                />
                <input
                type="password"
                placeholder="Новый пароль"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                />
                <button type="submit" disabled={loading}>Сменить пароль</button>
            </form>
            {loading && <p>Загрузка...</p>}
            {error && <p style={{color:'red'}}>{error}</p>}
            {changeSuccess && <p style={{color:'green'}}>{changeSuccess}</p>}
        </div>
    );
}
