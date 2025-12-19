import React, { useEffect } from 'react';
import SideBar from '../components/SideBar';
import { useSelector, useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { fetchDeals } from '../app/slices/DealSlice';
import { fetchClients } from '../app/slices/ClientSlice';
import { fetchTasks } from '../app/slices/TaskSlice';
import { fetchNotes } from '../app/slices/NoteSlice';
import Badge from '../components/ui/Badge';

import { Users, Clock8, CircleCheckBig, TrendingUp, NotebookPen } from 'lucide-react';

function Main() {
  const dispatch = useDispatch();
  const { t } = useTranslation();

  useEffect(() => {
    dispatch(fetchClients());
    dispatch(fetchDeals());
    dispatch(fetchTasks());
    dispatch(fetchNotes());
  }, [dispatch]);

  // User
  const { data: user, status: userStatus } = useSelector((state) => state.user);

  // Clients
  const { clients: clientsArray, status: clientsStatus } = useSelector((state) => state.clients);
  const clients = clientsArray || [];

  // Tasks
  const { tasks: tasksArray, status: tasksStatus } = useSelector((state) => state.tasks);
  const tasks = tasksArray || [];

  // Notes
  const { notes: notesArray, status: notesStatus } = useSelector((state) => state.notes);
  const notes = notesArray || [];

  const loading = userStatus === 'loading' || clientsStatus === 'loading' || tasksStatus === 'loading' || notesStatus === 'loading';
  if (loading) {
    return <div className="ml-[300px] p-6">Loading...</div>;
  }

  // Подсчёт задач
  const activeTasks = tasks.filter(task => task.status === 'pending').length;
  const completedTasks = tasks.filter(task => task.status === 'completed').length;
  const totalTasks = tasks.length;

  // Подсчёт нот
  const totalNotes = notes.length;

  // Три последних клиента
  const lastClients = [...clients].sort((a, b) => new Date(b.created_at) - new Date(a.created_at)).slice(0, 3);

  // Ближайшие задачи (high или medium)
  const upcomingTasks = tasks
    .filter(task => task.priority === 'high' || task.priority === 'medium')
    .sort((a, b) => new Date(a.due_date) - new Date(b.due_date))
    .slice(0, 3);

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

  const getPriorityColor = priority => {
    switch (priority) {
      case "low": return "bg-blue-100 text-blue-700 border-blue-200";
      case "medium": return "bg-purple-100 text-purple-700 border-purple-200";
      case "high": return "bg-red-100 text-red-700 border-red-200";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <>
      <SideBar />
      <div className="flex ml-[300px] min-h-screen bg-gray-100 p-6 flex-col gap-6">

        {/* Header */}
        <div className="flex flex-col mb-6">
          <h1 className="text-2xl font-bold text-gray-800">
            {t('Welcome')}{user?.full_name ? `, ${user.full_name}` : ''}!
          </h1>
          <p className='text-[#4A5565]'>{t('Here is an overview of your work for today')}</p>
        </div>

        {/* Статистика */}
        <div className="flex w-full gap-6 mb-6">
          <div className="flex shadow items-center justify-between gap-5 p-4 bg-[#e1eeff] text-[#1965fe] rounded-[15px] ">
            <div>
              <p className="">{t('Total Clients')}</p>
              <h2 className="text-2xl font-bold">{clients.length}</h2>
            </div>
            <div className='p-2 bg-[#1965fe] rounded-[15px]'>
              <Users className='text-white' />
            </div>
          </div>
          <div className="flex shadow items-center justify-between gap-5 p-4 bg-[#ffefd9] text-[#f85100] rounded-[15px] ">
            <div>
              <p className="">{t('Active Tasks')}</p>
              <h2 className="text-2xl font-bold">{activeTasks}</h2>
            </div>
            <div className='p-2 bg-[#f85100] rounded-[15px]'>
              <Clock8  className='text-white' />
            </div>
          </div>
          <div className="flex shadow items-center justify-between gap-5 p-4 bg-[#e5fded] text-[#00b043] rounded-[15px] ">
            <div>
              <p className="">{t('Completed Tasks')}</p>
              <h2 className="text-2xl font-bold">{completedTasks}</h2>
            </div>
            <div className='p-2 bg-[#00b043] rounded-[15px]'>
              <CircleCheckBig  className='text-white' />
            </div>
          </div>
          <div className="flex shadow items-center justify-between gap-5 p-4 bg-[#f6eeff] text-[#9e27fe] rounded-[15px] ">
            <div>
              <p className="">{t('Total Tasks')}</p>
              <h2 className="text-2xl font-bold">{totalTasks}</h2>
            </div>
            <div className='p-2 bg-[#9e27fe] rounded-[15px]'>
              <TrendingUp  className='text-white' />
            </div>
          </div>
          <div className="flex shadow items-center justify-between gap-5 p-4 bg-[#ffe1e1] text-[#fe1919] rounded-[15px] ">
            <div>
              <p className="">{t('Total Notes')}</p>
              <h2 className="text-2xl font-bold">{totalNotes}</h2>
            </div>
            <div className='p-2 bg-[#fe1919] rounded-[15px]'>
              <NotebookPen  className='text-white' />
            </div>
          </div>
        </div>

        <div className='flex w-full  justify-center gap-5'>
          
          <div className="w-[50%] bg-white p-5 rounded-[15px]">
            <h3 className="text-xl font-semibold mb-2">{t('Last Clients')}</h3>
            <ul className="flex flex-col rounded gap-2 ">
              {lastClients.length > 0 ? lastClients.map(client => (
                <li key={client.id} className="flex justify-between items-center bg-[#f9fafb] p-2 rounded-[15px]">
                  <span>{client.full_name} <br /> {client.company}</span>
                  <span className="text-gray-400 text-sm">
                    <Badge className={getStatusColor(client.status)}>
                          {getStatusLabel(t(client.status))}
                    </Badge>
                  </span>
                </li>
              )) : <li>{t('No clients yet')}</li>}
            </ul>
          </div>

          
          <div className='w-[50%] bg-white p-5 rounded-[15px]'>
            <h3 className="text-xl font-semibold mb-2">{t('Upcoming Tasks')}</h3>
            <ul className="flex flex-col rounded gap-2">
              {upcomingTasks.length > 0 ? upcomingTasks.map(task => (
                <li key={task.id} className="flex justify-between items-center bg-[#f9fafb] p-2 rounded-[15px]">
                  <span>
                    {task.title}
                    <br />
                    <span className="text-gray-400 text-sm">{new Date(task.due_date).toLocaleDateString()}</span>
                  </span>
                  <Badge className={getPriorityColor(task.priority)}>{t(task.priority)}</Badge>
                </li>
              )) : <li>{t('No upcoming tasks')}</li>}
            </ul>
          </div>
        </div>

      </div>
    </>
  );
}

export default Main;
