import { useState, useEffect, useRef } from "react";
import "./Chat.css";

export default function Chat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [user, setUser] = useState({ name: "" });

  const [chats, setChats] = useState([]);
  const [activeChatId, setActiveChatId] = useState(null);
  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(false);

  const bottomRef = useRef(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    const u = JSON.parse(localStorage.getItem("user"));
    if (u) setUser(u);
  }, []);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("chats")) || [];
    setChats(stored);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height =
        textareaRef.current.scrollHeight + "px";
    }
  }, [input]);

  const getInitial = (name = "") =>
    name ? name.charAt(0).toUpperCase() : "?";

  const copyText = (text) => {
    navigator.clipboard.writeText(text);
  };

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const text = input.trim();
    const userMsg = { role: "user", content: text };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token") || ""}`,
        },
        body: JSON.stringify({ message: text }),
      });

      const data = await res.json();
      const botReply = data?.reply || "No response";

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: botReply },
      ]);

      const chatId = activeChatId || Date.now();

      setChats((prevChats) => {
        const updated = prevChats.filter((c) => c.id !== chatId);

        const newChat = {
          id: chatId,
          title: text.slice(0, 30),
          messages: [...messages, userMsg, { role: "assistant", content: botReply }],
        };

        const final = [newChat, ...updated];
        localStorage.setItem("chats", JSON.stringify(final));
        return final;
      });

      setActiveChatId(chatId);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "⚠️ Server error" },
      ]);
    }

    setLoading(false);
  };

  const filteredChats = chats.filter((c) =>
    (c.title || "").toLowerCase().includes(search.toLowerCase())
  );

  const handleVoice = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) return alert("Voice not supported");

    const recognition = new SpeechRecognition();
    recognition.lang = "en-IN";
    recognition.start();

    recognition.onresult = (e) => {
      setInput((prev) => prev + " " + e.results[0][0].transcript);
    };
  };

  return (
    <div className="app">

      {/* SIDEBAR */}
      <div className="sidebar">
        <div className="logo">Nexus<span>AI</span></div>

        <button className="new-chat" onClick={() => {
          setMessages([]);
          setActiveChatId(null);
        }}>
          ＋ New Chat
        </button>

        <input
          className="search-box"
          placeholder="Search chats..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="history">
          {filteredChats.map((chat) => (
            <div key={chat.id} className="history-row">
              <button
                className={`history-item ${
                  activeChatId === chat.id ? "active" : ""
                }`}
                onClick={() => {
                  setMessages(chat.messages);
                  setActiveChatId(chat.id);
                }}
              >
                💬 {chat.title}
              </button>

              <span
                className="delete-btn"
                onClick={() => {
                  const updated = chats.filter((c) => c.id !== chat.id);
                  setChats(updated);
                  localStorage.setItem("chats", JSON.stringify(updated));
                }}
              >
                🗑
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* MAIN */}
      <div className="main">

        <div className="topbar">
          <div>Model: Nexus-4 Turbo</div>
          <div className="topbar-profile">
            {getInitial(user.name)}
          </div>
        </div>

        <div className="messages">
          {messages.length === 0 && (
            <div className="welcome">
              <h1>👋 What can I help with?</h1>
            </div>
          )}

          {messages.map((msg, i) => (
            <div key={i} className={`msg ${msg.role}`}>
              <div className="avatar">
                {msg.role === "user" ? getInitial(user.name) : "✦"}
              </div>

              <div className="bubble">
                {msg.content}

                {msg.role === "assistant" && (
                  <span
                    className="copy-btn"
                    onClick={() => copyText(msg.content)}
                  >
                    📋
                  </span>
                )}
              </div>
            </div>
          ))}

          {/* 🔥 Typing indicator */}
          {loading && (
            <div className="msg assistant">
              <div className="avatar">✦</div>
              <div className="bubble typing">Typing...</div>
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* INPUT */}
        <div className="input-container">
          <div className="input-box">
            <textarea
              ref={textareaRef}
              value={input}
              rows="1"
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask NexusAI..."
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  sendMessage();
                }
              }}
            />

            <button className="mic-btn" onClick={handleVoice}>🎤</button>

            <button onClick={sendMessage} disabled={loading}>
              {loading ? "..." : "➤"}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}