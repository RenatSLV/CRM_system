import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { useState } from "react";

export default function CreateTaskForm({ onSubmit, onCancel }) {
  const { t } = useTranslation();

  const { clients } = useSelector(state => state.clients);
  const { users } = useSelector(state => state.users || { users: [] });

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "pending",
    priority: "medium",
    due_date: "",
    client: null,
    assigned_to: ""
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
    client_id: formData.client, // передаём именно client_id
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

      {/* Description */}
      <div>
        <label className="block text-sm font-medium mb-1">{t('Description')}</label>
        <input
          type="text"
          name="description"
          value={formData.description}
          onChange={handleChange}
          className="w-full p-2 rounded-lg bg-gray-100"
          placeholder={t('Enter description')}
          required
        />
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
          <option value="pending">{t("pending")}</option>
          <option value="completed">{t("completed")}</option>
          <option value="overdue">{t("overdue")}</option>
        </select>
      </div>

      {/* Priority */}
      <div>
        <label className="block text-sm font-medium mb-1">{t('Priority')}</label>
        <select
          name="priority"
          value={formData.priority}
          onChange={handleChange}
          className="w-full p-2 rounded-lg bg-gray-100"
        >
          <option value="low">{t("low")}</option>
          <option value="medium">{t("medium")}</option>
          <option value="high">{t("high")}</option>
        </select>
      </div>

      {/* Due date */}
      <div>
        <label className="block text-sm font-medium mb-1">{t('Due date')}</label>
        <input
          type="date"
          name="due_date"
          value={formData.due_date}
          onChange={handleChange}
          className="w-full p-2 rounded-lg bg-gray-100"
        />
      </div>

      {/* Assigned to (optional) */}
      {users?.length > 0 && (
        <div>
          <label className="block text-sm font-medium mb-1">{t('Assigned to')}</label>
          <select
            name="assigned_to"
            value={formData.assigned_to}
            onChange={handleChange}
            className="w-full p-2 rounded-lg bg-gray-100"
          >
            <option value="">{t("Not selected")}</option>
            {users.map(user => (
              <option key={user.id} value={user.id}>
                {user.username}
              </option>
            ))}
          </select>
        </div>
      )}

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
