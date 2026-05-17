import { useState } from "react"

export default function ChatInput({
  onSend
}) {
  const [message, setMessage] =
    useState("")

  const handleSend = () => {
    if (!message.trim()) return

    onSend(message)

    setMessage("")
  }

  return (
    <div className="chat-input-container">
      <input
        className="chat-input"
        type="text"
        placeholder="Type your message..."
        value={message}
        onChange={(e) =>
          setMessage(e.target.value)
        }
      />

      <button
        className="send-button"
        onClick={handleSend}
      >
        Send
      </button>
    </div>
  )
}