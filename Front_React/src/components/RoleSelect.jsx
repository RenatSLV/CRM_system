import React, { useState } from "react";
import { useTranslation } from "react-i18next";

function RoleSelect({
    label,
    width,
    icon,
    value,
    onChange
}) {
  const { t } = useTranslation();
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
      >
        <option value="">{t('Select')}</option>
        <option value="admin">{t("Admin")}</option>
        <option value="manager">{t("Manager")}</option>
      </select>

      {/* Просто для проверки */}
      <img src={icon} className="w-[25px] h-[25px] absolute left-[405px] top-1/2  z-10" />
    </div>
  );
}

export default RoleSelect;
