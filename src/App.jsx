import React from 'react';
import { ChatProvider, useChat } from './context/ChatContext';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import ChatRoom from './components/ChatRoom';
import MoodJournal from './components/MoodJournal';
import Relaxation from './components/Relaxation';
import Hotlines from './components/Hotlines';

// Inner component to access the activeTab state from ChatProvider
const MainContent = () => {
  const { activeTab } = useChat();

  const renderActiveComponent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'chat':
        return <ChatRoom />;
      case 'journal':
        return <MoodJournal />;
      case 'relaxation':
        return <Relaxation />;
      case 'hotlines':
        return <Hotlines />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex-1 flex flex-col h-screen overflow-hidden">
      {/* Top Navigation Bar */}
      <Navbar />

      {/* Dynamic Content View Area */}
      <main className="flex-1 overflow-hidden flex flex-col">
        {renderActiveComponent()}
      </main>
    </div>
  );
};

function App() {
  return (
    <ChatProvider>
      {/* Root Layout Container */}
      <div className="flex w-screen h-screen overflow-hidden p-2 bg-gradient-to-tr from-[#FFF5EC] via-[#FFF0F5] to-[#EBF3FC]">
        {/* Left Navigation Sidebar */}
        <Sidebar />

        {/* Right Area (Navbar + Main Content) */}
        <MainContent />
      </div>
    </ChatProvider>
  );
}

export default App;
