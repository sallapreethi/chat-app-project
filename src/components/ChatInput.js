import React, { useState } from "react";

export default function ChatInput({ onSend }) {
  const [text, setText] = useState("");
  const [sending, setSending] = useState(false);

  async function submit(e) {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    setSending(true);
    try {
      await onSend(trimmed);
      setText("");
    } finally {
      setSending(false);
    }
  }

  return (
    <form onSubmit={submit} className="flex gap-2">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type your question..."
        className="flex-1 px-3 py-2 rounded border dark:border-gray-700 bg-white dark:bg-gray-800"
      />
      <button
        type="submit"
        disabled={sending}
        className="px-4 py-2 rounded bg-green-600 text-white disabled:opacity-60"
      >
        {sending ? "Sending..." : "Send"}
      </button>
    </form>
  );
}
