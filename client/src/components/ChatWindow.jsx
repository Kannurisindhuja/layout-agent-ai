export default function ChatWindow({
  messages
}) {
  return (
    <div className="chat-window">

      {messages.length === 0 && (
        <p>No messages yet.</p>
      )}

      {messages.map((msg, index) => (
        <div
          key={index}
          className="message-row"
        >
          <div className="message-role">
            {msg.role}
          </div>

          <div
            className={`message-bubble ${
              msg.role === "user"
                ? "user-bubble"
                : "assistant-bubble"
            }`}
          >
            {msg.content}
          </div>
        </div>
      ))}
    </div>
  )
}