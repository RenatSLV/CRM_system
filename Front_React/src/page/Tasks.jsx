import React, { useEffect, useState } from "react";
import SideBar from "../components/SideBar";
import { useTranslation } from "react-i18next";
import { Plus, Search, EllipsisVertical, Trash2, Pen } from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import { addTask, fetchTasks, deleteTask, updateTask } from "../app/slices/TaskSlice.js";
import { fetchClients } from '../app/slices/ClientSlice.js';
import Badge from '../components/ui/Badge.jsx';
import Modal from "../components/ui/Modal.jsx";
import CreateTaskForm from "../components/forms/CreateTaskForm.jsx";
import UpdateTaskForm from "../components/forms/UpdateTaskForm.jsx";

function Task() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { tasks, status } = useSelector(state => state.tasks);
  const [search, setSearch] = useState("");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [menuTaskId, setMenuTaskId] = useState(null);

  useEffect(() => {
    dispatch(fetchTasks());
    dispatch(fetchClients());
  }, [dispatch]);

  // Закрытие меню при клике вне
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!e.target.closest("#task-popup")) {
        setMenuTaskId(null);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const handleCreate = async (data) => {
    const result = await dispatch(addTask(data));
    if (!result.error) setIsCreateModalOpen(false);
  };

  const handleUpdate = async (data, taskId) => {
    const result = await dispatch(updateTask({ id: taskId, taskData: data }));
    if (!result.error) {
      setIsUpdateModalOpen(false);
      setSelectedTask(null);
      setMenuTaskId(null);
    }
  };

  const handleDelete = async (taskId) => {
    if (window.confirm(t("Are you sure you want to delete this task?"))) {
      const result = await dispatch(deleteTask(taskId));
      if (!result.error) setMenuTaskId(null);
    }
  };

  const filteredTasks = tasks.filter(task => {
    const searchLower = search.toLowerCase();
    return (
      task.title.toLowerCase().includes(searchLower) ||
      task.description.toLowerCase().includes(searchLower) ||
      task.client?.full_name?.toLowerCase().includes(searchLower) ||
      task.priority.toLowerCase().includes(searchLower) ||
      task.status.toLowerCase().includes(searchLower)
    );
  });

  const getStatusColor = status => {
    switch (status) {
      case "pending": return "bg-yellow-100 text-yellow-700 border-yellow-200";
      case "completed": return "bg-green-100 text-green-700 border-green-200";
      case "overdue": return "bg-red-100 text-red-700 border-red-200";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  const getPriorityColor = priority => {
    switch (priority) {
      case "low": return "bg-blue-100 text-blue-700 border-blue-200";
      case "medium": return "bg-purple-100 text-purple-700 border-purple-200";
      case "high": return "bg-red-100 text-red-700 border-red-200";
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
              <p className="text-[30px] font-semibold">{t("My Tasks")}</p>
              <p className="text-[16px] text-[#4A5565]">{t("Manage your tasks")}</p>
            </div>
            <div>
              <div
                className="flex justify-center items-center gap-2 px-[20px] py-[10px] rounded-[15px]
                           text-white bg-gradient-to-r from-[hsla(223,97%,55%,1)] to-[hsla(274,96%,53%,1)]
                           hover:from-[hsla(223,97%,45%,1)] hover:to-[hsla(274,96%,43%,1)] transition-all duration-200"
                onClick={() => setIsCreateModalOpen(true)}
              >
                <Plus className="w-4" /> {t("Add Task")}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-[15px] border-[1px] border-[#e5e5e5] p-[22px] mt-[40px] relative">
            <Search className="absolute left-[35px] top-[44px] transform -translate-y-1/2 w-5 h-5 text-gray-400 z-40" />
            <input
              type="text"
              placeholder={t('Search by title, description, client or priority...')}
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
                  <th className="border-b border-gray-200 px-4 py-2 text-left">{t('Priority')}</th>
                  <th className="border-b border-gray-200 px-4 py-2 text-left">{t('Status')}</th>
                  <th className="border-b border-gray-200 px-4 py-2 text-left">{t('Date created')}</th>
                  <th className="border-b border-gray-200 px-4 py-2 text-left">{t('Due date')}</th>
                  <th className="border-b border-gray-200 px-4 py-2 text-left"></th>
                </tr>
              </thead>
              <tbody>
                {filteredTasks.length > 0 ? (
                  filteredTasks.map(task => (
                    <tr key={task.id} className="hover:bg-[#f9fafb] text-gray-700">
                      <td className="border-b border-gray-200 px-4 py-2 max-w-[200px]">
                        {task.title} <br /> 
                        {task.description} <br /> 
                        <span>{t('Client: ')}</span>
                        {task.client.full_name} </td>
                      <td className="border-b border-gray-200 px-4 py-2">
                        <Badge className={getPriorityColor(task.priority)}>{t(task.priority)}</Badge>
                      </td>
                      <td className="border-b border-gray-200 px-4 py-2">
                        <Badge className={getStatusColor(task.status)}>{t(task.status)}</Badge>
                      </td>
                      <td className="border-b border-gray-200 px-4 py-2">{task.created_at}</td>
                      <td className="border-b border-gray-200 px-4 py-2">{task.due_date}</td>
                      <td className="border-b border-gray-200 px-4 py-2 relative">
                        <EllipsisVertical 
                          className="cursor-pointer"
                          onClick={(e) => {
                            e.stopPropagation(); 
                            setMenuTaskId(task.id);
                          }} 
                        />
                        {menuTaskId === task.id && (
                          <div
                            id="task-popup"
                            className="absolute top-full right-0 mt-2 bg-white shadow-lg border rounded-lg p-2 w-40 z-50"
                          >
                            <button
                              className="flex items-center gap-2 w-full text-left px-3 py-2 hover:bg-gray-100 rounded"
                              onClick={() => {
                                setSelectedTask(task);
                                setIsUpdateModalOpen(true);
                                setMenuTaskId(null);
                              }}
                            >
                              <Pen className="w-4" /> {t("Edit")}
                            </button>
                            <button
                              className="flex items-center gap-2 w-full text-left px-3 py-2 hover:bg-gray-100 rounded text-red-600"
                              onClick={() => handleDelete(task.id)}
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
                    <td colSpan={6} className="text-center py-12 text-gray-500">{t("Tasks not found")}</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {isCreateModalOpen && (
          <Modal isOpen={isCreateModalOpen} title={t('Create Task')} width="max-w-xl" onClose={() => setIsCreateModalOpen(false)}>
            <CreateTaskForm onSubmit={handleCreate} onCancel={() => setIsCreateModalOpen(false)} />
          </Modal>
        )}

        {isUpdateModalOpen && selectedTask && (
          <Modal
            isOpen={isUpdateModalOpen}
            onClose={() => {
              setIsUpdateModalOpen(false);
              setSelectedTask(null);  
            }}
            title={t('Update Task')}
            width="max-w-xl"
          >
            <UpdateTaskForm
              task={selectedTask}
              onSubmit={(data) => handleUpdate(data, selectedTask.id)}
              onCancel={() => {
                setIsUpdateModalOpen(false);
                setSelectedTask(null);
              }}
            />
          </Modal>
        )}
      </div>
    </>
  );
}

export default Task;
