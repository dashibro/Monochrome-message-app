import { useEffect, useMemo, useState } from 'react'
import Sidebar from './components/Sidebar'
import ChatHeader from './components/ChatHeader'
import MessageList from './components/MessageList'
import MessageInput from './components/MessageInput'
import ThemeToggle from './components/ThemeToggle'
import { contacts as initialContacts, conversations } from './data/mockData'

function useIsMobile(breakpoint = 768) {
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(`(max-width: ${breakpoint}px)`).matches,
  )

  useEffect(() => {
    const mq = window.matchMedia(`(max-width: ${breakpoint}px)`)
    const handler = (e) => setIsMobile(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [breakpoint])

  return isMobile
}

export default function App() {
  const [activeContactId, setActiveContactId] = useState('sarah')
  const [searchQuery, setSearchQuery] = useState('')
  const [messages, setMessages] = useState(conversations)
  const [mobileView, setMobileView] = useState('sidebar')
  const isMobile = useIsMobile()

  const filteredContacts = useMemo(() => {
    const query = searchQuery.toLowerCase().trim()
    if (!query) return initialContacts
    return initialContacts.filter(
      (c) =>
        c.name.toLowerCase().includes(query) ||
        c.lastMessage.toLowerCase().includes(query),
    )
  }, [searchQuery])

  const activeContact = initialContacts.find((c) => c.id === activeContactId)
  const activeMessages = messages[activeContactId] || { messages: [] }

  const handleSend = (text) => {
    const now = new Date()
    const time = now.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    })

    const newMessage = {
      id: Date.now(),
      type: 'outgoing',
      text,
      time,
    }

    setMessages((prev) => ({
      ...prev,
      [activeContactId]: {
        messages: [...(prev[activeContactId]?.messages || []), newMessage],
      },
    }))
  }

  const handleSelectContact = (id) => {
    setActiveContactId(id)
    if (isMobile) setMobileView('chat')
  }

  const handleBack = () => setMobileView('sidebar')

  return (
    <div className={`app${isMobile && mobileView === 'chat' ? ' show-chat' : ''}`}>
      <ThemeToggle />
      <Sidebar
        contacts={filteredContacts}
        activeContactId={activeContactId}
        onSelectContact={handleSelectContact}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />
      <main className="chat-area">
        <ChatHeader contact={activeContact} onBack={isMobile ? handleBack : undefined} />
        <MessageList
          messages={activeMessages.messages}
          contact={activeContact}
        />
        <MessageInput onSend={handleSend} />
      </main>
    </div>
  )
}
