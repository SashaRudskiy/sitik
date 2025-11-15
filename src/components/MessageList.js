import React from "react";

function MessageList({ messages }) {
  return (
    <div className="message-list">
      {messages.length === 0 ? (
        <p>Сообщения будут здесь</p>
      ) : (
        messages.map((msg, idx) => (
          <p key={idx} className="message">{msg}</p>
        ))
      )}
    </div>
  );
}

export default MessageList;
