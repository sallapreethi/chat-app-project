import React, { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import { fetchSession, postChat } from "../api";
import ChatInput from "./ChatInput";
import TableResponse from "./TableResponse";

export default function ChatWindow() {
  const { sessionId } = useParams();
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const scrollRef = useRef();

  useEffect(() => {
    let mounted = true;
    (async () => {
      setLoading(true);
      try {
        const res = await fetchSession(sessionId);
        if (mounted && res && res.ok) setSession(res.session);
      } catch (err) {
        console.error("Failed to load session", err);
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, [sessionId]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [session]);

  async function handleSend(question) {
    if (!question) return;
    // call backend
    try {
      const res = await postChat(sessionId, question);
      if (res && res.ok) {
        // refresh session
        const updated = await fetchSession(sessionId);
        if (updated && updated.ok) setSession(updated.session);
      } else {
        alert("Error sending message to mock API");
      }
    } catch (err) {
      console.error(err);
      alert("Network error sending message");
    }
  }

  if (loading) return <div className="p-4">Loading chat...</div>;
  if (!session) return <div className="p-4">Session not found</div>;

  return (
    <div className="flex flex-col h-full">
      <div className="px-4 py-3 border-b dark:border-gray-700">
        <div className="text-lg font-semibold">{session.title || "Conversation"}</div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-auto p-4 space-y-4">
        {session.history.length === 0 && (
          <div className="text-sm text-gray-500">No messages yet — ask something!</div>
        )}

        {session.history.map((m, idx) => (
          <div
            key={idx}
            className={`max-w-3xl ${m.role === "user" ? "ml-auto bg-blue-50 dark:bg-blue-900/30 text-right" : "bg-gray-50 dark:bg-gray-800"} p-3 rounded`}
          >
            <div className="text-sm break-words">{m.text}</div>
            {m.structured && <div className="mt-3"><TableResponse structured={m.structured} /></div>}
            <div className="text-xs text-gray-400 mt-2">{new Date(m.time).toLocaleString()}</div>
          </div>
        ))}
      </div>

      <div className="p-4 border-t dark:border-gray-700">
        <ChatInput onSend={handleSend} />
      </div>
    </div>
  );
}
