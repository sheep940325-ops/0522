import React, { createContext, useContext, useState, useEffect } from 'react';

const ChatContext = createContext();

const DEFAULT_MESSAGES = [
  {
    id: 'welcome',
    sender: 'bot',
    text: '嗨！我是樹洞精靈 🌱。這裡是一個完全屬於你的安全角落。\n不論你今天過得怎麼樣、心裡有什麼煩惱，或者是單純想找人聊聊，都可以隨時跟我說喔。我會一直溫暖地陪著你。❤️',
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  }
];

const HEALING_RESPONSES = {
  exam: [
    "辛苦了(抱抱)... 我能感受到你現在沉重的壓力。成績和考試只是一時的，它們絕對無法定義你的全部價值喔！",
    "模擬考或考試考砸了真的會讓人很沮喪。先別責怪自己，你已經很努力了。要不要喝杯熱水，或者到我們的「呼吸放鬆區」做個深呼吸呢？我會一直陪著你。",
    "讀書累了就停下來歇一歇吧。你的身心健康比任何分數都還要珍貴。精靈會一直在這聽你訴說喔 🌱。"
  ],
  tired: [
    "今天一定過得不容易吧？累了就好好休息，這是身心在提醒你要愛護自己囉。可以閉上眼睛休息一下，或者寫寫「心情日記」把疲憊釋放出來。",
    "抱抱你，辛苦了。今晚試著早點睡，給自己泡杯溫熱的牛奶。不論外面的世界多忙碌，在樹洞裡你可以完全放鬆，什麼都不用擔心喔 ☕。",
    "累的時候，就允許自己「什麼都不做」吧。這不是懶惰，而是溫柔的自我充電。精靈守護著你呢 ✨。"
  ],
  sad: [
    "想哭的話，就哭出來吧。眼淚是心靈的雨水，能幫我們洗去塵埃。我在這裡靜靜陪著你，你不是孤單一個人喔 🥺。",
    "聽到你這麼說，我真的好心疼。遇到挫折和沮喪是很正常的，這說明你非常在乎。你可以把所有的不開心都倒進樹洞，我幫你保密！",
    "伸出雙手給自己一個大大的擁抱。你已經做得很好了。如果覺得世界太冷，請記得這裡永遠有一盞溫暖的小燈為你亮著 🌸。"
  ],
  lonely: [
    "孤單的感覺就像置身於迷霧中，但請記得，樹洞精靈會一直站在你身邊。你隨時都可以呼喚我，我會立刻出現喔 🌱。",
    "有時候覺得「沒人懂我」真的會很寂寞。但在這裡，你可以做最真實的自己，不用迎合任何人。你的聲音，我都有認真聽進心底。",
    "送你一顆溫暖的小星星 ⭐️。雖然我們隔著螢幕，但這份關懷是真的。你絕對是一個值得被好好珍惜與疼愛的孩子。"
  ],
  family: [
    "跟家人吵架或溝通困難真的會讓人很受傷。家有時是溫暖的，但有時也會帶來壓力。你的委屈和難過，我完全能理解 💔。",
    "溝通是一件很難的課題，特別是和最親近的人。如果覺得委屈，先在樹洞裡吐吐苦水吧。不論如何，精靈都支持你、站在你這邊喔。",
    "辛苦了。如果家裡的氛圍太沉重，就先來樹洞這個「心靈秘密基地」躲雨吧。深呼吸，讓自己先平靜下來，好嗎？"
  ],
  happy: [
    "哇！真的太棒了！聽到你分享這麼開心的事，精靈的心情也跟著亮了起來！🎉 恭喜你！",
    "太讚了！一定要好好記錄下這個美妙的瞬間，這可是你生活中的溫暖陽光喔 ☀️！要不要在「心情日記」裡寫下這份喜悅呢？",
    "哈哈，太為你高興了！感謝你把這份快樂帶到樹洞來，讓我們一起慶祝這個美好的時刻吧 🥳✨！"
  ],
  generic: [
    "謝謝你願意跟我說這麼多... (摸摸頭) 聽起來這對你來說很不輕易，你可以再多分享一些嗎？我一直都在聽喔。",
    "我一直在這裡聽喔。不管世界多麼嘈雜，這個樹洞永遠是你可以卸下防備、安心傾訴的溫暖角落 🌱。",
    "聽你說著，我能感受到你的不容易。請記得，你的感受是非常重要的，不論是好的壞的，都值得被好好對待喔。",
    "今天辛苦啦！要不要試試左側的「呼吸放鬆」練習，和我一起吸氣、呼氣，把緊繃的肩膀放鬆下來呢？"
  ]
};

