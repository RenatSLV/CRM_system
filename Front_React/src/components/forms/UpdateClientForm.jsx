import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";

export default function UpdateClientFrom({ onSubmit, onCancel, client }) {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    full_name: "",
    company: "",
    email: "",
    phone: "",
    status: "potential",
    source: "website",
  })

  useEffect(() => {
    if (client) {
      setFormData({
        full_name: client.full_name || "",
        company: client.company || "",
        email: client.email || "",
        phone: client.phone || "",
        status: client.status || "potential",
        source: client.source || "website",
      });
    }
  }, [client]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData); // Передаем данные наружу
  };
  return (
    <form onSubmit={handleSubmit} className="space-y-4">

      <div>
        <label className="block text-sm font-medium mb-1">{t("Name")}</label>
        <input
          type="text"
          name="full_name"
          value={formData.full_name}
          onChange={handleChange}
          required
          className="w-full p-2 rounded-lg bg-gray-100 focus:outline-none focus:ring-0"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">{t("Company")}</label>
        <input
          type="text"
          name="company"
          value={formData.company}
          onChange={handleChange}
          required
          className="w-full p-2 rounded-lg bg-gray-100 focus:outline-none focus:ring-0"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">{t("Email")}</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          className="w-full p-2 rounded-lg bg-gray-100 focus:outline-none focus:ring-0"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">{t("Phone number")}</label>
        <input
          type="text"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          required
          className="w-full p-2 rounded-lg bg-gray-100 focus:outline-none focus:ring-0"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">{t("State")}</label>
        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          className="w-full p-2 rounded-lg bg-gray-100"
        >
          <option value="potential">{t("potential")}</option>
          <option value="active">{t("active")}</option>
          <option value="left">{t("left")}</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">{t("Source")}</label>
        <select
          name="source"
          value={formData.source}
          onChange={handleChange}
          className="w-full p-2 rounded-lg bg-gray-100"
        >
          <option value="website">{t("Website")}</option>
          <option value="referral">{t("Referral")}</option>
          <option value="cold_call">{t("Cold call")}</option>
          <option value="ad">{t("Ad")}</option>
          <option value="other">{t("Other")}</option>
        </select>
      </div>

      <div className="flex justify-end gap-3 pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 rounded-lg bg-gray-200"
        >
          {t("Cancel")}
        </button>

        <button
          type="submit"
          className="px-4 py-2 rounded-lg bg-blue-600 text-white"
        >
          {t("Save changes")}
        </button>
      </div>

    </form>
  );
}
