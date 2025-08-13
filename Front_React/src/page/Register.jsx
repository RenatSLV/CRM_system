import { useState } from 'react';

import CRM_reg from '../assets/Img/Crm_reg.svg';
import atSign from '../assets/icon/Atsign@.png';
import Role from '../assets/icon/Comedy.png'; 
import Password from '../assets/icon/Password.png'; 
import Profile from '../assets/icon/Profile.png'; 

import InputField from '../components/imputField';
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
                        type='text'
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
                    <InputField
                        label='Password'
                        width='82px'
                        type='password'
                        placeholder='***********'
                        icon={Password}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    ></InputField>
                    <InputField
                        label='Repeat assword'
                        width='125px'
                        type='password'
                        placeholder='***********'
                        icon={Password}
                        value={AuthPassword}
                        onChange={(e) => setAuthPassword(e.target.value)}
                    ></InputField>
                    <Button
                        content='Register'
                        onClick={handleSubmit}
                        className=''
                    ></Button>
                </div>
            </div>
        </>
    )
}

export default Register;