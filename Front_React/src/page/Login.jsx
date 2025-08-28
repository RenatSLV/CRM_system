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

import InputField from '../components/inputField';
import PasswordInput from '../components/PasswordInput';
import Button from '../components/Button';
import Error from '../components/Error';

function Login(){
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
            setEmailError('Enter Email!!');
            return;
        }

        if (!password.trim()){
            setPasswordError('Enter password!!');
            return;
        }

        if (password.length < 6){
            setPasswordError('Password must contain 6 characters!!');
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
                <img src={TopRight} className='absolute w-[450px] top-0 right-0' alt="" />
                <img src={TopLeft} className='absolute w-[500px] top-[-30px] left-0' alt="" />
                <img src={ButtonLeft} className='absolute w-[900px] h-[125px] bottom-0 left-0' alt="" />
                <img src={CRM_reg} alt="Register" className='w-[800px] h-[500px] ml-[-300px] z-10   ' />
                <div className='w-[568px] bg-[#FFFFFF] flex flex-col justify-center items-center rounded-[25px] z-10'>
                    <h2 className='text-[32px] font-medium mt-[29px] mb-[9px]'>Login</h2>
                    <form className='flex flex-col items-center' action="" method='post' onSubmit={handleLogin}>
                        <InputField
                            label='Email'
                            width='56px'
                            type='email'
                            placeholder='example@mail.ru'
                            icon={atSign}
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        ></InputField>
                        <PasswordInput
                            label='Password'
                            width='82px'
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        ></PasswordInput>
                        <p>I don't have an account <Link className='text-[#5727b855] hover:text-[#00000055]' to={'/register'}>Register</Link></p>
                        <p>I forgot my password <Link className='text-[#5727b855] hover:text-[#00000055]' to={'/request-reset'}>Change</Link></p>
                        <Button
                            content={loading ? 'Login...' : 'Login'}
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
                        <Error value={emailError}></Error>
                        <Error value={passwordError}></Error>
                        <Error value={error}></Error>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Login;