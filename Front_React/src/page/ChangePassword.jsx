import React, { useState, useEffect} from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { changePassword } from '../app/slices/resetPasswordSlice';
import { Navigate, useNavigate } from 'react-router-dom';

import CRM_reg from '../assets/Img/Crm_reg.svg';
import atSign from '../assets/icon/Atsign@.png';

import InputField from '../components/inputField';
import PasswordInput from '../components/PasswordInput';
import Button from '../components/Button';

export default function ChangePassword() {
    const [password, setPassword] = useState('');
    const [code, setCode] = useState('');
    const [errorPassword, setErrorPassword] = useState('');
    const [errorCode, setErrorCode] = useState('');
    const dispatch = useDispatch();
    const { loading, error, changeSuccess, email } = useSelector(state => state.resetPassword);
    const navigate = useNavigate();


    const handleSubmit = (e) => {
        e.preventDefault();

        if (!code.trim()) {
            setErrorCode('Enter code!!');
            return;
        }
        if (!password.trim()) {
            setErrorPassword('Enter password!!');
            return;
        }

        if (password.length < 6) {
            setErrorPassword("Password must contain 6 characters!!");
            return;
        }

        dispatch(changePassword({ email, code, new_password: password }));
    };

    // Следим за успехом и перенаправляем
    useEffect(() => {
        if (changeSuccess) {
            navigate('/login')
        }
    }), [changeSuccess, navigate]

    return (
        <>
            <div className="w-full h-screen  bg-[#e9ecef]  flex flex-row justify-center items-center">
            <img src={CRM_reg} alt="Register" className='w-[800px] h-[500px] ml-[-300px]' />
            <div className='w-[568px] bg-[#FFFFFF] flex flex-col justify-center items-center rounded-[25px]'>
                <h2 className='text-[32px] font-medium mt-[29px] mb-[9px]'>Change password</h2>
                <form action="">
                    <InputField
                      label='Code'
                      width='56px'
                      type='text'
                      placeholder='123456'
                      icon={atSign}
                      value={code}
                      onChange={(e) => setCode(e.target.value)}
                      required='required'
                    ></InputField>
                    <PasswordInput
                        label='Password'
                        width='82px'
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    ></PasswordInput>
                  <div className='flex items-center justify-center gap-4'>
                    <Button
                      content='Change'
                      onClick={handleSubmit}
                      BgColor='#CAE7B9'
                      width='150px'
                      hight='49px'
                      border_radius='10px'
                      text_size='24px'
                      text_bold='600'
                      mb='17px'
                      type='submit'
                      disabled={loading}
                    ></Button>
                    {loading && <p style={{paddingBottom: '20px'}}>Loading...</p>}
                  </div>
                </form>
                <div className='flex gap-2 flex-wrap'>
                    {errorCode && (
                    <div style={{
                        backgroundColor: "#ffe5e5",
                        padding: "10px",
                        borderRadius: "5px",
                        color: "#d9534f",
                        marginTop: "10px",
                        marginBottom: '20px'
                    }}>
                        {errorCode}
                    </div>
                    )}
                    {errorPassword && (
                    <div style={{
                        backgroundColor: "#ffe5e5",
                        padding: "10px",
                        borderRadius: "5px",
                        color: "#d9534f",
                        marginTop: "10px",
                        marginBottom: '20px'
                    }}>
                        {errorPassword}
                    </div>
                    )}
                    {error && (
                    <div style={{
                        backgroundColor: "#ffe5e5",
                        padding: "10px",
                        borderRadius: "5px",
                        color: "#d9534f",
                        marginTop: "10px",
                        marginBottom: '20px'
                    }}>
                        {error}
                    </div>
                    )}
                </div>
                {changeSuccess && <p style={{color:'green'}}>{changeSuccess}</p>}
            </div>
        </div>
        </>
    );
}
