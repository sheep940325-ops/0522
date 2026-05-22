import React, { useState, useRef, useEffect } from 'react';
import { useChat } from '../context/ChatContext';
import { Send, Trash2, Smile, Sparkles } from 'lucide-react';

const QUICK_TAGS = [
  { text: "我考試考砸了，好沮喪...", mood: "📝 壓力" },
  { text: "今天被朋友冷落，心裡空空的...", mood: "🍂 孤單" },
  { text: "好累喔，想來點溫柔的安慰 ☕", mood: "🧸 疲憊" },
  { text: "跟爸媽大吵了一架，好委屈 💔", mood: "🏠 難受" },
  { text: "今天過得很棒！想分享喜悅 🍀", mood: "☀️ 快樂" },
  { text: "沒事，只想找人說說悄悄話 🌸", mood: "🌱 平靜" }
];

const EMOJIS = ["🌱", "🌸", "❤️", "🧸", "🥺", "✨", "🌈", "☕", "☀️", "🍀", "💔", "🌙"];

const ChatRoom = () => {
  const { messages, isTyping, sendMessage, clearHistory, setCurrentMood } = useChat();
  const [inputText, setInputText] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = (e) => {
    e?.preventDefault();
    if (!inputText.trim()) return;
    sendMessage(inputText);
    setInputText('');
    setShowEmojiPicker(false);
  };

  const handleTagClick = (tagText, mood) => {
    sendMessage(tagText);
    setCurrentMood(mood);
  };

  const handleEmojiClick = (emoji) => {
    setInputText(prev => prev + emoji);
  };

  return (
    <div className="content-container" style={{ padding: '16px 24px 16px 24px' }}>
      <div className="glass-card chatroom-container">
        
        {/* Chat Room Header */}
        <div className="chat-header">
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <div className="chat-header-avatar">
              🌱
              <span className="chat-header-status" />
            </div>
            <div className="chat-header-info">
              <h2 className="chat-header-title">
                樹洞精靈 <span className="chat-header-badge">暖心客服</span>
              </h2>
              <p className="chat-header-subtitle">
                不限時、不批判，溫柔傾聽著你的一切...
              </p>
            </div>
          </div>

          {/* Clear History Button */}
          <button
            onClick={clearHistory}
            title="清空樹洞對話紀錄"
            className="chat-clear-btn"
          >
            <Trash2 style={{ width: '16px', height: '16px' }} />
          </button>
        </div>

        {/* Message List Area */}
        <div className="chat-messages-box">
          {messages.map((msg) => {
            const isBot = msg.sender === 'bot';
            return (
              <div
                key={msg.id}
                className={`chat-message-row ${isBot ? 'row-bot' : 'row-user'} message-appear`}
              >
                <div className="message-card">
                  {/* Bot Avatar */}
                  {isBot && (
                    <div className="message-avatar">
                      🌱
                    </div>
                  )}

                  {/* Message Bubble */}
                  <div className="message-content-wrapper">
                    <div className={`message-bubble ${isBot ? 'bubble-bot' : 'bubble-user'}`}>
                      {msg.text}
                    </div>
                    
                    {/* Timestamp */}
                    <span className="message-time">
                      {msg.timestamp}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Typing Indicator */}
          {isTyping && (
            <div className="chat-message-row row-bot message-appear">
              <div className="message-card">
                <div className="message-avatar">
                  🌱
                </div>
                <div className="message-content-wrapper">
                  <div className="message-bubble bubble-bot" style={{ display: 'flex', alignItems: 'center', gap: '6px', height: '38px', boxSizing: 'border-box', padding: '10px 16px' }}>
                    <span className="typing-dot" />
                    <span className="typing-dot" />
                    <span className="typing-dot" />
                  </div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Reply Tags (Horizontal Scrollable) */}
        <div className="quick-tags-section">
          <div className="quick-tags-header">
            <Sparkles style={{ width: '14px', height: '14px', color: '#D4795E' }} />
            <span className="quick-tags-title">
              試著用快捷標籤說出當下感受：
            </span>
          </div>
          <div className="quick-tags-scroll">
            {QUICK_TAGS.map((tag, idx) => (
              <button
                key={idx}
                onClick={() => handleTagClick(tag.text, tag.mood)}
                className="quick-tag-btn"
              >
                {tag.text}
              </button>
            ))}
          </div>
        </div>

        {/* Input Message Area */}
        <form onSubmit={handleSend} className="chat-input-area">
          {/* Emoji Selector Button */}
          <div style={{ position: 'relative' }}>
            <button
              type="button"
              onClick={() => setShowEmojiPicker(!showEmojiPicker)}
              className={`emoji-trigger ${showEmojiPicker ? 'emoji-trigger-active' : ''}`}
            >
              <Smile style={{ width: '20px', height: '20px' }} />
            </button>

            {/* Emoji Dropdown */}
            {showEmojiPicker && (
              <div className="glass-panel emoji-picker-modal border-white animate-scale-in">
                {EMOJIS.map((emoji) => (
                  <button
                    key={emoji}
                    type="button"
                    onClick={() => handleEmojiClick(emoji)}
                    className="emoji-btn"
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Chat Text Input */}
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="把你的煩惱、心事都寫在這裡吧..."
            className="chat-input"
          />

          {/* Send Button */}
          <button
            type="submit"
            disabled={!inputText.trim()}
            className="chat-send-btn"
          >
            <Send style={{ width: '16px', height: '16px' }} />
          </button>
        </form>

      </div>
    </div>
  );
};

export default ChatRoom;
