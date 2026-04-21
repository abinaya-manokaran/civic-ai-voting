import React, { useState, useRef, useEffect } from "react";
import "./Chatbot.css";
import { CANDIDATES } from "./VotingSimulator";

const Chatbot = ({ results }) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I am CivicAI 🗳️ Ask me anything about voting.",
      isBot: true
    }
  ]);

  const [input, setInput] = useState("");
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // 🔥 FORCE SAFE READ (IMPORTANT FIX)
  const getSafeResults = () => {
    if (!results || typeof results !== "object") return {};
    return results;
  };

  const getBotReply = (text) => {
    const msg = text.toLowerCase();

    const safeResults = getSafeResults();
    const entries = Object.entries(safeResults);

    const totalVotes = entries.reduce((sum, [, v]) => sum + v, 0);

    const leader = entries.length
      ? entries.sort((a, b) => b[1] - a[1])[0]
      : null;

    // 👋 greeting
    if (msg.includes("hi") || msg.includes("hello")) {
      return "👋 Hello! Ask me about voting or results.";
    }

    // 🗳️ how to vote
    if (msg.includes("how do i vote")) {
      return "🗳️ Select a candidate → Click 'Cast Vote'.";
    }

    // 📊 FIXED LEADER LOGIC
    if (msg.includes("who is leading")) {
      if (!leader || totalVotes === 0) {
        return "📊 No votes yet.";
      }

      const [id, votes] = leader;
      
      const candidate = CANDIDATES.find(c => c.id === id);
      const name = candidate ? candidate.name : id;

      return `📊 ${name} is leading with ${votes} votes out of ${totalVotes}.`;
    }

    // 🗳️ total votes
    if (msg.includes("how many votes") || msg.includes("total votes")) {
      return `🗳️ Total votes cast so far: ${totalVotes}`;
    }

    // 📈 results
    if (msg.includes("results")) {
      return `📈 Live results: ${totalVotes} votes counted.`;
    }

    return "🤖 Ask: Who is leading? How many votes?";
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg = {
      id: Date.now(),
      text: input,
      isBot: false
    };

    setMessages((prev) => [...prev, userMsg]);

    const userText = input;
    setInput("");

    setTimeout(() => {
      const botMsg = {
        id: Date.now() + 1,
        text: getBotReply(userText),
        isBot: true
      };

      setMessages((prev) => [...prev, botMsg]);
    }, 300);
  };

  return (
    <div className="chatbot-container">

      <div className="chatbot-header">
        <h2>CivicAI Assistant</h2>
      </div>

      <div className="chatbot-messages">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`message-wrapper ${msg.isBot ? "bot" : "user"}`}
          >
            <div className="message-bubble">{msg.text}</div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div className="chatbot-input-area">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder="Ask about voting..."
          className="chatbot-input"
        />

        <button onClick={handleSend} className="chatbot-send-btn">
          ➤
        </button>
      </div>

    </div>
  );
};

export default Chatbot;