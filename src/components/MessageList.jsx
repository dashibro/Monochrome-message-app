import MessageBubble from './MessageBubble'
import { useTheme } from '../context/ThemeContext'

export default function MessageList({ messages, contact }) {
  const { theme } = useTheme()
  const showTyping =
    theme === 'dark' && contact?.online && contact?.id === 'erik'

  return (
    <div className="messages-container">
      <div className="date-separator">
        <span className="date-separator-text">Today</span>
      </div>
      <div className="messages-list">
        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}
      </div>
      {showTyping && (
        <p className="typing-indicator">{contact.name.split(' ')[0]} is typing...</p>
      )}
    </div>
  )
}
