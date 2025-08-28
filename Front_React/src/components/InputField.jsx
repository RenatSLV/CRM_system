function InputField({
    label,
    width,
    type = 'text',
    placeholder,
    icon,
    value,
    onChange,
    required = 'required',
    onBlur
}){
    return(
        <>
            <div className="relative w-[440px] mb-[17px]">
                {/* Лейбл */}
                <label style={{width: width}} className="block relative ml-[14px]  font-medium text-center bg-[#f4f4f4]  rounded-t-[15px] text-[14px]  leading-[23px]">
                    
                    {label}
                </label>

                {/* Инпут */}
                <input
                    type={type}
                    className="w-full h-[48px] rounded-lg bg-[#f4f4f4] text-[14px] focus:outline-none z-0 pl-[18px]"
                    placeholder={placeholder}
                    value={value}
                    onChange={onChange}
                    required={required}
                    onBlur={onBlur}
                />

                {/* Иконка */}
                <img src={icon} className="w-[25px] h-[25px] absolute left-[405px] top-1/2  z-10" />
            </div>
        </>
    )
}

export default InputField;
