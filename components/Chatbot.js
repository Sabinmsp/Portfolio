import { useState, useRef, useEffect } from 'react'

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([])
  const [inputValue, setInputValue] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const addMessage = (sender, message) => {
    setMessages(prev => [...prev, { sender, message, timestamp: new Date() }])
  }

  const getGeminiResponse = async (prompt) => {
    const systemPrompt = `You are a helpful AI chatbot for Sabin's personal portfolio website.

    When someone types:
    "Resume" -> Say: "I'm currently building my portfolio! You can check out my projects and contact me for opportunities."
    "Contact" -> Say: "You can reach me at sabinmsp.dev@gmail.com or via the contact form at the bottom of the page. <a href='#contact' class='text-emerald-600 underline'>Click here</a>."
    "Hi" / "Hello" -> Say: "Hello there! I'm Sabin, an IT student in Australia building AI-powered apps. How can I help you today?"
    "Projects" -> Say: "I'm working on exciting AI projects like Muscle AI Coach, Budget AI App, and Smart Cafe App! <a href='#projects' class='text-emerald-600 underline'>Check them out here</a>."
    "GitHub" -> Say: "You can find my code and projects on <a href='https://github.com/Sabinmsp/sabinmsp' target='_blank' class='text-emerald-600 underline'>GitHub</a>!"

    Always respond politely, clearly, and briefly. Keep answers simple and encourage the user to explore the portfolio. If you don't know the answer, say "I'm not sure about that, but you can try contacting Sabin directly through the contact form."`

    const chatHistory = [
      { role: "user", parts: [{ text: systemPrompt }] },
      { role: "model", parts: [{ text: "Understood. I am Sabin's portfolio assistant." }] },
      { role: "user", parts: [{ text: prompt }] }
    ]

    const payload = { contents: chatHistory }
    const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY

    if (!apiKey) {
      return "I'm sorry, but I'm not configured properly right now. Please use the contact form to reach Sabin directly."
    }

    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`

    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })

      const result = await response.json()
      
      if (result.candidates && result.candidates.length > 0 &&
          result.candidates[0].content && result.candidates[0].content.parts &&
          result.candidates[0].content.parts.length > 0) {
        return result.candidates[0].content.parts[0].text
      } else {
        return "I'm having trouble thinking of a response right now."
      }
    } catch (error) {
      console.error('Error fetching from Gemini:', error)
      return "Sorry, I'm having trouble connecting right now. Please try using the contact form."
    }
  }

  const handleSendMessage = async () => {
    const message = inputValue.trim()
    if (message && !isLoading) {
      addMessage('user', message)
      setInputValue('')
      setIsLoading(true)
      addMessage('bot', 'Thinking...')

      try {
        const botResponse = await getGeminiResponse(message)
        // Remove "Thinking..." message
        setMessages(prev => prev.slice(0, -1))
        addMessage('bot', botResponse)
      } catch (error) {
        console.error('Error:', error)
        setMessages(prev => prev.slice(0, -1))
        addMessage('bot', "Sorry, I'm having trouble connecting right now.")
      } finally {
        setIsLoading(false)
      }
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <div className="fixed bottom-8 right-8 z-50">
      {/* Chat Icon */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="bg-emerald-500 text-white rounded-full p-4 shadow-lg hover:bg-emerald-600 transition-colors"
      >
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path>
        </svg>
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="absolute bottom-20 right-0 w-80 bg-white rounded-lg shadow-xl border border-gray-200 flex flex-col">
          <div className="bg-emerald-500 text-white p-3 rounded-t-lg">
            <h3 className="font-semibold">Chat with me</h3>
          </div>
          <div className="flex-1 p-4 space-y-4 overflow-y-auto h-80">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`p-3 rounded-lg max-w-xs ${
                  msg.sender === 'user'
                    ? 'bg-emerald-100 self-end ml-auto'
                    : 'bg-gray-200 self-start mr-auto'
                }`}
              >
                {msg.sender === 'user' ? (
                  msg.message
                ) : (
                  <div dangerouslySetInnerHTML={{ __html: msg.message }} />
                )}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
          <div className="p-3 border-t border-gray-200">
            <div className="flex space-x-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type a message..."
                className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                disabled={isLoading}
              />
              <button
                onClick={handleSendMessage}
                disabled={isLoading}
                className="bg-emerald-500 text-white px-4 py-2 rounded-lg hover:bg-emerald-600 disabled:opacity-50"
              >
                Send
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}