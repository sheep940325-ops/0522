import React, { useState, useEffect } from 'react';
import { Wind, Play, Pause, RotateCcw, Heart, Compass, Eye } from 'lucide-react';

const BREATH_PHASES = {
  INHALE: { text: "吸氣... 💨", desc: "吸入空氣，感受溫暖的能量充盈你的胸腔...", glowClass: "glow-inhale", borderStyle: { borderColor: '#FDD7BF', transform: 'scale(1.25)' }, duration: 4 },
  HOLD: { text: "屏息... 🧸", desc: "停住呼吸，感受這一刻的靜止與安寧...", glowClass: "glow-hold", borderStyle: { borderColor: '#FCD34D', transform: 'scale(1.25)' }, duration: 2 },
  EXHALE: { text: "呼氣... 🍃", desc: "慢慢吐氣，釋放所有鬱積的壓力和疲憊...", glowClass: "glow-exhale", borderStyle: { borderColor: '#A7F3D0', transform: 'scale(0.92)' }, duration: 4 }
};

const THEMES = [
  { id: 'forest', name: '森林微風 🌱', inhale: '吸入芬多精與泥土的芳香', hold: '感受綠意在體內流淌', exhale: '呼出所有城市的嘈雜與煩憂' },
  { id: 'ocean', name: '溫柔海浪 🌊', inhale: '吸入溫暖濕潤的海風與海浪聲', hold: '感受海水的沉靜與包容', exhale: '讓海浪帶走你所有的不安和緊繃' },
  { id: 'starry', name: '寂靜星空 ⭐️', inhale: '吸入夜空的空靈與點點星光', hold: '感受星空籠罩的溫柔安全感', exhale: '將疲憊吐進宇宙，安心沉睡' }
];

const Relaxation = () => {
  const [isActive, setIsActive] = useState(false);
  const [phase, setPhase] = useState('INHALE'); // INHALE, HOLD, EXHALE
  const [timeLeft, setTimeLeft] = useState(4);
  const [cycles, setCycles] = useState(0);
  const [activeTheme, setActiveTheme] = useState('forest');

  const currentPhaseData = BREATH_PHASES[phase];
  const currentThemeData = THEMES.find(t => t.id === activeTheme);

  useEffect(() => {
    let timer = null;
    
    if (isActive) {
      timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            // Switch phase
            if (phase === 'INHALE') {
              setPhase('HOLD');
              return BREATH_PHASES.HOLD.duration;
            } else if (phase === 'HOLD') {
              setPhase('EXHALE');
              return BREATH_PHASES.EXHALE.duration;
            } else {
              setPhase('INHALE');
              setCycles(c => c + 1);
              return BREATH_PHASES.INHALE.duration;
            }
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(timer);
    }

    return () => clearInterval(timer);
  }, [isActive, phase]);

  const handleToggle = () => {
    setIsActive(!isActive);
  };

  const handleReset = () => {
    setIsActive(false);
    setPhase('INHALE');
    setTimeLeft(BREATH_PHASES.INHALE.duration);
    setCycles(0);
  };

  // Get active phase description based on chosen imagery theme
  const getThemeText = () => {
    if (phase === 'INHALE') return currentThemeData.inhale;
    if (phase === 'HOLD') return currentThemeData.hold;
    return currentThemeData.exhale;
  };

  return (
    <div className="content-container">
      <div className="relax-container">
        
        {/* Page Header */}
        <div className="relax-header">
          <div className="relax-header-left">
            <div className="relax-header-icon">
              <Wind style={{ width: '24px', height: '24px' }} />
            </div>
            <div>
              <h2 className="relax-header-title font-title">
                呼吸舒壓調節室
              </h2>
              <p className="relax-header-subtitle">
                跟著圓環膨脹與收縮的節奏，調整呼吸，安定紛亂的神經與心情。
              </p>
            </div>
          </div>

          {/* Counter sticker */}
          <div className="relax-counter-sticker">
            <Heart style={{ width: '14px', height: '14px', color: '#4C6F96', fill: 'rgba(76, 111, 150, 0.1)' }} />
            <span>已完成：{cycles} 次循環</span>
          </div>
        </div>

        <div className="relax-layout">
          {/* Left Column: Breathing Sphere Widget */}
          <div className="glass-card breath-sphere-box">
            
            {/* Animated pulsing background blur glowing aura */}
            <div className={`breath-sphere-bg-glow ${currentPhaseData.glowClass}`} />

            {/* Breathing Circle */}
            <div className="breath-sphere-wrapper">
              <div 
                className="breath-sphere-main"
                style={{
                  transition: `all ${currentPhaseData.duration}s ease-in-out`,
                  background: 'rgba(255, 255, 255, 0.75)',
                  ...currentPhaseData.borderStyle
                }}
              >
                <div style={{ textAlign: 'center' }}>
                  <span className="breath-text-title">
                    {currentPhaseData.text}
                  </span>
                  <span className="breath-text-timer">
                    {timeLeft} 秒
                  </span>
                </div>
              </div>
            </div>

            {/* Prompt Description */}
            <div className="breath-prompt-box">
              <p className="breath-prompt-text">
                {getThemeText()}
              </p>
            </div>
          </div>

          {/* Right Column: Theme selection & Controls */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* Controls Box */}
            <div className="glass-panel relax-sidebar-box">
              <h3 className="relax-sidebar-title">
                <Compass style={{ width: '15px', height: '15px', color: '#718096' }} /> 呼吸控制台
              </h3>
              
              <div className="relax-controls-row">
                <button
                  onClick={handleToggle}
                  className={`btn-relax-toggle ${isActive ? 'btn-toggle-pause' : 'btn-toggle-play'}`}
                >
                  {isActive ? (
                    <>
                      <Pause style={{ width: '16px', height: '16px', fill: 'currentColor' }} />
                      <span>暫停練習</span>
                    </>
                  ) : (
                    <>
                      <Play style={{ width: '16px', height: '16px', fill: 'currentColor' }} />
                      <span>開始練習</span>
                    </>
                  )}
                </button>

                <button
                  onClick={handleReset}
                  title="重新開始"
                  className="btn-relax-reset"
                >
                  <RotateCcw style={{ width: '16px', height: '16px' }} />
                </button>
              </div>
              
              {!isActive ? (
                <p className="relax-desc-tips">
                  點擊「開始練習」，圓環會以 4 秒吸氣、2 秒憋氣、4 秒呼氣的黃金舒壓節奏引導您。
                </p>
              ) : (
                <p className="relax-desc-tips" style={{ color: '#4C6F96', fontWeight: '500' }}>
                  慢下來... 感受氣息與心跳的和諧共振 ✨。
                </p>
              )}
            </div>

            {/* Imagery Theme Selection */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <h3 className="relax-sidebar-title" style={{ marginBottom: '4px' }}>
                <Eye style={{ width: '15px', height: '15px', color: '#718096' }} /> 選擇意境冥想主題
              </h3>
              
              <div className="theme-selector-list">
                {THEMES.map((theme) => {
                  const isSelected = activeTheme === theme.id;
                  return (
                    <button
                      key={theme.id}
                      onClick={() => setActiveTheme(theme.id)}
                      className={`theme-card-btn ${isSelected ? 'theme-active-card' : ''}`}
                    >
                      <span className="theme-card-title">
                        {theme.name}
                      </span>
                      <span className="theme-card-desc">
                        引導：{theme.inhale}...
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Relaxation;
