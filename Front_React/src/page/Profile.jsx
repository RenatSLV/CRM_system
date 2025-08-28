import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUser } from '../app/slices/userSlice';
import { useNavigate } from 'react-router-dom';

function Profile() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { data: user, status, error } = useSelector((state) => state.user);

  useEffect(() => {
    const token = localStorage.getItem('access');
    if (token) dispatch(fetchUser());
  }, [dispatch]);

  if (status === 'loading') {
    return <div className="flex justify-center items-center h-screen text-lg">Loading...</div>;
  }

  if (error) {
    return <div className="text-red-500 text-center mt-10">Error: {error}</div>;
  }

  if (!user) {
    return <div className="text-gray-600 text-center mt-10">No user data available</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 flex justify-center items-center p-6 relative">
      {/* Back button */}
      <button
        onClick={() => navigate(-1)} // возвращает на предыдущую страницу
        className="absolute top-6 left-6 flex items-center gap-2 bg-gray-200 hover:bg-gray-300 text-gray-700 px-4 py-2 rounded-lg shadow transition"
      >
        ← Back
      </button>

      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-3xl flex flex-col md:flex-row gap-8">
        
        {/* Left — Avatar & Basic Info */}
        <div className="flex flex-col items-center w-full md:w-1/3">
          <img
            src={user.avatar || '/default-avatar.png'}
            alt="User Avatar"
            className="w-32 h-32 rounded-full border-4 border-blue-100 object-cover shadow-md"
          />
          <h1 className="mt-4 text-xl font-bold text-gray-800">{user.full_name}</h1>
          <p className="text-gray-500 text-sm">{user.email}</p>
          <span className="mt-3 px-4 py-1 bg-blue-100 text-blue-600 rounded-full text-xs">
            {user.role === 'admin' ? 'Administrator' : 'Manager'}
          </span>

          <button className="mt-6 w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg shadow transition">
            Edit Profile
          </button>
        </div>

        {/* Right — Detailed Info */}
        <div className="flex-1">
          <h2 className="text-lg font-semibold text-gray-700 mb-3">Profile Details</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-gray-600">
            <div>
              <strong>Email:</strong>
              <p>{user.email}</p>
            </div>
            <div>
              <strong>Role:</strong>
              <p>{user.role}</p>
            </div>
            <div>
              <strong>Status:</strong>
              <p>{user.is_active ? 'Active' : 'Inactive'}</p>
            </div>
            <div>
              <strong>Phone:</strong>
              <p>{user.phone_number || 'Not provided'}</p>
            </div>
            <div>
              <strong>Last Login:</strong>
              <p>{user.last_login || 'Never'}</p>
            </div>
            <div>
              <strong>Joined:</strong>
              <p>{user.date_joined || 'Unknown'}</p>
            </div>
          </div>

          <div className="mt-8">
            <h3 className="text-md font-semibold text-gray-700 mb-2">Activity Overview</h3>
            <ul className="text-gray-600 text-sm space-y-2">
              <li>• Tasks assigned: <span className="font-medium">12</span></li>
              <li>• Deals closed: <span className="font-medium">5</span></li>
              <li>• Last activity: <span className="font-medium">2 days ago</span></li>
            </ul>
          </div>

          <button className="mt-6 w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg shadow transition">
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

export default Profile;
``