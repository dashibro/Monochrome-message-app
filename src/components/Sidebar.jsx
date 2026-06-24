import { SearchIcon, EditIcon } from './Icons'
import UserProfile from './UserProfile'

export default function Sidebar({
  contacts,
  activeContactId,
  onSelectContact,
  searchQuery,
  onSearchChange,
}) {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h1 className="sidebar-title">Messages</h1>
        <button className="new-message-btn" aria-label="New message">
          <EditIcon />
        </button>
      </div>

      <div className="search-box">
        <SearchIcon />
        <input
          type="text"
          placeholder="Search contacts..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <ul className="contact-list">
        {contacts.map((contact) => (
          <li key={contact.id}>
            <button
              className={`contact-item ${contact.id === activeContactId ? 'active' : ''}`}
              onClick={() => onSelectContact(contact.id)}
            >
              {contact.avatar ? (
                <img src={contact.avatar} alt="" className="avatar" />
              ) : (
                <div className="avatar">{contact.initials}</div>
              )}
              <div className="contact-info">
                <div className="contact-row">
                  <span className="contact-name">{contact.name}</span>
                  <span className="contact-time">{contact.time}</span>
                </div>
                <p className="contact-preview">{contact.lastMessage}</p>
              </div>
            </button>
          </li>
        ))}
      </ul>
      <UserProfile />
    </aside>
  )
}
