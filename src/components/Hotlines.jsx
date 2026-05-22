import React, { useState } from 'react';
import { Phone, Check, Copy, ShieldAlert, Sparkles } from 'lucide-react';

const RESOURCES = [
  {
    name: "兒福聯盟青少年專線 🧸",
    phone: "0800-00-1785",
    mnemonic: "「一起幫我」免付費專線",
    time: "每週一至週五 18:00 - 21:00",
    desc: "如果你在學校被排擠、功課壓力大，或跟爸媽吵架、戀愛遇到挫折，都有溫柔的大哥哥大姊姊聽你說心事，不打分數，只有滿滿的陪伴喔。",
    badge: "推薦青少年 🌟",
    badgeColor: "#C07F69",
    badgeBg: "#FFF5EC",
    badgeBorder: "rgba(255, 179, 153, 0.25)"
  },
  {
    name: "衛福部安心專線 🌱",
    phone: "1925",
    mnemonic: "諧音「依舊愛我」",
    time: "24 小時全天候服務",
    desc: "政府提供之免付費心理諮詢專線。不論是深夜感到無比的空虛、痛苦，或者情緒面臨崩潰邊緣，請隨時拿起電話，有人會用溫柔的聲音拉住你。",
    badge: "24小時全年無休 ⭐️",
    badgeColor: "#AC5E6C",
    badgeBg: "#FFF0F2",
    badgeBorder: "rgba(172, 94, 108, 0.2)"
  },
  {
    name: "張老師專線 🌸",
    phone: "1980",
    mnemonic: "諧音「依舊幫您」",
    time: "週一至週六 9:00-21:00 / 週日 9:00-17:00",
    desc: "張老師是華人地區最資深的輔導機構之一。擁有專業的心理輔導志工，專門聆聽青少年與社會大眾在成長路上的各種跌跌撞撞，陪伴你理清思緒。",
    badge: "深耕輔導機構 💼",
    badgeColor: "#5A7E54",
    badgeBg: "#E8F4E5",
    badgeBorder: "rgba(90, 126, 84, 0.2)"
  },
  {
    name: "生命線專線 ☕",
    phone: "1995",
    mnemonic: "諧音「要救救我」",
    time: "24 小時全天候服務",
    desc: "當世界彷彿只剩下你一個人，當沉重的陰影籠罩著你，生命線是黑夜中的一盞明燈。請給生命一個機會，讓溫柔的專業志工在電話那頭陪伴你。",
    badge: "危機救援專線 🚨",
    badgeColor: "#4C6F96",
    badgeBg: "#E8F0F8",
    badgeBorder: "rgba(76, 111, 150, 0.2)"
  }
];

const Hotlines = () => {
  const [copiedId, setCopiedId] = useState(null);

  const handleCopy = (phone, idx) => {
    navigator.clipboard.writeText(phone);
    setCopiedId(idx);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="content-container">
      <div className="hotline-container">
        
        {/* Page Header */}
        <div className="hotline-header">
          <div className="hotline-header-icon">
            <Phone style={{ width: '24px', height: '24px' }} />
          </div>
          <div>
            <h2 className="hotline-header-title font-title">
              溫暖諮詢熱線資源
            </h2>
            <p className="hotline-header-subtitle">
              親愛的，樹洞精靈會一直陪伴你。但當你需要更深入的心理諮商或在現實中尋求即時救助時，這些免費諮詢專線擁有專業輔導老師與志工，將無條件支持著你。
            </p>
          </div>
        </div>

        {/* Warning Box */}
        <div className="warning-alert-box">
          <ShieldAlert style={{ width: '20px', height: '20px', color: '#EF4444', flexShrink: 0, marginTop: '2px' }} />
          <div>
            <span className="warning-alert-title">重要安全提醒</span>
            <p className="warning-alert-desc">
              本聊天機器人為模擬 AI 客服傾聽系統，無法取代專業的醫療診斷與心理諮商。若您或您身邊的人正面臨立即的生命危險、暴力傷害或嚴重的心理危機，請直接撥打 110 (報案) 或 119 (消防救護)，或是撥打下方的 24 小時免費安心專線。您值得被安全地呵護。
            </p>
          </div>
        </div>

        {/* Grid of Resource Cards */}
        <div className="hotline-cards-grid">
          {RESOURCES.map((item, idx) => (
            <div key={idx} className="glass-card hotline-card">
              <div>
                {/* Header inside Card */}
                <div className="hotline-card-top-row">
                  <span 
                    className="hotline-card-badge"
                    style={{
                      color: item.badgeColor,
                      background: item.badgeBg,
                      borderColor: item.badgeBorder
                    }}
                  >
                    {item.badge}
                  </span>
                  <span className="hotline-card-time-sticker">{item.time}</span>
                </div>

                <h3 className="hotline-card-name">
                  {item.name}
                </h3>
                
                <div className="hotline-card-phone-row">
                  <span className="hotline-card-number">
                    {item.phone}
                  </span>
                  <span className="hotline-card-mnemonic">
                    ({item.mnemonic})
                  </span>
                </div>

                <p className="hotline-card-desc">
                  {item.desc}
                </p>
              </div>

              {/* Bottom buttons */}
              <div className="hotline-card-buttons">
                {/* Copy Number */}
                <button
                  onClick={() => handleCopy(item.phone, idx)}
                  className="btn-card-action btn-card-copy"
                >
                  {copiedId === idx ? (
                    <>
                      <Check style={{ width: '14px', height: '14px', color: '#10B981' }} />
                      <span style={{ color: '#10B981' }}>已複製號碼</span>
                    </>
                  ) : (
                    <>
                      <Copy style={{ width: '14px', height: '14px' }} />
                      <span>複製號碼</span>
                    </>
                  )}
                </button>

                {/* Dial button */}
                <a
                  href={`tel:${item.phone}`}
                  className="btn-card-action btn-card-dial"
                >
                  <Phone style={{ width: '14px', height: '14px' }} />
                  <span>撥打專線</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Extra comforting card */}
        <div className="hotline-footer-tip">
          <p className="energy-card-text" style={{ textAlign: 'center' }}>
            「勇敢，不是不害怕，而是即便身體在顫抖、心裡在惶恐，依然願意伸出雙手尋求幫助 ⭐️。」
          </p>
        </div>

      </div>
    </div>
  );
};

export default Hotlines;
