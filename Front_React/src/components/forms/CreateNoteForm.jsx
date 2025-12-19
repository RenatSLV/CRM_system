import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { useState } from "react";

export default function CreateNoteForm({ onSubmit, onCancel }) {
  const { t } = useTranslation();

  const { clients } = useSelector(state => state.clients);
  const { users } = useSelector(state => state.users || { users: [] }); // если нужен автор

  const [formData, setFormData] = useState({
    content: "",
    client: "",
    note_type: "call",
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
    };

    onSubmit(payload);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Content */}
      <div>
        <label className="block text-sm font-medium mb-1">{t('Content')}</label>
        <textarea
          name="content"
          value={formData.content}
          onChange={handleChange}
          rows={5}
          className="w-full p-2 rounded-lg bg-gray-100"
          placeholder={t('Enter content')}
          required
        ></textarea>
      </div>

      {/* Note Type */}
      <div>
        <label className="block text-sm font-medium mb-1">{t('Note type')}</label>
        <select
          name="note_type"
          value={formData.note_type}
          onChange={handleChange}
          className="w-full p-2 rounded-lg bg-gray-100"
          required
        >
          <option value="call">{t('Call')}</option>
          <option value="meeting">{t('Meeting')}</option>
          <option value="email">{t('Email')}</option>
          <option value="other">{t('Other')}</option>
        </select>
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
