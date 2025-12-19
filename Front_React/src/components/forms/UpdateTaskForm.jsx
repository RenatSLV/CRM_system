import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";

export default function UpdateTaskForm({ task, onSubmit, onCancel }) {
  const { t } = useTranslation();
  const { clients } = useSelector(state => state.clients);
  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = {
      title: e.target.title.value,
      description: e.target.description.value,
      status: e.target.status.value,
      priority: e.target.priority.value,
      due_date: e.target.due_date.value,
      client: e.target.client.value,
    };

    onSubmit(formData); // <-- теперь передаём готовые данные
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">

      <div>
        <label className="block text-sm font-medium mb-1">{t("Title")}</label>
        <input
          type="text"
          name="title"
          defaultValue={task?.title}
          className="w-full p-2 rounded-lg bg-gray-100 focus:outline-none focus:ring-0 focus:shadow-[0px_0px_9px_2px_rgba(34,60,80,0.13)]"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">{t("Description")}</label>
        <textarea
          name="description"
          defaultValue={task?.description}
          className="w-full p-2 rounded-lg bg-gray-100 focus:outline-none focus:ring-0 focus:shadow-[0px_0px_9px_2px_rgba(34,60,80,0.13)]"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">{t("Status")}</label>
        <select
          name="status"
          defaultValue={task?.status}
          className="w-full p-2 rounded-lg bg-gray-100"
          required
        >
          <option value="pending">{t("pending")}</option>
          <option value="completed">{t("completed")}</option>
          <option value="overdue">{t("overdue")}</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">{t("Priority")}</label>
        <select
          name="priority"
          defaultValue={task?.priority}
          className="w-full p-2 rounded-lg bg-gray-100"
          required
        >
          <option value="low">{t("low")}</option>
          <option value="medium">{t("medium")}</option>
          <option value="high">{t("high call")}</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">{t("Due date")}</label>
        <input
          type="date"
          name="due_date"
          defaultValue={task?.due_date}
          className="w-full p-2 rounded-lg bg-gray-100"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">{t("Client")}</label>
        <select
          name="client"
          defaultValue={task?.client}
          className="w-full p-2 rounded-lg bg-gray-100"
          required
        >
          {clients?.map((client) => (
            <option key={client.id} value={client.id}>
              {client.full_name}
            </option>
          ))}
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
          {t("Update")}
        </button>
      </div>
    </form>
  );
}
