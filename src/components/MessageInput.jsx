import { useState } from 'react'
import {
  SmileIcon,
  ImageIcon,
  AttachIcon,
  MicIcon,
  SendIcon,
  PlusIcon,
} from './Icons'
import { useTheme } from '../context/ThemeContext'

export default function MessageInput({ onSend }) {
  const [text, setText] = useState('')
  const { theme } = useTheme()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!text.trim()) return
    onSend(text.trim())
    setText('')
  }

  const placeholder =
    theme === 'dark' ? 'Write message...' : 'Enter message...'

  return (
    <div className="message-input-area">
      <form onSubmit={handleSubmit}>
        <div className="input-wrapper">
          <button
            type="button"
            className="input-attach-standalone"
            aria-label="Attach"
          >
            <AttachIcon />
          </button>
          <div className="input-box">
            <div className="input-icons-left input-icons-desktop">
              {theme === 'dark' ? (
                <button type="button" className="input-icon-btn" aria-label="Add">
                  <PlusIcon />
                </button>
              ) : (
                <>
                  <button type="button" className="input-icon-btn" aria-label="Emoji">
                    <SmileIcon />
                  </button>
                  <button type="button" className="input-icon-btn" aria-label="Image">
                    <ImageIcon />
                  </button>
                  <button type="button" className="input-icon-btn" aria-label="Attach">
                    <AttachIcon />
                  </button>
                </>
              )}
              {theme === 'dark' && (
                <button type="button" className="input-icon-btn" aria-label="Emoji">
                  <SmileIcon />
                </button>
              )}
            </div>
            <div className="input-icons-left input-icons-mobile">
              {theme === 'dark' ? (
                <button type="button" className="input-icon-btn" aria-label="Add">
                  <PlusIcon />
                </button>
              ) : (
                <button type="button" className="input-icon-btn" aria-label="Attach">
                  <AttachIcon />
                </button>
              )}
              {theme === 'dark' && (
                <button type="button" className="input-icon-btn" aria-label="Emoji">
                  <SmileIcon />
                </button>
              )}
            </div>
            <input
              type="text"
              placeholder={placeholder}
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
            <div className="input-icons-right">
              <button type="button" className="input-icon-btn" aria-label="Voice note">
                <MicIcon />
              </button>
              <button type="submit" className="send-btn" aria-label="Send">
                <SendIcon />
              </button>
            </div>
          </div>
        </div>
      </form>
      <div className="quick-actions">
        <button type="button" className="quick-action-btn">Attach Image</button>
        <button type="button" className="quick-action-btn">Voice Note</button>
        <button type="button" className="quick-action-btn">Emoji Picker</button>
      </div>
    </div>
  )
}
