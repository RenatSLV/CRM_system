import React, { useEffect, useState } from "react";
import { ArrowLeft, Search } from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import { useTranslation } from "react-i18next";
import { fetchUserAll } from "../app/slices/UserListSlice";
import { useNavigate } from "react-router-dom";

function SideBarChat() {
  const t = useTranslation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { list: users, status } = useSelector(state => state.users);

  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    dispatch(fetchUserAll());
  }, [dispatch]);

  // Фильтрация пользователей по full_name
  const filteredUsers = users?.filter(user =>
    user.full_name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="fixed w-[300px] bg-[#182232] h-screen p-5 z-30">
      <div className="flex gap-6 items-center justify-center relative">
        <ArrowLeft
          className="text-[#A6ACB5] w-7 cursor-pointer"
          onClick={() => navigate('/')}
        />
        <Search className="absolute left-[65px] text-[#A6ACB5] w-4" />
        <input
          className="h-[30px] w-[200px] rounded-[10px] bg-[#3C5070] focus:outline-none focus:ring-0 pl-8 text-[14px] text-[#A6ACB5]"
          type="text"
          placeholder="Search chat..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="mt-5 flex flex-col gap-3">
        {status === "loading" && <p className="text-gray-400 text-sm">Loading...</p>}

        {status === "succeeded" && filteredUsers && filteredUsers.length > 0 && (
          filteredUsers.map(user => (
            <div
              key={user.id}
              onClick={() => navigate(`/chat/${user.id}`)}
              className="flex items-center gap-3 p-2 hover:bg-[#24344f] rounded-lg cursor-pointer transition"
            >
              {user?.avatar ? (
                <img
                  className="w-[50px] h-[50px] rounded-full"
                  src={`http://localhost:8000${user.avatar}`}
                  alt={user.full_name}
                />
              ) : (
                <div className="w-[50px] h-[50px] rounded-full bg-gray-600" />
              )}

              <div className="flex flex-col">
                <p className="text-white">{user.full_name}</p>
                <p className="text-gray-400 text-[12px]">{user.role}</p>
              </div>
            </div>
          ))
        )}

        {status === "succeeded" && filteredUsers && filteredUsers.length === 0 && (
          <p className="text-gray-400 text-sm">No users found</p>
        )}

        {status === "failed" && <p className="text-red-400 text-sm">Error loading users</p>}
      </div>
    </div>
  );
}

export default SideBarChat;
