import coreCRM from '../assets/Img/coreCRM.svg';

import { LayoutDashboard, Users, SquareCheckBig, Handshake, Notebook, MessageCircle, CircleUser, LogOut } from 'lucide-react';

import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUser } from '../app/slices/userSlice';
import { LogoutUser } from '../app/slices/LogoutSlice';

import { useTranslation } from 'react-i18next';

function SideBar() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { data: user, status } = useSelector((state) => state.user);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    dispatch(LogoutUser()).then(() => {
      navigate('/login');
    });
  };

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchUser());
    }
  }, [dispatch, status]);

  const menuItems = [
    { to: '/', icon: LayoutDashboard, label: t('The Control panel') },
    { to: '/clients', icon: Users, label: t('Clients') },
    { to: '/tasks', icon: SquareCheckBig, label: t('Tasks') },
    { to: '/deals', icon: Handshake, label: t('Deals') },
    { to: '/notes', icon: Notebook, label: t('Notes') },
    // { to: '/chat', icon: MessageCircle, label: t('Chat') },
    { to: '/profile', icon: CircleUser, label: t('Profile') },
  ];


  return (
    <div className="fixed w-[300px] h-[100vh] bg-[#182232] shadow-lg flex flex-col items-start p-3">
      {/* Logo */}
      <div className="flex flex-col items-center">
        <img className="w-[200px]" src={coreCRM} alt="coreCRM" />
      </div>

      {/* User Info */}
      {user?.avatar && (
        <div className="flex items-center my-6">
          <img
            src={`http://127.0.0.1:8000${user.avatar}`}
            alt="User avatar"
            className="w-12 h-12 rounded-full"
          />
          <div className='ml-5'>
            <p className="text-white text-[14px]">{user?.full_name}</p>
            <span className="text-[14px] text-white">
              {user?.role}
            </span>
          </div>
        </div>
      )}

      {/* Navigation */}
      <div className="flex w-full flex-col gap-4">
        {menuItems.map((item, index) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.to;

          return (
            <Link key={index} to={item.to}>
              <div
                className={`flex gap-6 p-3 rounded-[15px] transition-all
                  ${isActive 
                    ? 'bg-gradient-to-r from-[hsla(223,97%,55%,1)] to-[hsla(274,96%,53%,1)] text-white' 
                    : 'text-[#A6ACB5] hover:bg-[#364153]'
                  }
                `}
              >
                <Icon />
                <span>{item.label}</span>
              </div>
            </Link>
          );
        })}
      </div>


      {/* Logout */}
      <div 
        className='flex gap-3 p-3 w-[200px] text-[#A6ACB5] hover:bg-[#364153] rounded-[15px] mt-20'
        onClick={handleLogout}
      >
        <LogOut></LogOut>
        <span>{t('Log out')}</span>
      </div>
    </div>
  );
}

export default SideBar;
