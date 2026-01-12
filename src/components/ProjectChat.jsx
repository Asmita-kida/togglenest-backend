import React, { useState, useEffect, useRef } from "react";
import { io } from "socket.io-client";
import { FiSend, FiMessageSquare, FiX } from "react-icons/fi";
import axios from "axios";

const ProjectChat = ({ roomName, userId, userName, socket }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messageList, setMessageList] = useState([]);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () =>
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });

  // --- HELPER: Process messages to be safe for React ---
  const processMessage = (msg) => {
    return {
      ...msg,
      // Extract ID safely whether it's a string or a populated object
      senderId: typeof msg.senderId === 'object' ? msg.senderId._id : msg.senderId,
      // Extract Name safely
      senderName: typeof msg.senderId === 'object'
        ? (msg.senderId.name || "User")
        : (msg.senderName || "User"),
      // Force message to string
      message: String(msg.message || ""),
      time: msg.time || new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
  };

  useEffect(() => {
    if (!roomName || !userId) return;

    socket.emit("join_room", { roomName, userId });

    const messageHandler = (data) => {
      setMessageList((list) => [...list, processMessage(data)]);
    };

    socket.on("receive_message", messageHandler);
    return () => socket.off("receive_message", messageHandler);
  }, [roomName, userId]);

  useEffect(scrollToBottom, [messageList]);

  // Fetch previous messages 
  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/chat/${encodeURIComponent(roomName)}`)
      .then((res) => {
        const sanitized = (res.data || []).map(msg => processMessage(msg));
        setMessageList(sanitized);
      })
      .catch((err) => console.error("Chat Fetch Error:", err.message));
  }, [roomName]);

  const sendMessage = () => {
    if (!message.trim()) return;

    const currentUserId = localStorage.getItem("userId");
    const currentUserName = localStorage.getItem("userName") || "Guest";

    const socketMsg = {
      roomName,
      senderId: currentUserId,
      senderName: currentUserName,
      message,
    };

    socket.emit("send_message", socketMsg);
    setMessage("");

    if (currentUserId && currentUserId !== "guest") {
      axios
        .post(`http://localhost:5000/api/chat/${encodeURIComponent(roomName)}`, {
          senderId: currentUserId,
          message: message
        })
        .catch((err) => console.error("DB save error:", err.response?.data));
    }
  };

  return (
    <div style={{ position: "fixed", bottom: 20, right: 20, zIndex: 1000 }}>
      <button onClick={() => setIsOpen(!isOpen)} style={btnStyle}>
        {isOpen ? <FiX size={24} /> : <FiMessageSquare size={24} />}
      </button>

      {isOpen && (
        <div style={chatContainerStyle}>
          <div style={headerStyle}>Chat Room: {String(roomName)}</div>

          <div style={messageAreaStyle}>
            {messageList.map((msg, i) => {
              // Now we can safely compare IDs
              const isMe = String(msg.senderId) === String(userId);

              return (
                <div
                  key={i}
                  style={{
                    textAlign: isMe ? "right" : "left",
                    margin: "10px 0",
                  }}
                >
                  <div style={{ fontSize: "10px", color: "#666" }}>
                    {String(msg.senderName)} • {msg.time}
                  </div>
                  <div
                    style={{
                      display: "inline-block",
                      padding: "8px",
                      borderRadius: "8px",
                      backgroundColor: isMe ? "#2DD4BF" : "#eee",
                      color: isMe ? "white" : "black",
                      maxWidth: "80%",
                      wordBreak: "break-word"
                    }}
                  >
                    {String(msg.message)}
                  </div>
                </div>
              );
            })}
            <div ref={messagesEndRef} />
          </div>

          <div style={inputContainerStyle}>
            <input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              placeholder="Type a message..."
              style={{ flex: 1, border: "1px solid #ddd", padding: "8px", borderRadius: "4px" }}
            />
            <button onClick={sendMessage} style={sendBtnStyle}>
              <FiSend />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// --- Styles (Standardized) ---
const btnStyle = { width: 60, height: 60, borderRadius: "50%", background: "#2DD4BF", color: "white", border: "none", cursor: "pointer", boxShadow: "0 4px 10px rgba(0,0,0,0.2)" };
const chatContainerStyle = { position: "absolute", bottom: 80, right: 0, width: 320, height: 450, background: "white", border: "1px solid #ddd", borderRadius: 12, display: "flex", flexDirection: "column", boxShadow: "0 5px 15px rgba(0,0,0,0.2)" };
const headerStyle = { background: "#1E293B", color: "white", padding: 12, borderTopLeftRadius: 12, borderTopRightRadius: 12, fontWeight: "bold", fontSize: "0.9rem" };
const messageAreaStyle = { flex: 1, overflowY: "auto", padding: 10 };
const inputContainerStyle = { display: "flex", padding: 10, borderTop: "1px solid #eee" };
const sendBtnStyle = { marginLeft: 5, background: "#1E293B", color: "white", border: "none", padding: "8px 12px", borderRadius: "4px", cursor: "pointer" };

export default ProjectChat;