import React, { useEffect, useRef, useState } from "react";
import { Search, Ellipsis, Send } from "lucide-react";
import SideBarChat from "../components/sideBarChat";
import { useParams } from "react-router-dom";

function Chat() {
  const { userId } = useParams();
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const myUsername = localStorage.getItem("username"); // логин/username текущего пользователя

  // 🔹 ref для websocket
  const socket = useRef(null);

  // 🔹 загрузка истории сообщений через API
  useEffect(() => {
    if (!userId) return;

    fetch(`http://localhost:8000/api/chat/?user_id=${userId}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("access")}`,
      },
    })
      .then(res => {
        if (!res.ok) throw new Error("API error");
        return res.json();
      })
      .then(data => {
        if (Array.isArray(data)) {
          // приводим данные к единому формату
          const mapped = data.map(m => ({
            user: m.sender_username || m.user,
            message: m.text || m.message,
            created_at: m.created_at
          }));
          setMessages(mapped);
        } else {
          setMessages([]);
        }
      })
      .catch(err => {
        console.error(err);
        setMessages([]);
      });
  }, [userId]);

  // 🔹 websocket
  useEffect(() => {
    if (!userId) return;

    socket.current = new WebSocket(
      `ws://localhost:8000/ws/chat/${userId}/?token=${localStorage.getItem("access")}`
    );

    socket.current.onopen = () => console.log("WS connected");

    socket.current.onmessage = e => {
      const msg = JSON.parse(e.data);
      setMessages(prev => [...prev, msg]);
    };

    socket.current.onerror = e => console.error("WS error", e);
    socket.current.onclose = () => console.log("WS closed");

    return () => socket.current?.close();
  }, [userId]);

  // 🔹 отправка сообщений
  const sendMessage = () => {
    if (!text.trim()) return;

    if (!socket.current || socket.current.readyState !== WebSocket.OPEN) {
      console.log("WebSocket not connected");
      return;
    }

    socket.current.send(
      JSON.stringify({
        message: text,
        receiver_id: userId,
        user: myUsername
      })
    );

    setText("");
  };

  return (
    <>
      <SideBarChat />
      <div
        className="flex flex-col justify-between ml-[300px] h-screen gap-6 relative p-[20px]"
        style={{ backgroundImage: `url('/font.webp')` }}
      >
        {/* 🔍 поиск */}
        <div className="relative">
          <Search className="absolute left-[10px] top-[8px] text-[#A6ACB5] w-4" />
          <input
            className="w-full h-[30px] rounded-[10px] bg-[#3C5070] pl-8 text-[#A6ACB5]"
            placeholder="Search in chat..."
          />
        </div>

        {/* 💬 сообщения */}
        <div className="flex flex-col gap-3 overflow-y-auto flex-1">
          {messages.map((msg, i) => {
            const isMine = msg.user === myUsername;

            return (
              <div
                key={i}
                className={`max-w-[60%] p-3 rounded-xl text-white
                  ${isMine ? "bg-[#2d7cf4] self-end" : "bg-[#3c5070] self-start"}
                `}
              >
                {msg.message}
              </div>
            );
          })}
        </div>

        {/* ✉️ ввод */}
        <div className="flex gap-3 w-full relative">
          <div className="bg-[#3c5070] text-[#a6acb5] p-[5px] rounded-full">
            <Ellipsis />
          </div>

          <input
            value={text}
            onChange={e => setText(e.target.value)}
            className="w-full bg-[#3c5070] text-[#a6acb5] rounded-[15px] pl-[20px]"
            placeholder="Write a message..."
            onKeyDown={e => e.key === "Enter" && sendMessage()}
          />

          <Send
            onClick={sendMessage}
            className="w-5 absolute right-[15px] top-1/2 -translate-y-1/2 text-[#a6acb5] cursor-pointer"
          />
        </div>
      </div>
    </>
  );
}

export default Chat;
