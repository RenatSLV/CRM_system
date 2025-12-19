import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";

export default function UpdateDealForm({ deal, onSubmit, onCancel }) {
  const { t } = useTranslation();
  const { clients } = useSelector(state => state.clients);
  const { users } = useSelector(state => state.users || { users: [] });

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = {
      title: e.target.title.value,
      client_id: e.target.client.value,
      status: e.target.status.value,
      amount: parseFloat(e.target.amount.value),
      start_date: e.target.start_date.value,
      end_date: e.target.end_date.value || null,
    };

    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">

      {/* Title */}
      <div>
        <label className="block text-sm font-medium mb-1">{t("Title")}</label>
        <input
          type="text"
          name="title"
          defaultValue={deal?.title}
          className="w-full p-2 rounded-lg bg-gray-100"
          required
        />
      </div>

      {/* Client */}
      <div>
        <label className="block text-sm font-medium mb-1">{t("Client")}</label>
        <select
          name="client"
          defaultValue={deal?.client?.id}
          className="w-full p-2 rounded-lg bg-gray-100"
          required
        >
          {clients?.map(client => (
            <option key={client.id} value={client.id}>
              {client.full_name}
            </option>
          ))}
        </select>
      </div>

      {/* Status */}
      <div>
        <label className="block text-sm font-medium mb-1">{t("Status")}</label>
        <select
          name="status"
          defaultValue={deal?.status}
          className="w-full p-2 rounded-lg bg-gray-100"
          required
        >
          <option value="new">{t("New")}</option>
          <option value="in_progress">{t("In progress")}</option>
          <option value="completed">{t("Completed")}</option>
          <option value="cancelled">{t("Cancelled")}</option>
        </select>
      </div>

      {/* Amount */}
      <div>
        <label className="block text-sm font-medium mb-1">{t("Amount")}</label>
        <input
          type="number"
          name="amount"
          defaultValue={deal?.amount}
          className="w-full p-2 rounded-lg bg-gray-100"
          required
        />
      </div>

      {/* Start date */}
      <div>
        <label className="block text-sm font-medium mb-1">{t("Start date")}</label>
        <input
          type="date"
          name="start_date"
          defaultValue={deal?.start_date}
          className="w-full p-2 rounded-lg bg-gray-100"
          required
        />
      </div>

      {/* End date */}
      <div>
        <label className="block text-sm font-medium mb-1">{t("End date")}</label>
        <input
          type="date"
          name="end_date"
          defaultValue={deal?.end_date || ""}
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
