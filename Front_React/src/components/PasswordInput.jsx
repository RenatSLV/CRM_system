import { useState } from "react";
import { useTranslation } from "react-i18next";

import Password from '../assets/icon/Password.png'; 
import Open_Lock from '../assets/icon/Open_Lock.png'; 

function PasswordInput({
    label,
    width,
    value,
    onChange
}){
    const { t } = useTranslation();
    const [showPassword, setShowPassword] = useState(false);
    return(
        <>
            <div className="relative w-[440px] mb-[17px]">
                {/* Лейбл */}
                <label style={{width: width}} className="block relative ml-[14px]  font-medium text-center bg-[#f4f4f4]  rounded-t-[15px] text-[14px]  leading-[23px]">
                    
                    {label}
                </label>

                {/* Инпут */}
                <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder={t('Enter password')}
                    className="w-full h-[48px] rounded-lg bg-[#f4f4f4] text-[14px] focus:outline-none z-0 pl-[18px]"
                    value={value}
                    onChange={onChange}
                />

                {/* Иконка */}
                <img 
                    src={showPassword ? Open_Lock : Password} 
                    className="w-[25px] h-[25px] absolute left-[405px] top-1/2  z-10"
                    onClick={() => setShowPassword((prev) => !prev)} />
            </div>
        </>
    )
}

export default PasswordInput;
