import SideBar from '../components/SideBar';
import DefaultAvatar from '../assets/img/default-avatar.png';

import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

function Main() {
  const { data: user } = useSelector((state) => state.user);
  const avatar = user?.avatar || DefaultAvatar;

  return (
    <div className="flex">
      <SideBar />

      <div className="w-full min-h-screen bg-gray-100 p-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-800">
            Welcome{user?.full_name ? `, ${user.full_name}` : ''}!
          </h1>
          <Link to={'/profile'}>
            <img
              className="w-12 h-12 rounded-full border-2 border-gray-300 shadow-md object-cover"
              src={avatar}
              alt="Profile"
            />
          </Link>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
            <h2 className="text-gray-500 text-sm uppercase">Clients</h2>
            <p className="text-3xl font-bold text-gray-800 mt-2">120</p>
            <p className="text-green-500 text-sm mt-1">+12 this month</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
            <h2 className="text-gray-500 text-sm uppercase">Tasks</h2>
            <p className="text-3xl font-bold text-gray-800 mt-2">34</p>
            <p className="text-yellow-500 text-sm mt-1">5 due today</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
            <h2 className="text-gray-500 text-sm uppercase">Deals</h2>
            <p className="text-3xl font-bold text-gray-800 mt-2">8</p>
            <p className="text-red-500 text-sm mt-1">2 need attention</p>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Recent Activity</h2>
          <ul className="divide-y divide-gray-200">
            <li className="py-3 flex justify-between text-gray-600">
              <span>New client added: John Doe</span>
              <span className="text-sm text-gray-400">2 hours ago</span>
            </li>
            <li className="py-3 flex justify-between text-gray-600">
              <span>Task "Follow-up call" completed</span>
              <span className="text-sm text-gray-400">5 hours ago</span>
            </li>
            <li className="py-3 flex justify-between text-gray-600">
              <span>Deal with XYZ closed</span>
              <span className="text-sm text-gray-400">Yesterday</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Main;
