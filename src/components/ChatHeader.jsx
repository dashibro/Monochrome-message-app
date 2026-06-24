import { BackIcon, VideoIcon, PhoneIcon, MoreIcon } from './Icons'

export default function ChatHeader({ contact, onBack }) {
  if (!contact) return null

  return (
    <header className="chat-header">
      <div className="chat-header-left">
        {onBack && (
          <button className="back-btn" onClick={onBack} aria-label="Back to contacts">
            <BackIcon />
          </button>
        )}
        {contact.avatar ? (
          <img src={contact.avatar} alt="" className="avatar" />
        ) : (
          <div className="avatar">{contact.initials}</div>
        )}
        <div>
          <div className="chat-contact-name">{contact.name}</div>
          <div className="chat-status">
            <span className="status-dot" />
            {contact.online ? 'Online' : 'Offline'}
          </div>
        </div>
      </div>
      <div className="chat-actions">
        <button className="icon-btn chat-action-desktop" aria-label="Video call">
          <VideoIcon />
        </button>
        <button className="icon-btn chat-action-desktop" aria-label="Phone call">
          <PhoneIcon />
        </button>
        <button className="icon-btn" aria-label="More options">
          <MoreIcon />
        </button>
      </div>
    </header>
  )
}
