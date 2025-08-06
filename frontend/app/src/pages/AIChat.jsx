import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import gsap from "gsap";
import "../css/Aichat.css";

const AIChat = () => {
  const [message, setMessage] = useState("");
  const [chatHistory, setChatHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);

  // ✅ GSAP Animation on mount
  useEffect(() => {
    gsap.from(".ai-chat-container", { opacity: 0, y: 50, duration: 1, ease: "power3.out" });
  }, []);

  // ✅ Auto-scroll to latest message
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory, loading]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!message.trim()) return alert("Please enter a message!");

    try {
      setLoading(true);
      const token = localStorage.getItem("token");

      const res = await axios.post(
        "http://localhost:5000/api/ai/chat",
        { message },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // ✅ Update chat history
      setChatHistory((prev) => [...prev, { question: message, answer: res.data.reply }]);
      setMessage(""); // Clear input
    } catch (err) {
      console.error("Chat Error:", err.response?.data || err.message);
      alert(err.response?.data?.error || "AI chat failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div className="ai-chat-page">
      <motion.div
        className="ai-chat-container"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 120, duration: 0.8 }}
      >
        <h2>🤖 AI Chat</h2>

        {/* Chat Form */}
        <form onSubmit={handleSubmit} className="ai-chat-form">
          <motion.input
            type="text"
            placeholder="Ask something..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            whileFocus={{ scale: 1.05 }}
          />
          <motion.button type="submit" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            Send
          </motion.button>
        </form>

        {loading && <p className="ai-chat-loading">⏳ Thinking...</p>}

        {/* Chat History */}
        <div className="ai-chat-response">
          {chatHistory.map((chat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <p className="user-message"><strong>🧑 You:</strong> {chat.question}</p>
              <p className="ai-message"><strong>🤖 AI:</strong> {chat.answer}</p>
              <hr />
            </motion.div>
          ))}
          <div ref={chatEndRef} />
        </div>
      </motion.div>
    </motion.div>
  );
};

export default AIChat;
