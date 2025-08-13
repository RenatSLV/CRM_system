import React, { useState } from "react";

function RoleSelect({
    label,
    width,
    icon,
    value,
    onChange
}) {
   const [role, setRole] = useState(value || "");

   const handleChange = (event) => {
    const selectedRole = event.target.value;
    setRole(selectedRole);
    if (onChange) {
      onChange(selectedRole); // передаём в родитель
    }
  };

  return (
    <div className="relative w-[440px] mb-[17px]">
      <label
        htmlFor="role"
        style={{width: width}}
        className="block relative ml-[14px] font-medium text-center bg-[#f4f4f4]  rounded-t-[15px] text-[14px]  leading-[23px]"
      >
        {label}
      </label>

      <select
        id="role"
        value={role}
        onChange={handleChange}
        className="w-full h-[48px] rounded-lg bg-[#f4f4f4] text-[14px] focus:outline-none z-0 pl-[18px] appearance-none"
        required
      >
        <option value="">Select</option>
        <option value="admin">Admin</option>
        <option value="manager">Manager</option>
      </select>

      {/* Просто для проверки */}
      <img src={icon} className="w-[25px] h-[25px] absolute left-[405px] top-1/2  z-10" />
    </div>
  );
}

export default RoleSelect;
