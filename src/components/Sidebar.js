import React, { useEffect, useState } from "react";
import { fetchSessions, newChat } from "../api";
import { useNavigate, useLocation } from "react-router-dom";

export default function Sidebar() {
  const [sessions, setSessions] = useState([]);
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // load sessions when component mounts or route changes (to refresh after new chat)
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res = await fetchSessions();
        if (mounted && res && res.ok) setSessions(res.sessions || []);
      } catch (err) {
        console.error("Failed to fetch sessions", err);
      }
    })();
    return () => { mounted = false; };
  }, [location]);

  async function handleNewChat() {
    try {
      const res = await newChat();
      if (res && res.ok) {
        navigate(`/chat/${res.session.id}`);
      } else {
        alert("Could not create a new chat (mock API).");
      }
    } catch (err) {
      console.error(err);
      alert("Error creating new chat.");
    }
  }

  return (
    <aside className={`flex-shrink-0 ${collapsed ? "w-14" : "w-72"} bg-white dark:bg-gray-800 border-r dark:border-gray-700`}>
      <div className="p-3 flex flex-col h-full">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold">{collapsed ? "C" : "Chats"}</h3>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCollapsed(!collapsed)}
              className="text-xs px-2 py-1 rounded border dark:border-gray-600"
              aria-label="toggle sidebar"
            >
              {collapsed ? "»" : "«"}
            </button>
          </div>
        </div>

        <button
          onClick={handleNewChat}
          className="mb-3 w-full px-3 py-2 rounded bg-blue-600 text-white text-sm"
        >
          New Chat
        </button>

        <div className="flex-1 overflow-auto space-y-2">
          {sessions.length === 0 && <div className="text-xs text-gray-500">No chats yet</div>}

          {sessions.map((s) => (
            <div
              key={s.id}
              onClick={() => navigate(`/chat/${s.id}`)}
              className="cursor-pointer p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              <div className="text-sm font-medium truncate">{s.title}</div>
              <div className="text-xs text-gray-500 dark:text-gray-400">{new Date(s.createdAt).toLocaleString()}</div>
            </div>
          ))}
        </div>

        <div className="mt-3 pt-3 border-t dark:border-gray-700 text-xs">
          <div>Signed in as</div>
          <div className="font-medium">Student</div>
        </div>
      </div>
    </aside>
  );
}
