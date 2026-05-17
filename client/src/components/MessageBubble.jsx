function MessageBubble({ role, text }) {
  return (
    <div
      style={{
        margin: "10px 0",
        padding: "10px",
        backgroundColor: "#f0f0f0",
        borderRadius: "6px"
      }}
    >
      <strong>{role}:</strong> {text}
    </div>
  )
}

export default MessageBubble
