import React, { useState, useRef, useEffect } from 'react';
import '../chat.css';

const Chat = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      text: "Hello! I'm your AI medical assistant powered by Gemini AI. I can help with medical advice, diet plans, and health guidance. How can I help you today?",
      time: 'Just now'
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Function to format markdown-style text for better display
  const formatMessage = (text) => {
    if (!text) return text;
    
    // Split text into lines and process each line
    const lines = text.split('\n');
    const formattedLines = lines.map((line, index) => {
      const trimmedLine = line.trim();
      
      // Handle headers
      if (trimmedLine.startsWith('## ')) {
        return <h2 key={index} style={{marginTop: '15px', marginBottom: '10px', color: '#4A90E2', fontSize: '18px', fontWeight: 'bold'}}>{trimmedLine.substring(3)}</h2>;
      }
      if (trimmedLine.startsWith('### ')) {
        return <h3 key={index} style={{marginTop: '12px', marginBottom: '8px', color: '#2E8B57', fontSize: '16px', fontWeight: 'bold'}}>{trimmedLine.substring(4)}</h3>;
      }
      
      // Handle bullet points
      if (trimmedLine.startsWith('• ') || trimmedLine.startsWith('- ')) {
        return <div key={index} style={{marginLeft: '20px', marginBottom: '5px', color: '#333'}}>• {trimmedLine.substring(2)}</div>;
      }
      
      // Handle numbered lists
      if (/^\d+\.\s/.test(trimmedLine)) {
        return <div key={index} style={{marginLeft: '20px', marginBottom: '5px', color: '#333'}}>{trimmedLine}</div>;
      }
      
      // Handle bold text
      if (trimmedLine.includes('**')) {
        const parts = trimmedLine.split('**');
        return (
          <div key={index} style={{marginBottom: '8px', color: '#333'}}>
            {parts.map((part, partIndex) => 
              partIndex % 2 === 1 ? <strong key={partIndex} style={{color: '#2E8B57'}}>{part}</strong> : part
            )}
          </div>
        );
      }
      
      // Handle empty lines
      if (trimmedLine === '') {
        return <div key={index} style={{height: '8px'}}></div>;
      }
      
      // Regular text
      return <div key={index} style={{marginBottom: '8px', color: '#333', lineHeight: '1.5'}}>{trimmedLine}</div>;
    });
    
    return formattedLines;
  };

  const sendMessage = async () => {
    if (inputValue.trim()) {
      const newMessage = {
        id: messages.length + 1,
        type: 'user',
        text: inputValue,
        time: 'Now'
      };
      setMessages([...messages, newMessage]);
      const userInput = inputValue;
      setInputValue('');
      
      // Show typing indicator
      const typingMessage = {
          id: messages.length + 2,
          type: 'bot',
        text: "AI Medical Assistant is typing...",
        time: 'Now',
        isTyping: true
      };
      setMessages(prev => [...prev, typingMessage]);
      
      try {
        // Call Gemini-powered medical chatbot API
        const response = await fetch('http://localhost:5001/api/chat', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            message: userInput
          })
        });
        
        const data = await response.json();
        console.log('Chat API Response:', data);
        
        // Remove typing indicator and add actual response
        setMessages(prev => {
          const filtered = prev.filter(msg => !msg.isTyping);
          const botResponse = {
            id: prev.length + 1,
            type: 'bot',
            text: data.response || "Sorry, I couldn't process your request. Please try again.",
            time: 'Now'
          };
          console.log('Adding bot response:', botResponse);
          return [...filtered, botResponse];
        });
      } catch (error) {
        console.error('Error calling GARUN.ai API:', error);
        // Remove typing indicator and add error response
        setMessages(prev => {
          const filtered = prev.filter(msg => !msg.isTyping);
          const errorResponse = {
            id: prev.length + 1,
            type: 'bot',
            text: "Sorry, I'm having trouble connecting to the AI service. Please make sure the Gemini chatbot backend is running on port 5001.",
          time: 'Now'
        };
          return [...filtered, errorResponse];
        });
      }
    }
  };

  const sendQuickMessage = (message) => {
    setInputValue(message);
    setTimeout(() => {
      sendMessage();
    }, 100);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      sendMessage();
    }
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    // Voice recording functionality would go here
  };

  return (
    <div className="chat-page">
      {/* Background Animation */}
      <div className="chat-background">
        <div className="floating-shape shape-1"></div>
        <div className="floating-shape shape-2"></div>
        <div className="floating-shape shape-3"></div>
      </div>

      <div className="chat-container">
        {/* Sidebar */}
        <div className="chat-sidebar">
          {/* New Chat Button */}
          <div className="sidebar-section">
            <button className="new-chat-btn">
              <i className="fas fa-plus"></i>
              New Chat
            </button>
          </div>

          {/* Chat History */}
          <div className="sidebar-section">
            <div className="sidebar-title">Recent Chats</div>
            <div className="chat-history">
              <div className="chat-item active">
                <div className="chat-item-name">Current Chat</div>
                <div className="chat-item-time">Now</div>
              </div>
              <div className="chat-item">
                <div className="chat-item-name">Health Questions</div>
                <div className="chat-item-time">2 hours ago</div>
              </div>
              <div className="chat-item">
                <div className="chat-item-name">Symptoms Analysis</div>
                <div className="chat-item-time">1 day ago</div>
              </div>
              <div className="chat-item">
                <div className="chat-item-name">Medication Advice</div>
                <div className="chat-item-time">3 days ago</div>
              </div>
            </div>
          </div>

          {/* Pro Button */}
          <div className="sidebar-section sidebar-bottom">
            <button className="pro-btn">
              <i className="fas fa-crown"></i>
              Go Pro
            </button>
          </div>
        </div>

        {/* Main Chat Area */}
        <div className="chat-main">
          {/* Chat Header */}
          <div className="chat-header">
            <div className="chat-header-info">
              <div className="bot-avatar">
                <i className="fas fa-robot"></i>
              </div>
              <div className="bot-info">
                <h2 className="bot-name">AI Medical Assistant</h2>
                <p className="bot-status">Powered by Gemini AI</p>
              </div>
            </div>
            <div className="chat-status">
              <div className="status-indicator"></div>
              <span className="status-text">Online</span>
            </div>
          </div>

          {/* Messages Area */}
          <div className="messages-container" id="messagesContainer">
            {messages.map((message) => (
              <div key={message.id} className={`message ${message.type}-message`}>
                <div className="message-avatar">
                  <i className={`fas ${message.type === 'bot' ? 'fa-robot' : 'fa-user'}`}></i>
                </div>
                <div className="message-content">
                  <div className="message-text">
                    {message.type === 'bot' ? formatMessage(message.text) : message.text}
                  </div>
                  <div className="message-time">{message.time}</div>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Actions */}
          <div className="quick-actions">
            <button className="quick-action-btn" onClick={() => sendQuickMessage('I have fatty liver, what should I eat?')}>
              <i className="fas fa-apple-alt"></i>
              Fatty Liver Diet
            </button>
            <button className="quick-action-btn" onClick={() => sendQuickMessage('Give me a diet plan for diabetes')}>
              <i className="fas fa-heart"></i>
              Diabetes Diet
            </button>
            <button className="quick-action-btn" onClick={() => sendQuickMessage('What foods should I avoid with high cholesterol?')}>
              <i className="fas fa-ban"></i>
              High Cholesterol
            </button>
            <button className="quick-action-btn" onClick={() => sendQuickMessage('I have anemia, give me diet plan')}>
              <i className="fas fa-tint"></i>
              Anemia Diet
            </button>
          </div>

          {/* Input Area */}
          <div className="chat-input-area">
            <div className="input-container">
              <button className="input-btn attachment-btn">
                <i className="fas fa-paperclip"></i>
              </button>
              
              <div className="input-wrapper">
                <input 
                  type="text" 
                  id="messageInput" 
                  placeholder="What are your queries..." 
                  maxLength="500"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                />
                <button className="input-btn emoji-btn">
                  <i className="fas fa-smile"></i>
                </button>
              </div>

              <button 
                className={`input-btn voice-btn ${isRecording ? 'recording' : ''}`} 
                id="voiceBtn"
                onClick={toggleRecording}
              >
                <i className="fas fa-microphone"></i>
              </button>

              <button className="send-btn" id="sendBtn" onClick={sendMessage}>
                <i className="fas fa-paper-plane"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chat;
