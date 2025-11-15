import React, { useState } from "react";
import MessageList from "./components/MessageList.js";
import MessageInput from "./components/MessageInput.js";
import "./styles/main.css";

function App() {
  const [messages, setMessages] = useState([]);

  const addMessage = (msg) => {
    if (!msg) return;
    setMessages([...messages, msg]);
  };

  return (
    <div className="chat-container">
      <h1>Мой Чат</h1>
      <MessageList messages={messages} />
      <MessageInput onSend={addMessage} />
    </div>
  );
}

export default App;
