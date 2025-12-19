import { useTranslation } from "react-i18next";

export default function CreateClientForm({ onSubmit, onCancel }) {
  const { t } = useTranslation();
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-1 ">{t('Name')}</label>
        <input
          type="text"
          name="full_name"
          className="w-full p-2 rounded-lg bg-gray-100 focus:outline-none focus:ring-0 focus:shadow-[0px_0px_9px_2px_rgba(34,60,80,0.13)] transition-shadow duration-300 ease-in-out placeholder:text-[14px]"
          required
          placeholder={t('Enter name')}
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">{t('Company')}</label>
        <input
          type="text"
          name="company"
          className="w-full p-2 rounded-lg bg-gray-100 focus:outline-none focus:ring-0 focus:shadow-[0px_0px_9px_2px_rgba(34,60,80,0.13)] transition-shadow duration-300 ease-in-out placeholder:text-[14px]"
          required
          placeholder={t('Enter company')}
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium mb-1">{t('Email')}</label>
        <input
          type="email"
          name="email"
          className="w-full p-2 rounded-lg bg-gray-100 focus:outline-none focus:ring-0 focus:shadow-[0px_0px_9px_2px_rgba(34,60,80,0.13)] transition-shadow duration-300 ease-in-out placeholder:text-[14px]"
          required
          placeholder={t('Enter email')}
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">{t('Phone number')}</label>
        <input
          type="text"
          name="phone"
          className="w-full p-2 rounded-lg bg-gray-100 focus:outline-none focus:ring-0 focus:shadow-[0px_0px_9px_2px_rgba(34,60,80,0.13)] transition-shadow duration-300 ease-in-out placeholder:text-[14px]"
          required
          placeholder={t('Enter phone number')}
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">{t('State')}</label>
        <select
          name="status"
          className="w-full p-2 rounded-lg bg-gray-100 focus:outline-none focus:ring-0 focus:shadow-[0px_0px_9px_2px_rgba(34,60,80,0.13)] transition-shadow duration-300 ease-in-out placeholder:text-[14px]"
          defaultValue="potential"
          required
        >
          <option value="potential">{t("potential")}</option>
          <option value="active">{t("active")}</option>
          <option value="left">{t("left")}</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">{t('Source')}</label>
        <select
          name="source"
          className="w-full p-2 rounded-lg bg-gray-100 focus:outline-none focus:ring-0 focus:shadow-[0px_0px_9px_2px_rgba(34,60,80,0.13)] transition-shadow duration-300 ease-in-out placeholder:text-[14px]"
          defaultValue="website"
          required
        >
          <option value="website">{t('Website')}</option>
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
          className="px-4 py-2 rounded-lg bg-gray-200 focus:outline-none focus:ring-0 focus:shadow-[0px_0px_9px_2px_rgba(34,60,80,0.13)] transition-shadow duration-300 ease-in-out placeholder:text-[14px]"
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
