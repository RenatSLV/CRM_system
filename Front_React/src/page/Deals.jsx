import React, { useEffect, useState } from "react";
import SideBar from "../components/SideBar.jsx";
import { useTranslation } from "react-i18next";
import { Plus, Search, EllipsisVertical, Trash2, Pen } from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import { addDeal, fetchDeals, deleteDeal, updateDeal } from "../app/slices/DealSlice.js";
import { fetchClients } from '../app/slices/ClientSlice.js';
import Badge from '../components/ui/Badge.jsx';
import Modal from "../components/ui/Modal.jsx";
import CreateDealForm from "../components/forms/CreateDealForm.jsx";
import UpdateDealForm from "../components/forms/UpdateDealForm.jsx";

function Deals() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { deals, status } = useSelector(state => state.deals);
  const [search, setSearch] = useState("");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
  const [selectedDeal, setSelectedDeal] = useState(null);
  const [menuDealId, setMenuDealId] = useState(null);

  useEffect(() => {
    dispatch(fetchDeals());
    dispatch(fetchClients());
  }, [dispatch]);

  // Закрытие меню при клике вне
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!e.target.closest("#deal-popup")) {
        setMenuDealId(null);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const handleCreate = async (data) => {
    const result = await dispatch(addDeal(data));
    if (!result.error) setIsCreateModalOpen(false);
  };

  const handleUpdate = async (data, dealId) => {
    const result = await dispatch(updateDeal({ id: dealId, dealData: data }));
    if (!result.error) {
      setIsUpdateModalOpen(false);
      setSelectedDeal(null);
      setMenuDealId(null);
    }
  };

  const handleDelete = async (dealId) => {
    if (window.confirm(t("Are you sure you want to delete this deal?"))) {
      const result = await dispatch(deleteDeal(dealId));
      if (!result.error) setMenuDealId(null);
    }
  };

  const filteredDeals = deals.filter(deal => {
    const searchLower = search.toLowerCase();
    return (
      deal.title.toLowerCase().includes(searchLower) ||
      deal.client?.full_name?.toLowerCase().includes(searchLower) ||
      deal.status.toLowerCase().includes(searchLower)
    );
  });

  const getStatusColor = status => {
    switch (status) {
      case "new": return "bg-blue-100 text-blue-700 border-blue-200";
      case "in_progress": return "bg-yellow-100 text-yellow-700 border-yellow-200";
      case "completed": return "bg-green-100 text-green-700 border-green-200";
      case "cancelled": return "bg-red-100 text-red-700 border-red-200";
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
              <p className="text-[30px] font-semibold">{t("My deals")}</p>
              <p className="text-[16px] text-[#4A5565]">{t("Manage your deals")}</p>
            </div>
            <div>
              <div
                className="flex justify-center items-center gap-2 px-[20px] py-[10px] rounded-[15px]
                           text-white bg-gradient-to-r from-[hsla(223,97%,55%,1)] to-[hsla(274,96%,53%,1)]
                           hover:from-[hsla(223,97%,45%,1)] hover:to-[hsla(274,96%,43%,1)] transition-all duration-200"
                onClick={() => setIsCreateModalOpen(true)}
              >
                <Plus className="w-4" /> {t("Add deal")}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-[15px] border-[1px] border-[#e5e5e5] p-[22px] mt-[40px] relative">
            <Search className="absolute left-[35px] top-[44px] transform -translate-y-1/2 w-5 h-5 text-gray-400 z-40" />
            <input
              type="text"
              placeholder={t('Search by title, client or status...')}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border p-2 pl-[35px] rounded mb-4 w-full 
                         focus:outline-none focus:ring-0 focus:shadow-[0px_0px_9px_2px_rgba(34,60,80,0.13)] 
                         transition-shadow duration-300 ease-in-out placeholder:text-[14px]"
            />

            <table className="min-w-full border-collapse text-sm">
              <thead>
                <tr>
                  <th className="border-b border-gray-200 px-4 py-2 text-left">{t('Title')}</th>
                  <th className="border-b border-gray-200 px-4 py-2 text-left">{t('Client')}</th>
                  <th className="border-b border-gray-200 px-4 py-2 text-left">{t('Amount')}</th>
                  <th className="border-b border-gray-200 px-4 py-2 text-left">{t('Status')}</th>
                  <th className="border-b border-gray-200 px-4 py-2 text-left">{t('Start date')}</th>
                  <th className="border-b border-gray-200 px-4 py-2 text-left">{t('End date')}</th>
                  <th className="border-b border-gray-200 px-4 py-2 text-left"></th>
                </tr>
              </thead>
              <tbody>
                {filteredDeals.length > 0 ? (
                  filteredDeals.map(deal => (
                    <tr key={deal.id} className="hover:bg-[#f9fafb] text-gray-700">
                      <td className="border-b border-gray-200 px-4 py-2 max-w-[200px]">
                        {deal.title}
                      </td>
                      <td className="border-b border-gray-200 px-4 py-2">{deal.client?.full_name}</td>
                      <td className="border-b border-gray-200 px-4 py-2">{deal.amount}</td>
                      <td className="border-b border-gray-200 px-4 py-2">
                        <Badge className={getStatusColor(deal.status)}>{t(deal.status)}</Badge>
                      </td>
                      <td className="border-b border-gray-200 px-4 py-2">{deal.start_date}</td>
                      <td className="border-b border-gray-200 px-4 py-2">{deal.end_date}</td>
                      <td className="border-b border-gray-200 px-4 py-2 relative">
                        <EllipsisVertical 
                          className="cursor-pointer"
                          onClick={(e) => {
                            e.stopPropagation(); 
                            setMenuDealId(deal.id);
                          }} 
                        />
                        {menuDealId === deal.id && (
                          <div
                            id="deal-popup"
                            className="absolute top-full right-0 mt-2 bg-white shadow-lg border rounded-lg p-2 w-40 z-50"
                          >
                            <button
                              className="flex items-center gap-2 w-full text-left px-3 py-2 hover:bg-gray-100 rounded"
                              onClick={() => {
                                setSelectedDeal(deal);
                                setIsUpdateModalOpen(true);
                                setMenuDealId(null);
                              }}
                            >
                              <Pen className="w-4" /> {t("Edit")}
                            </button>
                            <button
                              className="flex items-center gap-2 w-full text-left px-3 py-2 hover:bg-gray-100 rounded text-red-600"
                              onClick={() => handleDelete(deal.id)}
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
                    <td colSpan={7} className="text-center py-12 text-gray-500">{t("Deals not found")}</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {isCreateModalOpen && (
          <Modal isOpen={isCreateModalOpen} title={t('Create Deal')} width="max-w-xl" onClose={() => setIsCreateModalOpen(false)}>
            <CreateDealForm onSubmit={handleCreate} onCancel={() => setIsCreateModalOpen(false)} />
          </Modal>
        )}

        {isUpdateModalOpen && selectedDeal && (
          <Modal
            isOpen={isUpdateModalOpen}
            onClose={() => {
              setIsUpdateModalOpen(false);
              setSelectedDeal(null);  
            }}
            title={t('Update Deal')}
            width="max-w-xl"
          >
            <UpdateDealForm
              deal={selectedDeal}
              onSubmit={(data) => handleUpdate(data, selectedDeal.id)}
              onCancel={() => {
                setIsUpdateModalOpen(false);
                setSelectedDeal(null);
              }}
            />
          </Modal>
        )}
      </div>
    </>
  );
}

export default Deals;
