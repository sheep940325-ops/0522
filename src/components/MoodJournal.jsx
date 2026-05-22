import React, { useState, useEffect } from 'react';
import { useChat } from '../context/ChatContext';
import { Sparkles, Calendar, BookOpen, Trash2, Award } from 'lucide-react';
import confetti from 'canvas-confetti';

const MOODS = [
  { emoji: "🌱", label: "快樂", class: "happy", borderClass: "card-bar-happy", color: "rgba(16, 185, 129, 0.15)", textTheme: "#10B981", tag: "🌱 快樂" },
  { emoji: "🌸", label: "平靜", class: "calm", borderClass: "card-bar-calm", color: "rgba(59, 130, 246, 0.15)", textTheme: "#3B82F6", tag: "🌸 平靜" },
  { emoji: "🧸", label: "疲憊", class: "tired", borderClass: "card-bar-tired", color: "rgba(245, 158, 11, 0.15)", textTheme: "#F59E0B", tag: "🧸 疲憊" },
  { emoji: "🥺", label: "難受", class: "sad", borderClass: "card-bar-sad", color: "rgba(236, 72, 153, 0.15)", textTheme: "#EC4899", tag: "🥺 難受" },
  { emoji: "⚡", label: "焦慮", class: "anxious", borderClass: "card-bar-anxious", color: "rgba(139, 92, 246, 0.15)", textTheme: "#8B5CF6", tag: "⚡ 焦慮" },
  { emoji: "💔", label: "生氣", class: "angry", borderClass: "card-bar-angry", color: "rgba(239, 68, 68, 0.15)", textTheme: "#EF4444", tag: "💔 生氣" }
];

const MoodJournal = () => {
  const { currentMood, setCurrentMood } = useChat();
  const [selectedMoodIdx, setSelectedMoodIdx] = useState(0);
  const [note, setNote] = useState('');
  const [journals, setJournals] = useState(() => {
    const saved = localStorage.getItem('teen_journals');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('teen_journals', JSON.stringify(journals));
  }, [journals]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!note.trim()) return;

    const moodObj = MOODS[selectedMoodIdx];
    setCurrentMood(moodObj.tag);

    const newJournal = {
      id: Date.now().toString(),
      mood: moodObj.emoji,
      moodLabel: moodObj.label,
      borderClass: moodObj.borderClass,
      note: note.trim(),
      date: new Date().toLocaleDateString('zh-TW', { month: '2-digit', day: '2-digit' }),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setJournals(prev => [newJournal, ...prev]);
    setNote('');

    // Trigger lovely therapeutic Confetti!
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#FFEADB', '#FFB399', '#E8F4E5', '#E8F0F8', '#FEE7EB', '#FEF6E1']
    });
  };

  const handleDelete = (id) => {
    setJournals(prev => prev.filter(j => j.id !== id));
  };

  return (
    <div className="content-container">
      <div className="journal-container">
        
        {/* Page Header */}
        <div className="journal-header">
          <div className="journal-header-icon">
            <BookOpen style={{ width: '24px', height: '24px' }} />
          </div>
          <div>
            <h2 className="journal-header-title font-title">
              每日心情記錄本
            </h2>
            <p className="journal-header-subtitle">
              用一個簡單的表情貼紙與幾句話，溫柔地對待自己每天發生的細微情緒。
            </p>
          </div>
        </div>

        <div className="journal-layout">
          {/* Left Column: Write Journal */}
          <div className="glass-card" style={{ padding: '24px', height: 'fit-content' }}>
            <h3 style={{ fontSize: '0.88rem', fontWeight: '700', color: '#2D3748', margin: '0 0 16px 0', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Sparkles style={{ width: '16px', height: '16px', color: '#10B981' }} /> 紀錄今天的心靈痕跡
            </h3>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {/* Mood selector list */}
              <div>
                <label className="journal-mood-label">
                  步驟 1：挑選一張符合當下狀態的「心情貼紙」
                </label>
                <div className="mood-sticker-grid">
                  {MOODS.map((m, idx) => {
                    const isSelected = selectedMoodIdx === idx;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setSelectedMoodIdx(idx)}
                        className={`mood-sticker-btn ${isSelected ? 'mood-active-sticker' : ''}`}
                        style={{
                          borderColor: isSelected ? m.textTheme : 'rgba(0,0,0,0.03)',
                          background: isSelected ? m.color : 'rgba(255, 255, 255, 0.4)'
                        }}
                      >
                        <span className="mood-sticker-emoji">{m.emoji}</span>
                        <span className="mood-sticker-name">{m.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Note text field */}
              <div>
                <label className="journal-mood-label">
                  步驟 2：對樹洞說說悄悄話（發生了什麼事？心情如何？）
                </label>
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="寫下今天的小發現、開心或是委屈的事吧...（例如：今天完成了模擬考，雖然有點累，但給自己買了珍奶，開心！）"
                  rows={4}
                  className="journal-textarea"
                />
              </div>

              {/* Submit btn */}
              <button
                type="submit"
                disabled={!note.trim()}
                className="btn-primary"
                style={{ padding: '14px', borderRadius: '18px', display: 'flex', justifyContent: 'center' }}
              >
                <Award style={{ width: '16px', height: '16px' }} />
                <span>送出心情日記，獲得精靈祝福 🎉</span>
              </button>
            </form>
          </div>

          {/* Right Column: Mood History List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h3 style={{ fontSize: '0.88rem', fontWeight: '700', color: '#2D3748', margin: '0', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Calendar style={{ width: '16px', height: '16px', color: '#718096' }} /> 心情軌跡檔案 ({journals.length})
            </h3>

            <div className="journal-history-list">
              {journals.length === 0 ? (
                <div className="journal-history-empty">
                  目前還沒有心情軌跡日記喔。<br />在左側寫下你的第一篇日記吧 🌱
                </div>
              ) : (
                journals.map((j) => (
                  <div 
                    key={j.id} 
                    className={`glass-card journal-history-card ${j.borderClass || 'card-bar-happy'}`}
                  >
                    <div className="journal-card-header">
                      <div className="journal-card-meta">
                        <span className="journal-card-emoji">{j.mood}</span>
                        <span className="journal-card-label">{j.moodLabel}</span>
                        <span className="journal-card-time">{j.date} {j.time}</span>
                      </div>

                      <button
                        onClick={() => handleDelete(j.id)}
                        className="journal-card-delete"
                      >
                        <Trash2 style={{ width: '14px', height: '14px' }} />
                      </button>
                    </div>
                    <p className="journal-card-text">
                      {j.note}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MoodJournal;
