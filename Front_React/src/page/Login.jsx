import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import { loginUser } from '../app/slices/loginSlice';

import CRM_reg from '../assets/Img/Crm_reg.svg';
import atSign from '../assets/icon/Atsign@.png';
import TopRight from '../assets/Img/TopRight.png';
import TopLeft from '../assets/Img/TopLeft.png';
import ButtonLeft from '../assets/Img/ButtonLeft.png';

import InputField from '../components/InputField.jsx';
import PasswordInput from '../components/PasswordInput';
import Button from '../components/Button';
import Error from '../components/Error';

import { useTranslation } from 'react-i18next';
import LanguageSwitcher from '../components/LanguageSwitcher.jsx';

function Login(){
    const { t } = useTranslation();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { loading, error, success } = useSelector(state => state.auth);

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const [ emailError, setEmailError ] = useState('');
    const [ passwordError, setPasswordError ] = useState('');



    const handleLogin = (e) => {
        e.preventDefault();

        if (!email.trim()) {
            setEmailError(t('Enter Email!!'));
            return;
        }

        if (!password.trim()){
            setPasswordError(t('Enter password!!'));
            return;
        }

        if (password.length < 6){
            setPasswordError(t('Password must contain 6 characters!!'));
            return;
        }

        dispatch(loginUser({email, password}));
    };

    useEffect(() => {
        if (success) {
            navigate('/');
        }
    }, [success, navigate]);

    return(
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
                    <h2 className='text-[32px] font-medium mt-[29px] mb-[9px]'>{t('Login')}</h2>
                    <form className='flex flex-col items-center' action="" method='post' onSubmit={handleLogin}>
                        <InputField
                            label={t('Email')}
                            width='56px'
                            type='email'
                            placeholder='example@mail.ru'
                            icon={atSign}
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        ></InputField>
                        <PasswordInput
                            label={t('Password')}
                            width='82px'
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        ></PasswordInput>
                        <p>{t('I don\'t have an account')} <Link className='text-[#5727b855] hover:text-[#00000055]' to={'/register'}>{t('Register')}</Link></p>
                        <p>{t('I forgot my password')} <Link className='text-[#5727b855] hover:text-[#00000055]' to={'/request-reset'}>{t('Change')}</Link></p>
                        <Button
                            content={loading ? t('Login...') : t('Login')}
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
                    </form>
                    <div className='flex flex-wrap gap-2 items-center justify-center py-2'>
                        <Error value={t(emailError)}></Error>
                        <Error value={t(passwordError)}></Error>
                        <Error value={t(error)}></Error>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Login;