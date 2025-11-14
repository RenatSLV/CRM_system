import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { registerUser } from '../app/slices/registerSlice';
import { useTranslation } from 'react-i18next';

import CRM_reg from '../assets/Img/Crm_reg.svg';
import atSign from '../assets/icon/Atsign@.png';
import Role from '../assets/icon/Comedy.png'; 
import Profile from '../assets/icon/Profile.png'; 
import TopRight from '../assets/Img/TopRight.png';
import TopLeft from '../assets/Img/TopLeft.png';
import ButtonLeft from '../assets/Img/ButtonLeft.png';

import InputField from '../components/inputField';
import PasswordInput from '../components/PasswordInput';
import RoleSelect from '../components/RoleSelect';
import Button from '../components/Button';
import Error from '../components/Error';
import validateEmail from '../components/validateEmail';
import LanguageSwitcher from '../components/LanguageSwitcher';

function Register() {
    const { t } = useTranslation();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { loading, error, success } = useSelector((state) => state.auth);

    const [email, setEmail] = useState('');
    const [full_name, setFullName] = useState('');
    const [role, setRole] = useState('');
    const [password, setPassword] = useState('');
    const [AuthPassword, setAuthPassword] = useState('');

    const [emailError, setEmailError] = useState('');
    const [fulNameError, setFullNameError] = useState('');
    const [roleError, setRoleError] = useState('');
    const [passwordError, setPasswordError] = useState('');
    const [authPasswordError, setAuthPasswordError] = useState('');


    const handleSubmit = async (e) => {
        e.preventDefault();

        const newErrors = {};
        if (!email.trim()) newErrors.email = t('Enter Email!!');
        if (!full_name.trim()) newErrors.full_name = t("Enter Full name!!");
        if (!role.trim()) newErrors.role = t("Choose role!!");
        if (!password.trim()) newErrors.password = t("Enter password!!");
        if (password.length < 6) newErrors.password = t("Password must contain 6 characters!!");
        if (!AuthPassword.trim()) newErrors.AuthPassword = t("Enter repeat password!!");
        if (password && AuthPassword && password !== AuthPassword) {
            newErrors.AuthPassword = t("Passwords don't match!!");
        }

        setEmailError(newErrors.email || "");
        setFullNameError(newErrors.full_name || "");
        setRoleError(newErrors.role || "");
        setPasswordError(newErrors.password || "");
        setAuthPasswordError(newErrors.AuthPassword || "");

        if (Object.keys(newErrors).length > 0) return;

        try {
            await dispatch(registerUser({ email, full_name, role, password })).unwrap();
            // если дошли сюда — регистрация успешна
            setEmailError("");
            setFullNameError("");
            setRoleError("");
            setPasswordError("");
            setAuthPasswordError("");
            navigate("/login");
        } catch (err) {
            // сюда попадаем с payload из rejectWithValue
            // вытягиваем ошибки по полям (из DRF это обычно { field: ["msg"] })
            if (err?.email) setEmailError(Array.isArray(err.email) ? err.email[0] : err.email);
            if (err?.full_name) setFullNameError(Array.isArray(err.full_name) ? err.full_name[0] : err.full_name);
            if (err?.role) setRoleError(Array.isArray(err.role) ? err.role[0] : err.role);
            if (err?.password) setPasswordError(Array.isArray(err.password) ? err.password[0] : err.password);
        }
    };

    useEffect(() => {
        console.log("success state:", success);
        if (success) {
            console.log("Успешная регистрация, редирект...");
            navigate("/login");
        }
    }, [success, navigate]);

    useEffect(() => {
        if (error) {
            // ошибки с бэка отображаем
            if (error.email) {
                setEmailError(error.email);
            }
        }
    }, [error]);

    return (
        <div className="w-full h-screen bg-[#e9ecef] flex flex-row justify-center items-center">
            <div className='absolute top-0 right-0 z-50 mt-2 mr-2'>
                    <LanguageSwitcher></LanguageSwitcher>
            </div>
            <img src={TopRight} className='absolute w-[450px] top-0 right-0' alt="" />
            <img src={TopLeft} className='absolute w-[500px] top-[-30px] left-0' alt="" />
            <img src={ButtonLeft} className='absolute w-[900px] h-[125px] bottom-0 left-0' alt="" />
            <img src={CRM_reg} alt="Register" className='w-[800px] h-[500px] ml-[-300px]' />
            <div className='w-[568px] bg-[#FFFFFF] flex flex-col justify-center items-center rounded-[25px] z-10'>
                <h2 className='text-[32px] font-medium mt-[29px] mb-[9px]'>{t("Registration")}</h2>
                <form action="" method="post" onSubmit={handleSubmit} className='flex flex-col items-center'>
                    <InputField
                        label={t('Email')}
                        width='56px'
                        type='text'
                        placeholder='example@mail.ru'
                        icon={atSign}
                        value={email}
                        required
                        onChange={(e) => {
                            setEmail(e.target.value);
                            setEmailError('');
                        }}
                        onBlur={() => {
                            if (!validateEmail(email)){
                                setEmailError(t('Enter corect Email'));
                            } else {
                                setEmailError(null);
                            }
                        }}
                    />
                    <InputField
                        label={t('Full name')}
                        width='120px'
                        type='text'
                        placeholder={t('Stiven')}
                        icon={Profile}
                        value={full_name}
                        onChange={(e) => {
                            setFullName(e.target.value);
                            setFullNameError('');
                        }}
                    />
                    <RoleSelect
                        label={t('Role')}
                        width='56px'
                        icon={Role}
                        value={role}
                        onChange={(value) => {
                            setRole(value);
                            setRoleError('');
                        }}
                    />
                    <PasswordInput
                        label={t('Password')}
                        width='82px'
                        value={password}
                        onChange={(e) => {
                            setPassword(e.target.value);
                            setPasswordError('');
                        }}
                    />
                    <PasswordInput
                        label={t('Repeat password')}
                        width='145px'
                        value={AuthPassword}
                        onChange={(e) => {
                            setAuthPassword(e.target.value);
                            setAuthPasswordError('');
                        }}
                    />
                    <p>
                        {t('I have an account')}{' '}
                        <Link className='text-[#5727b855] hover:text-[#00000055]' to={'/login'}>
                            {t('Login')}
                        </Link>
                    </p>
                    <Button
                        content={loading ? t('Loading...') : t('Register')}
                        type='submit'
                        BgColor='#CAE7B9'
                        width='300px'
                        hight='49px'
                        border_radius='10px'
                        text_size='24px'
                        text_bold='600'
                        mb='17px'
                    />
                </form>
                <div className='flex flex-wrap gap-2 items-center justify-center py-2'>
                    <Error value={emailError}></Error>
                    <Error value={fulNameError}></Error>
                    <Error value={roleError}></Error>
                    <Error value={passwordError}></Error>
                    <Error value={authPasswordError}></Error>
                </div>
                {success && (
                    <p className="text-green-600 mt-2">Регистрация успешна! Перенаправляем...</p>
                )}
            </div>
        </div>
    );
}

export default Register;
