import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { requestReset, setEmail } from '../app/slices/resetPasswordSlice';
import { Navigate, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';

import Button from '../components/Button';
import InputField from '../components/inputField';
import Error from '../components/Error';
import TopRight from '../assets/Img/TopRight.png';
import TopLeft from '../assets/Img/TopLeft.png';
import ButtonLeft from '../assets/Img/ButtonLeft.png';
import LanguageSwitcher from '../components/LanguageSwitcher.jsx';

import atSign from '../assets/icon/Atsign@.png';
import CRM_reg from '../assets/Img/Crm_reg.svg';  

export default function RequestReset() {
  const { t } = useTranslation();
  const [inputEmail, setInputEmail] = useState('');
  const [errorEmail, setErrorEmail] = useState('');
  const dispatch = useDispatch();
  const { loading, error, requestSuccess } = useSelector(state => state.resetPassword);
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!inputEmail.trim()) {
      setErrorEmail(t('Enter email!!'));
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
        <div className='absolute top-0 right-0 z-50 mt-2 mr-2'>
          <LanguageSwitcher></LanguageSwitcher>
        </div>
        <img src={TopRight} className='absolute w-[450px] top-0 right-0' alt="" />
        <img src={TopLeft} className='absolute w-[500px] top-[-30px] left-0' alt="" />
        <img src={ButtonLeft} className='absolute w-[900px] h-[125px] bottom-0 left-0' alt="" />
        <img src={CRM_reg} alt="Register" className='w-[800px] h-[500px] ml-[-300px]' />
        <div className='w-[568px] bg-[#FFFFFF] flex flex-col justify-center items-center rounded-[25px] z-10'>
          <h2 className='text-[32px] font-medium mt-[29px] mb-[9px]'>{t("Password recovery")}</h2>
          <form action="">
            <InputField
              label='Email'
              width='56px'
              type='email'
              placeholder='example@mail.ru'
              icon={atSign}
              value={inputEmail}
              onChange={(e) => setInputEmail(e.target.value)}
            ></InputField>
            <div className='flex items-center justify-center gap-4'>
              <Button
                content={t('Send code')}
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
              {loading && <p style={{paddingBottom: '20px'}}>{t("Loading...")}</p>}
            </div>
          </form>
          <div className='flex flex-wrap gap-2 items-center justify-center py-2'>
            <Error value={errorEmail}></Error>
            <Error value={error}></Error>
          </div>
          {requestSuccess && <p style={{color:'green'}}>{requestSuccess}</p>}
        </div>
      </div>
    </>
  );
}