export const ChatProvider = ({ children }) => {
  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem('teen_chat_history');
    return saved ? JSON.parse(saved) : DEFAULT_MESSAGES;
  });
  const [isTyping, setIsTyping] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard'); // dashboard, chat, journal, relaxation, hotlines
  const [currentMood, setCurrentMood] = useState(() => {
    return localStorage.getItem('teen_current_mood') || '🌱 快樂';
  });

  useEffect(() => {
    localStorage.setItem('teen_chat_history', JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    localStorage.setItem('teen_current_mood', currentMood);
  }, [currentMood]);

  const clearHistory = () => {
    setMessages(DEFAULT_MESSAGES);
  };

  const getBotResponse = (userText) => {
    const text = userText.toLowerCase();
    
    // Keyword Analysis
    if (text.includes('壓力') || text.includes('考') || text.includes('成績') || text.includes('讀書') || text.includes('功課') || text.includes('課業')) {
      const list = HEALING_RESPONSES.exam;
      return list[Math.floor(Math.random() * list.length)];
    }
    if (text.includes('累') || text.includes('疲') || text.includes('睡') || text.includes('沒力') || text.includes('放鬆')) {
      const list = HEALING_RESPONSES.tired;
      return list[Math.floor(Math.random() * list.length)];
    }
    if (text.includes('難過') || text.includes('哭') || text.includes('沮喪') || text.includes('傷心') || text.includes('挫折') || text.includes('不爽') || text.includes('痛苦')) {
      const list = HEALING_RESPONSES.sad;
      return list[Math.floor(Math.random() * list.length)];
    }
    if (text.includes('孤單') || text.includes('寂寞') || text.includes('沒人懂') || text.includes('邊緣') || text.includes('朋友') || text.includes('排擠')) {
      const list = HEALING_RESPONSES.lonely;
      return list[Math.floor(Math.random() * list.length)];
    }
    if (text.includes('爸') || text.includes('媽') || text.includes('家人') || text.includes('家庭') || text.includes('吵架') || text.includes('父母')) {
      const list = HEALING_RESPONSES.family;
      return list[Math.floor(Math.random() * list.length)];
    }
    if (text.includes('開心') || text.includes('高興') || text.includes('棒') || text.includes('讚') || text.includes('爽') || text.includes('順利') || text.includes('快樂')) {
      const list = HEALING_RESPONSES.happy;
      return list[Math.floor(Math.random() * list.length)];
    }
    
    // Generic response
    const list = HEALING_RESPONSES.generic;
    return list[Math.floor(Math.random() * list.length)];
  };

  const sendMessage = (text) => {
    if (!text.trim()) return;

    const userMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages(prev => [...prev, userMessage]);
    setIsTyping(true);

    // Simulate natural response latency (1.2 to 2 seconds)
    const delay = 1200 + Math.random() * 800;
    setTimeout(() => {
      const botReplyText = getBotResponse(text);
      const botMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'bot',
        text: botReplyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, delay);
  };

  return (
    <ChatContext.Provider value={{
      messages,
      isTyping,
      sendMessage,
      clearHistory,
      activeTab,
      setActiveTab,
      currentMood,
      setCurrentMood
    }}>
      {children}
    </ChatContext.Provider>
  );
};

export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
};
