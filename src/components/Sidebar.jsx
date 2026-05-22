import React from 'react';
import { useChat } from '../context/ChatContext';
import { 
  Heart, 
  MessageCircle, 
  BookOpen, 
  Wind, 
  Phone,
  Sparkles,
  Smile
} from 'lucide-react';

const Sidebar = () => {
  const { activeTab, setActiveTab } = useChat();

  const menuItems = [
    { id: 'dashboard', name: '療癒控制中心', icon: Heart },
    { id: 'chat', name: '暖心客服樹洞', icon: MessageCircle },
    { id: 'journal', name: '每日心情日記', icon: BookOpen },
    { id: 'relaxation', name: '呼吸舒壓調節', icon: Wind },
    { id: 'hotlines', name: '溫暖諮詢熱線', icon: Phone },
  ];

  return (
    <aside className="sidebar glass-panel">
      {/* Brand Header */}
      <div className="brand-header">
        <div className="brand-box">
          <div className="brand-icon-box">
            <Sparkles className="brand-icon" style={{ width: '20px', height: '20px', color: '#D4795E' }} />
          </div>
          <div>
            <h1 className="brand-title font-title">
              心靈樹洞 <span className="brand-tag">精靈版</span>
            </h1>
            <p className="brand-subtitle">青少年暖心客棧</p>
          </div>
        </div>
      </div>

      {/* Navigation List */}
      <nav className="menu-list">
        <div className="menu-section-title">
          核心工作台
        </div>
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`menu-button ${isActive ? 'menu-active' : ''}`}
            >
              <Icon 
                style={{ 
                  width: '20px', 
                  height: '20px', 
                  color: isActive ? '#D4795E' : '#718096',
                  transition: 'color 0.3s ease'
                }} 
              />
              <span>{item.name}</span>
            </button>
          );
        })}
      </nav>

      {/* Bottom Quote Card */}
      <div className="energy-card-container">
        <div className="energy-card">
          <div className="energy-card-header">
            <span className="energy-card-dot" />
            <span className="energy-card-title">今日能量小卡</span>
          </div>
          <p className="energy-card-text">
            「不管今天如何，你來到這個世界，就已經是一件非常棒的事了 🌱。」
          </p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
