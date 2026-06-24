export default function MessageBubble({ message }) {
  return (
    <div className={`message-row ${message.type}`}>
      <div className="message-bubble-wrapper">
        <div className="message-bubble">
          {message.text && <p className="message-text">{message.text}</p>}
          {message.code && <pre className="message-code">{message.code}</pre>}
          {message.note && <p className="message-note">{message.note}</p>}
        </div>
        <div className="message-time">{message.time}</div>
      </div>
    </div>
  )
}
