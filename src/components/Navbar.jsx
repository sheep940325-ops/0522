import React, { useState } from 'react';
import { useChat } from '../context/ChatContext';
import { Sparkles, Heart, X } from 'lucide-react';

const RANDOM_QUOTES = [
  "「你不需要做一個完美的人，只要做真實的自己就很美好了 🌸。」",
  "「累了的時候，就允許自己像一朵雲一樣，什麼都不做，只是靜靜地漂浮 ✨。」",
  "「眼淚是心靈的雨水，它洗刷過的天空，會迎來最溫柔的彩虹 🌈。」",
  "「別著急，每朵花都有它綻放的季節，此時此刻的你，已經在悄悄發芽了 🌱。」",
  "「這世界雖然有陰雨天，但請記得，樹洞精靈會永遠做你隨身攜帶的小太陽 ☀️。」",
  "「你真的很棒，今天也辛苦地走過來了。給自己倒杯溫水，對自己說聲：謝謝你，我很努力了 🧸。」",
  "「有些事情現在想不通也沒關係，先睡個好覺吧。明天的事情，交給明天的你去煩惱就可以了 🌙。」"
];

const Navbar = () => {
  const { currentMood } = useChat();
  const [showQuoteModal, setShowQuoteModal] = useState(false);
  const [currentQuote, setCurrentQuote] = useState('');

  const drawQuote = () => {
    const randomIndex = Math.floor(Math.random() * RANDOM_QUOTES.length);
    setCurrentQuote(RANDOM_QUOTES[randomIndex]);
    setShowQuoteModal(true);
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 5) return '深夜了，別忘了早點休息喔 🌙';
    if (hour < 11) return '早安！今天也是新的一天，給自己一個微笑吧 ☀️';
    if (hour < 14) return '午安！吃飽了嗎？記得稍微伸個懶腰歇息一下 🍵';
    if (hour < 18) return '下午好！辛苦了，再撐一下下，精靈為你加油 🌱';
    return '晚上好！忙碌了一天，來樹洞放鬆一下，聊聊天吧 ⭐️';
  };

  return (
    <>
      <header className="navbar glass-panel">
        {/* Left Side Greeting */}
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <div className="greeting-sticker">
            <span className="energy-card-dot" />
            <span>{getGreeting()}</span>
          </div>
        </div>

        {/* Right Side Info */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          {/* Mood sticker */}
          <div className="status-sticker">
            <span className="status-label">今日狀態：</span>
            <span className="status-value">{currentMood}</span>
          </div>

          {/* Random warm card button */}
          <button
            onClick={drawQuote}
            className="btn-primary"
            style={{ fontSize: '0.75rem', padding: '10px 16px' }}
          >
            <Sparkles style={{ width: '15px', height: '15px' }} />
            <span>抽取暖心卡片</span>
          </button>
        </div>
      </header>

      {/* Warm Quote Modal Overlay */}
      {showQuoteModal && (
        <div 
          className="animate-fade-in"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'rgba(0, 0, 0, 0.2)',
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)'
          }}
        >
          <div 
            className="glass-panel animate-scale-in"
            style={{
              width: '420px',
              padding: '32px',
              borderRadius: '28px',
              border: '1px solid rgba(255, 255, 255, 0.7)',
              boxShadow: '0 20px 50px rgba(255, 179, 153, 0.15)',
              position: 'relative',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              boxSizing: 'border-box'
            }}
          >
            {/* Close Button */}
            <button 
              onClick={() => setShowQuoteModal(false)}
              style={{
                position: 'absolute',
                top: '16px',
                right: '16px',
                border: 'none',
                background: 'transparent',
                padding: '6px',
                borderRadius: '50%',
                cursor: 'pointer',
                color: '#718096',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'background 0.2s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.6)'}
              onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
            >
              <X style={{ width: '18px', height: '18px' }} />
            </button>

            {/* Icon Banner */}
            <div 
              style={{
                width: '60px',
                height: '60px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #FFEADB 0%, #FEE7EB 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 10px rgba(255, 179, 153, 0.2)',
                marginBottom: '24px'
              }}
            >
              <Heart style={{ width: '28px', height: '28px', color: '#AC5E6C', fill: 'rgba(172, 94, 108, 0.1)' }} />
            </div>

            {/* Card Content */}
            <h3 className="font-title" style={{ fontSize: '1.1rem', fontWeight: '700', color: '#2D3748', margin: '0 0 12px 0', letterSpacing: '1px' }}>
              ✨ 精靈捎來的暖心祝福 ✨
            </h3>
            
            <div 
              style={{
                width: '100%',
                margin: '16px 0 24px 0',
                padding: '24px',
                borderRadius: '20px',
                background: 'rgba(255, 234, 219, 0.3)',
                border: '1px solid rgba(255, 179, 153, 0.15)',
                minHeight: '80px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxSizing: 'border-box'
              }}
            >
              <p style={{ fontSize: '0.92rem', color: '#2D3748', lineHeight: '1.8', fontStyle: 'italic', margin: 0, fontWeight: '300' }}>
                {currentQuote}
              </p>
            </div>

            <p style={{ fontSize: '0.72rem', color: '#718096', margin: '0 0 24px 0', fontWeight: '300' }}>
              這是樹洞精靈今天為你特別挑選的話語，希望能帶給你一點力量與安慰。
            </p>

            <button
              onClick={() => setShowQuoteModal(false)}
              className="btn-primary"
              style={{ width: '100%', padding: '12px', borderRadius: '16px', display: 'flex', justifyContent: 'center' }}
            >
              心懷感激地收下 🧸
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
