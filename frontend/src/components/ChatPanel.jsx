import { useEffect, useRef, useState } from 'react'
import { api } from '../api'

export default function ChatPanel({ open, boutiqueId, boutiqueName, onClose }) {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [sending, setSending] = useState(false)
  const bodyRef = useRef(null)

  useEffect(() => {
    if (open && boutiqueId) {
      api.getChatHistory(boutiqueId).then(setMessages).catch(() => setMessages([]))
    }
  }, [open, boutiqueId])

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight
    }
  }, [messages])

  async function handleSend() {
    const text = input.trim()
    if (!text || sending) return
    setSending(true)
    setInput('')
    try {
      const updated = await api.sendChatMessage(boutiqueId, text)
      setMessages(updated)
    } finally {
      setSending(false)
    }
  }

  return (
    <div className={`overlay ${open ? 'open' : ''}`}>
      <div className="panel">
        <div className="panel-head">
          <h3>Chat with {boutiqueName || 'owner'}</h3>
          <button className="close-btn" onClick={onClose} aria-label="Close">×</button>
        </div>
        <div className="panel-body" ref={bodyRef}>
          {messages.map(m => (
            <div className={`chat-msg ${m.sender === 'me' ? 'me' : 'them'}`} key={m.id}>
              {m.text}
            </div>
          ))}
        </div>
        <div className="chat-input-row">
          <input
            type="text"
            placeholder="Type a message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') handleSend() }}
          />
          <button className="send-btn" onClick={handleSend} aria-label="Send">➤</button>
        </div>
      </div>
    </div>
  )
}
