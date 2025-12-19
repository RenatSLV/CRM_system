import React, { useEffect, useState } from "react";
import SideBar from "../components/SideBar";
import { useTranslation } from "react-i18next";
import { Plus, Mail, Phone, Search, EllipsisVertical, Trash2, Pen } from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import { addClient, fetchClients, deleteClient, updateClient } from "../app/slices/ClientSlice";
import Badge from '../components/ui/Badge.jsx';
import Modal from "../components/ui/Modal.jsx";
import CreateClientForm from "../components/forms/CreateClientForm.jsx";
import UpdateClientForm from "../components/forms/UpdateClientForm.jsx";

function Client() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { clients, status } = useSelector(state => state.clients);
  const [search, setSearch] = useState("");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
  const [selectedClient, setSelectedClient] = useState(null);
  const [menuClientId, setMenuClientId] = useState(null);

  // Закрытие меню при клике вне
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!e.target.closest("#client-popup")) {
        setMenuClientId(null);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const statusSearchMap = {
    active: ['active', 'активен'],
    potential: ['potential', 'потенциальный'],
    left: ['left', 'ушёл']
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    const result = await dispatch(addClient(data));
    if (!result.error) {
      setIsCreateModalOpen(false);
    } else {
      console.log("Ошибка при создании:", result.payload);
    }
  };

  const handleUpdate = async (data, clientId) => {
    const result = await dispatch(updateClient({ id: clientId, clientData: data }));
    if (!result.error) {
      setIsUpdateModalOpen(false);
      setSelectedClient(null);
      setMenuClientId(null);
    } else {
      console.log("Ошибка при обновлении:", result.payload);
    }
  };

  const handleDelete = async (clientId) => {
    if (window.confirm(t("Are you sure you want to delete this client?"))) {
      const result = await dispatch(deleteClient(clientId));
      if (!result.error) {
        setMenuClientId(null);
      } else {
        console.log("Ошибка при удалении:", result.payload);
      }
    }
  };

  // Загрузка клиентов
  useEffect(() => {
    dispatch(fetchClients());
  }, [dispatch]);

  // Фильтрация клиентов
  const filteredClients = clients.filter(client => {
    const searchLower = search.toLowerCase();
    const statusMatch = statusSearchMap[client.status]?.some(
      s => s.toLowerCase().includes(searchLower)
    );
    return (
      client.full_name.toLowerCase().includes(searchLower) ||
      client.email.toLowerCase().includes(searchLower) ||
      client.phone.includes(search) ||
      (client.company && client.company.toLowerCase().includes(searchLower)) ||
      statusMatch
    );
  });

  const getStatusLabel = status => {
    switch (status) {
      case "active": return "Active";
      case "potential": return "Potential";
      case "left": return "Left";
      default: return status;
    }
  };

  const getStatusColor = status => {
    switch (status) {
      case "active": return "bg-green-100 text-green-700 border-green-200";
      case "potential": return "bg-blue-100 text-blue-700 border-blue-200";
      case "left": return "bg-gray-100 text-gray-700 border-gray-200";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  if (status === "loading") return <p>Loading...</p>;

  return (
    <>
      <SideBar />
      <div className="flex ml-[300px] relative">
        <div className="w-full min-h-screen bg-gray-100 p-6 overflow-visible">
          <div className="flex justify-between items-center">
            <div className="flex flex-col gap-2">
              <p className="text-[30px] font-semibold">{t("My Clients")}</p>
              <p className="text-[16px] text-[#4A5565]">{t("Manage your customers")}</p>
            </div>
            <div>
              <div
                className="flex justify-center items-center gap-2 px-[20px] py-[10px] rounded-[15px]
                           text-white bg-gradient-to-r from-[hsla(223,97%,55%,1)] to-[hsla(274,96%,53%,1)]
                           hover:from-[hsla(223,97%,45%,1)] hover:to-[hsla(274,96%,43%,1)] transition-all duration-200"
                onClick={() => setIsCreateModalOpen(true)}
              >
                <Plus className="w-4" /> {t("Add Client")}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-[15px] border-[1px] border-[#e5e5e5] p-[22px] mt-[40px]">
            <Search className="absolute left-[55px] top-[185px] transform -translate-y-1/2 w-5 h-5 text-gray-400 z-40" />
            <input
              type="text"
              placeholder={t('Search by name, email, phone or company...')}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="
                border p-2 pl-[35px] rounded mb-4 w-full 
                focus:outline-none focus:ring-0 focus:shadow-[0px_0px_9px_2px_rgba(34,60,80,0.13)] 
                transition-shadow duration-300 ease-in-out
                placeholder:text-[14px]"
            />

            <table className="min-w-full border-collapse text-sm">
              <thead>
                <tr>
                  <th className="border-b border-gray-200 px-4 py-2 text-left">{t('Name')}</th>
                  <th className="border-b border-gray-200 px-4 py-2 text-left">{t('Company')}</th>
                  <th className="border-b border-gray-200 px-4 py-2 text-left">{t('Contacts')}</th>
                  <th className="border-b border-gray-200 px-4 py-2 text-left">{t('Status')}</th>
                  <th className="border-b border-gray-200 px-4 py-2 text-left">{t('Date created')}</th>
                  <th className="border-b border-gray-200 px-4 py-2 text-left"></th>
                </tr>
              </thead>
              <tbody>
                {filteredClients.length > 0 ? (
                  filteredClients.map(client => (
                    <tr key={client.id} className="hover:bg-[#f9fafb] text-gray-700">
                      <td className="border-b border-gray-200 px-4 py-2">{client.full_name}</td>
                      <td className="border-b border-gray-200 px-4 py-2">{client.company}</td>
                      <td className="border-b border-gray-200 px-4 py-2">
                        <div className="flex items-center gap-2"><Phone className="w-4" /> {client.phone}</div>
                        <div className="flex items-center gap-2"><Mail className="w-4" /> {client.email}</div>
                      </td>
                      <td className="border-b border-gray-200 px-4 py-2">
                        <Badge className={getStatusColor(client.status)}>
                          {getStatusLabel(t(client.status))}
                        </Badge>
                      </td>
                      <td className="border-b border-gray-200 px-4 py-2">{client.created_at}</td>
                      <td className="border-b border-gray-200 px-4 py-2 relative">
                        <EllipsisVertical 
                          className="cursor-pointer"
                          onClick={(e) => {
                            e.stopPropagation(); 
                            setMenuClientId(client.id);
                          }} 
                        />
                        {menuClientId === client.id && (
                          <div
                            id="client-popup"
                            className="absolute top-full right-0 mt-2 bg-white shadow-lg border rounded-lg p-2 w-40 z-50"
                          >
                            <button
                              className="flex items-center gap-2 w-full text-left px-3 py-2 hover:bg-gray-100 rounded"
                              onClick={() => {
                                setSelectedClient(client); // выбираем клиента
                                setIsUpdateModalOpen(true); // открываем модалку
                                setMenuClientId(null);
                              }}
                            >
                              <Pen className="w-4" /> {t("Edit")}
                            </button>
                            <button
                              className="flex items-center gap-2 w-full text-left px-3 py-2 hover:bg-gray-100 rounded text-red-600"
                              onClick={() => handleDelete(client.id)}
                            >
                              <Trash2 className="w-4" /> {t("Delete")}
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="text-center py-12 text-gray-500">{t("Clients not found")}</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {isCreateModalOpen && (
          <Modal
            isOpen={isCreateModalOpen}
            onClose={() => setIsCreateModalOpen(false)}
            title={t('Add new client')}
            width="max-w-xl"
          >
            <CreateClientForm
              onSubmit={handleCreate}
              onCancel={() => setIsCreateModalOpen(false)}
            />
          </Modal>
        )}
        
        {isUpdateModalOpen && selectedClient && (
          <Modal
            isOpen={isUpdateModalOpen}
            onClose={() => {
              setIsUpdateModalOpen(false);
              setSelectedClient(null);
            }}
            title={t('Update client')}
            width="max-w-xl"
          >
            <UpdateClientForm
              client={selectedClient} // передаем данные клиента в форму
              onSubmit={(data) => handleUpdate(data, selectedClient.id)}
              onCancel={() => {
                setIsUpdateModalOpen(false);
                setSelectedClient(null);
              }}
            />
          </Modal>
        )}
      </div>
    </>
  );
}

export default Client;
