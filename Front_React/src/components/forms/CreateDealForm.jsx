import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { useState } from "react";

export default function CreateDealForm({ onSubmit, onCancel }) {
  const { t } = useTranslation();

  const { clients } = useSelector(state => state.clients);
  const { users } = useSelector(state => state.users || { users: [] });

  const [formData, setFormData] = useState({
    title: "",
    client: null,
    status: "new",
    amount: "",
    start_date: "",
    end_date: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const payload = {
      ...formData,
      client_id: formData.client,
      manager_id: formData.manager || null
    };

    onSubmit(payload);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">

      {/* Title */}
      <div>
        <label className="block text-sm font-medium mb-1">{t('Title')}</label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          className="w-full p-2 rounded-lg bg-gray-100"
          placeholder={t('Enter title')}
          required
        />
      </div>

      {/* Client */}
      <div>
        <label className="block text-sm font-medium mb-1">{t('Client')}</label>
        <select
          name="client"
          value={formData.client}
          onChange={handleChange}
          className="w-full p-2 rounded-lg bg-gray-100"
          required
        >
          <option value="">{t("Select client")}</option>
          {clients.map(client => (
            <option key={client.id} value={client.id}>
              {client.full_name}
            </option>
          ))}
        </select>
      </div>

      {/* Status */}
      <div>
        <label className="block text-sm font-medium mb-1">{t('Status')}</label>
        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          className="w-full p-2 rounded-lg bg-gray-100"
        >
          <option value="new">{t("New")}</option>
          <option value="in_progress">{t("In progress")}</option>
          <option value="completed">{t("Completed")}</option>
          <option value="cancelled">{t("Cancelled")}</option>
        </select>
      </div>

      {/* Amount */}
      <div>
        <label className="block text-sm font-medium mb-1">{t('Amount')}</label>
        <input
          type="number"
          name="amount"
          value={formData.amount}
          onChange={handleChange}
          className="w-full p-2 rounded-lg bg-gray-100"
          placeholder={t('Enter amount')}
          required
        />
      </div>

      {/* Start date */}
      <div>
        <label className="block text-sm font-medium mb-1">{t('Start date')}</label>
        <input
          type="date"
          name="start_date"
          value={formData.start_date}
          onChange={handleChange}
          className="w-full p-2 rounded-lg bg-gray-100"
        />
      </div>

      {/* End date */}
      <div>
        <label className="block text-sm font-medium mb-1">{t('End date')}</label>
        <input
          type="date"
          name="end_date"
          value={formData.end_date}
          onChange={handleChange}
          className="w-full p-2 rounded-lg bg-gray-100"
        />
      </div>

      {/* Buttons */}
      <div className="flex justify-end gap-3 pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 rounded-lg bg-gray-200"
        >
          {t('Cancel')}
        </button>

        <button
          type="submit"
          className="px-4 py-2 rounded-lg bg-blue-600 text-white"
        >
          {t('Create')}
        </button>
      </div>
    </form>
  );
}
