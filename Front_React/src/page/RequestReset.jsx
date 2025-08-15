import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { requestReset, setEmail } from '../app/slices/resetPasswordSlice';
import { Navigate, useNavigate } from 'react-router-dom';

import Button from '../components/Button';
import InputField from '../components/inputField';

import atSign from '../assets/icon/Atsign@.png';
import CRM_reg from '../assets/Img/Crm_reg.svg';  

export default function RequestReset() {
  const [inputEmail, setInputEmail] = useState('');
  const [errorEmail, setErrorEmail] = useState('');
  const dispatch = useDispatch();
  const { loading, error, requestSuccess } = useSelector(state => state.resetPassword);
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!inputEmail.trim()) {
      setErrorEmail('Enter email!!');
      return;
    }

    setErrorEmail('')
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
    <>
    <div className="w-full h-screen  bg-[#e9ecef]  flex flex-row justify-center items-center">
            <img src={CRM_reg} alt="Register" className='w-[800px] h-[500px] ml-[-300px]' />
            <div className='w-[568px] bg-[#FFFFFF] flex flex-col justify-center items-center rounded-[25px]'>
                <h2 className='text-[32px] font-medium mt-[29px] mb-[9px]'>Password recovery</h2>
                <form action="">
                  <InputField
                      label='Email'
                      width='56px'
                      type='email'
                      placeholder='example@mail.ru'
                      icon={atSign}
                      value={inputEmail}
                      onChange={(e) => setInputEmail(e.target.value)}
                      required='required'
                  ></InputField>
                  <div className='flex items-center justify-center gap-4'>
                    <Button
                      content='Send code'
                      onClick={handleSubmit}
                      BgColor='#CAE7B9'
                      width='238px'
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
                {errorEmail && (
                  <div style={{
                    backgroundColor: "#ffe5e5",
                    padding: "10px",
                    borderRadius: "5px",
                    color: "#d9534f",
                    marginTop: "10px",
                    marginBottom: '20px'
                  }}>
                    {errorEmail}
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
                {requestSuccess && <p style={{color:'green'}}>{requestSuccess}</p>}
            </div>
        </div>
    </>
  );
}
