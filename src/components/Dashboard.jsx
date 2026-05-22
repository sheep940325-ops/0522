import React from 'react';
import { useChat } from '../context/ChatContext';
import { 
  Heart, 
  MessageCircle, 
  Wind, 
  BookOpen, 
  Phone,
  Sparkles,
  ArrowRight,
  Smile
} from 'lucide-react';

const Dashboard = () => {
  const { setActiveTab, currentMood } = useChat();

  return (
    <div className="content-container">
      <div className="dashboard-container">
        
        {/* Welcome Banner */}
        <div className="welcome-banner">
          <div className="welcome-banner-content">
            <div className="welcome-banner-badge">
              <Sparkles style={{ width: '13px', height: '13px' }} />
              <span>青少年的心靈避風港</span>
            </div>
            <h2 className="welcome-banner-title font-title">
              歡迎來到心靈樹洞，把這裡當成你的家吧 🏡
            </h2>
            <p className="welcome-banner-text">
              在這裡，不需要假裝堅強，不需要完美無瑕。精靈會一直在這傾聽你的苦樂，記錄你的心情，陪伴你吸氣、呼氣，度過每一個安靜的時刻。
            </p>
          </div>
          
          <button
            onClick={() => setActiveTab('chat')}
            className="btn-primary"
            style={{ padding: '14px 24px', borderRadius: '18px', flexShrink: 0 }}
          >
            <span>開始與精靈聊聊 💬</span>
            <ArrowRight style={{ width: '16px', height: '16px' }} />
          </button>
        </div>

        {/* Grid Layout of Control Center Widgets */}
        <div className="dashboard-grid">
          
          {/* Widget 1: Chatroom Gate */}
          <div className="glass-card widget-card card-amber">
            <div>
              <div className="widget-icon-box">
                <MessageCircle style={{ width: '24px', height: '24px', color: '#D4795E' }} />
              </div>
              <h3 className="widget-title font-title">暖心樹洞客服</h3>
              <p className="widget-desc">
                功課壓力大？和朋友吵架？或者只是感覺有點孤單？隨時點擊進來，樹洞精靈一直都在，提供你最溫柔、最安全的傾聽。
              </p>
            </div>
            <button
              onClick={() => setActiveTab('chat')}
              className="widget-link"
            >
              <span>打開聊聊對話框</span>
              <ArrowRight style={{ width: '15px', height: '15px' }} />
            </button>
          </div>

          {/* Widget 2: Mood Journal Sticker */}
          <div className="glass-card widget-card card-emerald">
            <div>
              <div className="widget-icon-box">
                <BookOpen style={{ width: '24px', height: '24px', color: '#5A7E54' }} />
              </div>
              <h3 className="widget-title font-title">每日心情日記</h3>
              <p className="widget-desc">
                你今天的心情貼紙是 <span style={{ fontWeight: '600' }}>{currentMood}</span>。
                寫心情日記是很好的自我沉澱，不論只是一句話、一個表情，都值得被記錄下來。
              </p>
            </div>
            <button
              onClick={() => setActiveTab('journal')}
              className="widget-link"
            >
              <span>去寫下今天的心情</span>
              <ArrowRight style={{ width: '15px', height: '15px' }} />
            </button>
          </div>

          {/* Widget 3: Quick Breathing Practice */}
          <div className="glass-card widget-card card-sky">
            <div>
              <div className="widget-icon-box">
                <Wind style={{ width: '24px', height: '24px', color: '#4C6F96' }} />
              </div>
              <h3 className="widget-title font-title">呼吸舒壓調節</h3>
              <p className="widget-desc">
                焦慮或緊張時，試試慢下來。點選進入我們的呼吸練習室，跟著平緩的動畫節奏深呼吸，迅速帶給大腦平靜與喜悅。
              </p>
            </div>
            <button
              onClick={() => setActiveTab('relaxation')}
              className="widget-link"
            >
              <span>開始呼吸冥想</span>
              <ArrowRight style={{ width: '15px', height: '15px' }} />
            </button>
          </div>

        </div>

        {/* Bottom Self-care Tip and Helpline Quick Card */}
        <div className="guide-row">
          {/* Daily Tip Widget */}
          <div className="glass-card guide-box" style={{ padding: '24px' }}>
            <div className="guide-icon-box">
              <Smile style={{ width: '24px', height: '24px', color: '#AC5E6C' }} />
            </div>
            <div>
              <h4 className="guide-title">🌱 青少年自我關懷指南</h4>
              <p className="guide-desc">
                當我們感到心浮氣躁或沮喪時，請試著完成這三件「微小但溫柔」的小事：
              </p>
              <ul className="guide-list">
                <li>給自己倒一杯溫熱的飲品，慢吞吞地喝完它。</li>
                <li>把雙手放在胸口，默默在心底說一句：「今天也辛苦了，謝謝你。」</li>
                <li>伸出雙手，做兩組簡單的擴胸運動，把鬱積在胸口的氣呼出來。</li>
              </ul>
            </div>
          </div>

          {/* Quick Hotline Card */}
          <div className="glass-card widget-card hotline-quick-card" style={{ padding: '24px' }}>
            <div style={{ display: 'flex', gap: '12px' }}>
              <div 
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '12px',
                  background: '#EBF3FC',
                  border: '1px solid rgba(76, 111, 150, 0.15)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}
              >
                <Phone style={{ width: '18px', height: '18px', color: '#4C6F96' }} />
              </div>
              <div>
                <h4 style={{ fontSize: '0.82rem', fontWeight: '700', color: '#2D3748', margin: 0 }}>溫暖援助熱線</h4>
                <p style={{ fontSize: '0.68rem', color: '#718096', margin: '4px 0 0 0', lineHeight: '1.4', fontWeight: '300' }}>
                  若你需要專業輔導老師的即時電話支持，我們整理了各大專線資源。
                </p>
              </div>
            </div>
            
            <button
              onClick={() => setActiveTab('hotlines')}
              className="quick-hotline-btn"
            >
              查看所有免費諮詢熱線
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
