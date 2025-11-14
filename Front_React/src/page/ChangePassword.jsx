import React, { useState, useEffect} from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { changePassword } from '../app/slices/resetPasswordSlice';
import { Navigate, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import CRM_reg from '../assets/Img/Crm_reg.svg';
import atSign from '../assets/icon/Atsign@.png';
import TopRight from '../assets/Img/TopRight.png';
import TopLeft from '../assets/Img/TopLeft.png';
import ButtonLeft from '../assets/Img/ButtonLeft.png';
import LanguageSwitcher from '../components/LanguageSwitcher.jsx';

import InputField from '../components/inputField';
import PasswordInput from '../components/PasswordInput';
import Button from '../components/Button';
import Error from '../components/Error';

export default function ChangePassword() {
    const { t } = useTranslation();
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
            setErrorCode(t('Enter code!!'));
            return;
        }
        if (!password.trim()) {
            setErrorPassword(t('Enter password!!'));
            return;
        }

        if (password.length < 6) {
            setErrorPassword(t("Password must contain 6 characters!!"));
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
                <div className='absolute top-0 right-0 z-50 mt-2 mr-2'>
                    <LanguageSwitcher></LanguageSwitcher>
                </div>
                <img src={TopRight} className='absolute w-[450px] top-0 right-0' alt="" />
                <img src={TopLeft} className='absolute w-[500px] top-[-30px] left-0' alt="" />
                <img src={ButtonLeft} className='absolute w-[900px] h-[125px] bottom-0 left-0' alt="" />
                <img src={CRM_reg} alt="Register" className='w-[800px] h-[500px] ml-[-300px] z-10   ' />

                <div className='w-[568px] bg-[#FFFFFF] flex flex-col justify-center items-center rounded-[25px] z-10'>
                    <h2 className='text-[32px] font-medium mt-[29px] mb-[9px]'>{t("Change password")}</h2>
                    <form action="">
                        <InputField
                        label={t('Code')}
                        width='56px'
                        type='text'
                        placeholder='123456'
                        icon={atSign}
                        value={code}
                        onChange={(e) => setCode(e.target.value)}
                        ></InputField>
                        <PasswordInput
                            label={t('Password')}
                            width='82px'
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        ></PasswordInput>
                    <div className='flex items-center justify-center gap-4'>
                        <Button
                        content={t('Change')}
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
                        {loading && <p style={{paddingBottom: '20px'}}>{t("Loading...")}</p>}
                    </div>
                    </form>
                    <div className='flex flex-wrap gap-2 items-center justify-center py-2'>
                        <Error value={errorCode}></Error>
                        <Error value={errorPassword}></Error>
                        <Error value={error}></Error>
                    </div>
                    {changeSuccess && <p style={{color:'green'}}>{changeSuccess}</p>}
                </div>
            </div>
        </>
    );
}
