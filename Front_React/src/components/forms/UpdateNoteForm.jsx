import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";

const NOTE_TYPE_CHOICES = [
  { value: "call", label: "Call" },
  { value: "meeting", label: "Meeting" },
  { value: "email", label: "Email" },
  { value: "other", label: "Other" },
];

export default function UpdateNoteForm({ note, onSubmit, onCancel }) {
  const { t } = useTranslation();
  const { clients } = useSelector(state => state.clients);

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = {
      content: e.target.content.value,
      client_id: e.target.client.value,
      note_type: e.target.note_type.value,
    };

    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Content */}
      <div>
        <label className="block text-sm font-medium mb-1">{t("Content")}</label>
        <textarea
          name="content"
          defaultValue={note?.content}
          rows={5}
          className="w-full p-2 rounded-lg bg-gray-100"
          required
        />
      </div>

      {/* Client */}
      <div>
        <label className="block text-sm font-medium mb-1">{t("Client")}</label>
        <select
          name="client"
          defaultValue={note?.client?.id}
          className="w-full p-2 rounded-lg bg-gray-100"
          required
        >
          <option value="">{t("Select client")}</option>
          {clients?.map(client => (
            <option key={client.id} value={client.id}>
              {client.full_name}
            </option>
          ))}
        </select>
      </div>

      {/* Note Type */}
      <div>
        <label className="block text-sm font-medium mb-1">{t("Type")}</label>
        <select
          name="note_type"
          defaultValue={note?.note_type}
          className="w-full p-2 rounded-lg bg-gray-100"
          required
        >
          {NOTE_TYPE_CHOICES.map(option => (
            <option key={option.value} value={option.value}>
              {t(option.label)}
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
