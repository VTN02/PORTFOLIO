import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaRobot, FaTimes, FaPaperPlane, FaMicrophone } from 'react-icons/fa';
import ReactMarkdown from 'react-markdown';
import heroLogo from '../assets/hero.png';
import './Chatbot.css';

const SUGGESTIONS = [
  "What are your technical skills?",
  "Tell me about your projects",
  "How can I contact you?",
  "What are you currently learning?"
];

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'model', text: "Hi! I'm Vithusan (VTN). Thanks for checking out my portfolio! How can I help you today?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const messagesEndRef = useRef(null);
  const chatbotRef = useRef(null);
  const inputRef = useRef(null);
  const finalTranscriptRef = useRef('');

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) scrollToBottom();
  }, [messages, isOpen, isLoading]);

  const recognitionRef = useRef(null);

  const toggleListening = () => {
    if (isListening) {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      setIsListening(false);
      setTimeout(() => inputRef.current?.focus(), 100);
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Your browser does not support voice input.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognitionRef.current = recognition;

    // Wait until the user finishes speaking before outputting text
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    // Store the text that was already in the input box
    finalTranscriptRef.current = input ? input + ' ' : '';

    recognition.onstart = () => setIsListening(true);

    recognition.onresult = (event) => {
      // Because interimResults is false, it will only fire once with the perfectly clean, final sentence.
      const finalTranscript = event.results[0][0].transcript;
      setInput(finalTranscriptRef.current + finalTranscript);
    };

    recognition.onerror = (event) => {
      console.error("Speech recognition error", event.error);
      setIsListening(false);
      setTimeout(() => inputRef.current?.focus(), 100);
    };

    recognition.onend = () => {
      setIsListening(false);
      setTimeout(() => inputRef.current?.focus(), 100);
    };

    recognition.start();
  };

  const sendMessage = async (userMessage) => {
    if (!userMessage.trim() || isLoading) return;

    setMessages((prev) => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      const conversation = [
        ...messages.slice(1).map((m) => ({
          role: m.role === 'model' ? 'assistant' : 'user',
          content: m.text,
        })),
        { role: 'user', content: userMessage },
      ];

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ messages: conversation }),
      });

      const data = await response.json();

      if (!response.ok || data.error) {
        setMessages((prev) => [
          ...prev,
          { role: 'model', text: `Error: ${data.error || 'Unable to get a response.'}` },
        ]);
      } else if (data.reply) {
        setMessages((prev) => [...prev, { role: 'model', text: data.reply }]);
      } else {
        setMessages((prev) => [...prev, { role: 'model', text: "Sorry, I couldn't understand that." }]);
      }
    } catch {
      setMessages((prev) => [...prev, { role: 'model', text: "Network error occurred." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    const msg = input.trim();
    setInput('');
    sendMessage(msg);
  };

  return (
    <>
      <motion.button
        className={`chatbot-toggle ${isOpen ? 'open' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle Chatbot"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.9 }}
      >
        {isOpen ? <FaTimes size={24} /> : <FaRobot size={28} />}
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              className="chatbot-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              ref={chatbotRef}
              className="chatbot-window glass-card"
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 50, scale: 0.9 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="chatbot-header">
                <div className="chatbot-header-info">
                  <img src="/hero.jpg" alt="VTN" className="chatbot-header-img" style={{ borderRadius: '50%', objectFit: 'cover' }} />
                  <div>
                    <h4>Vithusan V (VTN)</h4>
                    <span className="chatbot-status">Online</span>
                  </div>
                </div>
                <button
                  className="chatbot-close-btn"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close Chat"
                >
                  <FaTimes />
                </button>
              </div>

              <div className="chatbot-messages">
                {messages.map((msg, idx) => (
                  <motion.div
                    key={idx}
                    className={`chat-bubble-container ${msg.role}`}
                    initial={{ opacity: 0, y: 15, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {msg.role === 'model' && (
                      <img src="/hero.jpg" alt="VTN" className="chat-avatar" style={{ borderRadius: '50%', objectFit: 'cover' }} />
                    )}
                    <div className={`chat-bubble ${msg.role}`}>
                      {msg.role === 'model' ? (
                        <ReactMarkdown
                          components={{
                            a: ({ node, ...props }) => {
                              const handleClick = (e) => {
                                setIsOpen(false);
                                if (props.href && props.href.startsWith('#')) {
                                  e.preventDefault();
                                  setTimeout(() => {
                                    const element = document.querySelector(props.href);
                                    if (element) {
                                      element.scrollIntoView({ behavior: 'smooth' });
                                    }
                                  }, 300); // wait for modal closing animation
                                }
                              };
                              return <a {...props} onClick={handleClick} />;
                            }
                          }}
                        >
                          {msg.text}
                        </ReactMarkdown>
                      ) : (
                        msg.text
                      )}
                    </div>
                  </motion.div>
                ))}
                {isLoading && (
                  <motion.div
                    className="chat-bubble-container model"
                    initial={{ opacity: 0, y: 15, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <img src="/hero.jpg" alt="VTN" className="chat-avatar" style={{ borderRadius: '50%', objectFit: 'cover' }} />
                    <div className="chat-bubble model typing">
                      <span>.</span><span>.</span><span>.</span>
                    </div>
                  </motion.div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Suggestions */}
              {messages.length === 1 && !isLoading && (
                <motion.div
                  className="chatbot-suggestions"
                  variants={{
                    hidden: {},
                    show: { transition: { staggerChildren: 0.1, delayChildren: 0.4 } }
                  }}
                  initial="hidden"
                  animate="show"
                >
                  {SUGGESTIONS.map((sug, i) => (
                    <motion.button
                      key={i}
                      className="suggestion-btn glass-card"
                      onClick={() => sendMessage(sug)}
                      variants={{
                        hidden: { opacity: 0, y: 10 },
                        show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } }
                      }}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {sug}
                    </motion.button>
                  ))}
                </motion.div>
              )}

              <form className="chatbot-input-area" onSubmit={handleSend}>
                <button
                  type="button"
                  className={`mic-btn ${isListening ? 'listening' : ''}`}
                  onClick={toggleListening}
                  disabled={isLoading}
                  title="Use microphone"
                >
                  <FaMicrophone size={16} />
                </button>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={isListening ? "Listening..." : "Ask about my projects..."}
                  disabled={isLoading || isListening}
                />
                <button type="submit" disabled={!input.trim() || isLoading}>
                  <FaPaperPlane size={16} />
                </button>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
