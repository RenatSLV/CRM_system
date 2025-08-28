import coreCRM from '../assets/Img/coreCRM.png';
import Customer from '../assets/icon/Customer.png';
import Customer_w from '../assets/icon/Customer_w.png';
import Task from '../assets/icon/Task.png';
import Task_w from '../assets/icon/Task_w.png';
import Deal from '../assets/icon/Deal.png';
import Deal_w from '../assets/icon/Deal_w.png';
import Logout from '../assets/icon/logout.png';
import logout_w from '../assets/icon/logout_w.png';
import DefaultAvatar from '../assets/img/default-avatar.png';

import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUser } from '../app/slices/userSlice';
import { LogoutUser } from '../app/slices/LogoutSlice';

function SideBar() {
  const dispatch = useDispatch();
  const { data: user } = useSelector((state) => state.user);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    dispatch(LogoutUser()).then(() => {
      navigate('/login');
    });
  };

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      dispatch(fetchUser(token));
    }
  }, [dispatch]);

  const avatar = user?.avatar || DefaultAvatar;

  const menuItems = [
    { to: '/', icon: Customer, iconHover: Customer_w, label: 'Clients' },
    { to: '/tasks', icon: Task, iconHover: Task_w, label: 'Tasks' },
    { to: '/deals', icon: Deal, iconHover: Deal_w, label: 'Deals' }
  ];

  return (
    <div className="w-[220px] h-[100vh] bg-white shadow-lg flex flex-col justify-between items-center py-6">
      {/* Logo */}
      <div className="flex flex-col items-center">
        <img className="w-[160px]" src={coreCRM} alt="coreCRM" />
      </div>

      {/* User Info */}
      <div className="flex flex-col items-center mb-6">
        <img
          src={avatar}
          alt="User avatar"
          className="w-16 h-16 rounded-full border-2 border-gray-300 shadow-md object-cover mb-2"
        />
        <p className="text-gray-800 font-medium">{user?.full_name || 'Guest'}</p>
        <span className="text-xs text-gray-500">
          {user?.role === 'admin' ? 'Administrator' : 'Manager'}
        </span>
      </div>

      {/* Navigation */}
      <div className="flex flex-col gap-4">
        {menuItems.map((item, index) => (
          <Link
            key={index}
            to={item.to}
            className={`group relative flex justify-center items-center p-3 rounded-xl transition-all duration-200 
              ${location.pathname === item.to ? 'bg-blue-100' : 'bg-gray-100 hover:bg-gray-200'}`}
          >
            <div className="relative w-8 h-8">
              <img
                className={`absolute inset-0 w-full h-full transition-opacity duration-200 ${
                  location.pathname === item.to ? 'opacity-0' : 'opacity-100 group-hover:opacity-0'
                }`}
                src={item.icon}
                alt={item.label}
              />
              <img
                className={`absolute inset-0 w-full h-full transition-opacity duration-200 ${
                  location.pathname === item.to ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                }`}
                src={item.iconHover}
                alt={`${item.label} Hover`}
              />
            </div>
            <span className="absolute left-full ml-2 top-1/2 -translate-y-1/2 text-xs bg-gray-800 text-white px-2 py-1 rounded hidden group-hover:block">
              {item.label}
            </span>
          </Link>
        ))}
      </div>

      {/* Logout */}
      <div className="mb-4">
        <button
          className="group relative flex justify-center items-center p-3 bg-gray-100 rounded-xl hover:bg-red-100 transition-all duration-200"
          onClick={handleLogout}
        >
          <div className="relative w-8 h-8">
            <img
              className="absolute inset-0 w-full h-full transition-opacity duration-200 group-hover:opacity-0"
              src={Logout}
              alt="Logout"
            />
            <img
              className="absolute inset-0 w-full h-full transition-opacity duration-200 opacity-0 group-hover:opacity-100"
              src={logout_w}
              alt="Logout Hover"
            />
          </div>
          <span className="absolute left-full ml-2 top-1/2 -translate-y-1/2 text-xs bg-gray-800 text-white px-2 py-1 rounded hidden group-hover:block">
            Logout
          </span>
        </button>
      </div>
    </div>
  );
}

export default SideBar;
