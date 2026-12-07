// src/components/AIChat.jsx
import React, { useState, useRef, useEffect } from "react";
import { chatWithAI } from "../utils/api";

const SUGGESTIONS = [
  "What should I focus on today?",
  "Which tasks can I do quickly?",
  "Help me prioritize my work",
  "Give me a motivational boost",
];

export default function AIChat({ tasks, onNotify }) {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hi! I'm your AI productivity assistant. I can see your tasks and help you plan, prioritize, or stay motivated. What do you need?",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = async (text) => {
    const userMsg = text || input.trim();
    if (!userMsg) return;
    setInput("");
    setMessages((prev) => [...prev, { role: "user", text: userMsg }]);
    setLoading(true);
    try {
      const reply = await chatWithAI(userMsg, tasks);
      setMessages((prev) => [...prev, { role: "assistant", text: reply }]);
      onNotify?.("AI chat responded successfully.");
    } catch (err) {
      console.error("Chat send error:", err);
      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: "Sorry, I couldn't connect. Make sure your backend server is running." },
      ]);
      onNotify?.("AI chat failed. Check your backend.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius-lg)",
        display: "flex",
        flexDirection: "column",
        height: "100%",
        overflow: "hidden",
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: "16px 18px",
          borderBottom: "1px solid var(--border)",
          display: "flex",
          alignItems: "center",
          gap: "10px",
          background: "rgba(124,106,255,0.06)",
        }}
      >
        <div
          style={{
            width: "32px",
            height: "32px",
            borderRadius: "10px",
            background: "linear-gradient(135deg, #7c6aff, #a855f7)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "16px",
            boxShadow: "0 2px 12px rgba(124,106,255,0.4)",
          }}
        >
          ✦
        </div>
        <div>
          <div style={{ fontSize: "14px", fontWeight: 600, color: "var(--text-primary)" }}>
            AI Assistant
          </div>
          <div style={{ fontSize: "11px", color: "var(--accent-green)" }}>● Online</div>
        </div>
      </div>

      {/* Messages */}
      <div
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "14px",
          display: "flex",
          flexDirection: "column",
          gap: "10px",
        }}
      >
        {messages.map((msg, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              justifyContent: msg.role === "user" ? "flex-end" : "flex-start",
              animation: "fadeInUp 0.2s ease",
            }}
          >
            <div
              style={{
                maxWidth: "85%",
                padding: "10px 14px",
                borderRadius: msg.role === "user" ? "14px 14px 4px 14px" : "14px 14px 14px 4px",
                background:
                  msg.role === "user"
                    ? "linear-gradient(135deg, #7c6aff, #a855f7)"
                    : "rgba(255,255,255,0.06)",
                border: msg.role === "assistant" ? "1px solid var(--border)" : "none",
                fontSize: "13px",
                color: "var(--text-primary)",
                lineHeight: 1.6,
                whiteSpace: "pre-wrap",
              }}
            >
              {msg.text}
            </div>
          </div>
        ))}

        {loading && (
          <div style={{ display: "flex", justifyContent: "flex-start" }}>
            <div
              style={{
                padding: "10px 14px",
                borderRadius: "14px 14px 14px 4px",
                background: "rgba(255,255,255,0.06)",
                border: "1px solid var(--border)",
                fontSize: "13px",
                color: "var(--text-muted)",
                display: "flex",
                gap: "4px",
                alignItems: "center",
              }}
            >
              <TypingDot delay="0s" />
              <TypingDot delay="0.2s" />
              <TypingDot delay="0.4s" />
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      {/* Suggestions */}
      <div
        style={{
          padding: "8px 12px",
          display: "flex",
          gap: "6px",
          flexWrap: "wrap",
          borderTop: "1px solid var(--border)",
        }}
      >
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            onClick={() => send(s)}
            disabled={loading}
            style={{
              background: "rgba(124,106,255,0.1)",
              border: "1px solid rgba(124,106,255,0.2)",
              borderRadius: "20px",
              padding: "4px 10px",
              fontSize: "11px",
              color: "var(--accent-primary)",
              cursor: "pointer",
              fontFamily: "var(--font-body)",
              transition: "background 0.15s",
            }}
          >
            {s}
          </button>
        ))}
      </div>

      {/* Input */}
      <div
        style={{
          padding: "10px 12px",
          borderTop: "1px solid var(--border)",
          display: "flex",
          gap: "8px",
        }}
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && (e.preventDefault(), send())}
          placeholder="Ask the AI…"
          disabled={loading}
          style={{
            flex: 1,
            background: "rgba(255,255,255,0.05)",
            border: "1px solid var(--border)",
            borderRadius: "var(--radius-sm)",
            outline: "none",
            color: "var(--text-primary)",
            fontSize: "13px",
            fontFamily: "var(--font-body)",
            padding: "9px 12px",
          }}
        />
        <button
          onClick={() => send()}
          disabled={!input.trim() || loading}
          style={{
            background: "linear-gradient(135deg, #7c6aff, #a855f7)",
            border: "none",
            borderRadius: "var(--radius-sm)",
            color: "#fff",
            width: "36px",
            height: "36px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: input.trim() && !loading ? "pointer" : "not-allowed",
            opacity: input.trim() && !loading ? 1 : 0.5,
            fontSize: "14px",
          }}
        >
          ➤
        </button>
      </div>
    </div>
  );
}

function TypingDot({ delay }) {
  return (
    <span
      style={{
        width: "6px",
        height: "6px",
        borderRadius: "50%",
        background: "var(--text-muted)",
        display: "inline-block",
        animation: `pulse-glow 1.2s ease-in-out ${delay} infinite`,
      }}
    />
  );
}
