import React, { useState, useRef, useEffect } from "react";
import { TbMessageChatbot } from "react-icons/tb";
import { RxCross2 } from "react-icons/rx";

export default function Assistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hello! 👋 I’m your Gym Assistant. Ask me anything!",
    },
  ]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef(null);

  // Auto-scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMessage]);

    try {
      const res = await fetch("https://gym-assistant-gwfm.onrender.com/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: input }),
      });

      const data = await res.json();
      const botMessage = { sender: "bot", text: data.answer };
      setMessages((prev) => [...prev, botMessage]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "⚠️ Error contacting server." },
      ]);
    }

    setInput("");
  };

  return (
    <div>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 bg-yellow-500 hover:bg-yellow-600 text-white p-4 sm:p-5 rounded-full shadow-lg"
      >
        <TbMessageChatbot size={24} />
      </button>

      {/* Chat Popup */}
      {isOpen && (
        <div
          className="
            fixed bottom-20 sm:bottom-20 right-1/2 sm:right-6 
            transform sm:translate-x-0 translate-x-1/2
            w-[95%] sm:w-80 
            bg-white shadow-xl rounded-xl overflow-hidden 
            border border-gray-200 flex flex-col
          "
        >
          {/* Header */}
          <div className="bg-yellow-500 text-white px-4 py-3 flex justify-between items-center">
            <h3 className="font-semibold">Gym Assistant</h3>
            <button onClick={() => setIsOpen(false)} className="text-lg">
              <RxCross2 />
            </button>
          </div>

          {/* Messages */}
          <div className="h-[60vh] sm:h-64 overflow-y-auto p-4 space-y-3">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${
                  msg.sender === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`px-3 py-2 rounded-lg max-w-[70%] ${
                    msg.sender === "user"
                      ? "bg-yellow-500 text-white"
                      : "bg-gray-200 text-gray-800"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form onSubmit={handleSend} className="flex border-t border-gray-200">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a message..."
              className="flex-1 px-3 py-2 outline-none text-sm sm:text-base"
            />
            <button
              type="submit"
              className="bg-yellow-500 text-white px-4 hover:bg-yellow-600"
            >
              ➤
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
