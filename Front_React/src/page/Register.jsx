import { useState } from 'react';
import { Link } from 'react-router-dom';

import CRM_reg from '../assets/Img/Crm_reg.svg';
import atSign from '../assets/icon/Atsign@.png';
import Role from '../assets/icon/Comedy.png'; 
import Profile from '../assets/icon/Profile.png'; 

import InputField from '../components/inputField';
import PasswordInput from '../components/PasswordInput';
import RoleSelect from '../components/RoleSelect';
import Button from '../components/Button';

function Register() {
    const [email, setEmail] = useState('');
    const [name, setName] = useState('');
    const [role, setRole] = useState('');
    const [password, setPassword] = useState('');
    const [AuthPassword, setAuthPassword] = useState('');

    const handleSubmit = () => {
        console.log('dsadasda', {email})
    }
    return(
        <>
            <div className="w-full h-screen  bg-[#e9ecef]  flex flex-row justify-center items-center">
                <img src={CRM_reg} alt="Register" className='w-[800px] h-[500px] ml-[-300px]' />
                <div className='w-[568px] bg-[#FFFFFF] flex flex-col justify-center items-center rounded-[25px]'>
                    <h2 className='text-[32px] font-medium mt-[29px] mb-[9px]'>Registration</h2>
                    <InputField
                        label='Email'
                        width='56px'
                        type='email'
                        placeholder='example@mail.ru'
                        icon={atSign}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    ></InputField>
                    <InputField
                        label='Name'
                        width='56px'
                        type='text'
                        placeholder='Stiven'
                        icon={Profile}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    ></InputField>
                    <RoleSelect
                        label='Role'
                        width='56px'
                        icon={Role}
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                    ></RoleSelect>
                    <PasswordInput
                        label='Password'
                        width='82px'
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    ></PasswordInput>
                    <PasswordInput
                        label='Repeat assword'
                        width='125px'
                        value={AuthPassword}
                        onChange={(e) => setAuthPassword(e.target.value)}
                    ></PasswordInput>
                    <p>I have an account <Link className='text-[#5727b855] hover:text-[#00000055]' to={'/login'}>Login</Link></p>
                    <Button
                        content='Register'
                        onClick={handleSubmit}
                        BgColor='#CAE7B9'
                        width='238px'
                        hight='49px'
                        border_radius='10px'
                        text_size='24px'
                        text_bold='600'
                        mb='17px'
                    ></Button>
                </div>
            </div>
        </>
    )
}

export default Register;