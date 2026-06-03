import React, { useEffect, useState } from 'react';
import { useStore } from './store';
import { LoginScreen } from './components/LoginScreen';
import { Sidebar } from './components/Sidebar';
import { ChatArea } from './components/ChatArea';

const App: React.FC = () => {
  const { isAuthenticated } = useStore();
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [showSidebar, setShowSidebar] = useState(true);

  useEffect(() => {
    const handler = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);

  if (!isAuthenticated) {
    return <LoginScreen />;
  }

  return (
    <div className="flex h-screen w-screen overflow-hidden" style={{ background: '#0f0f13' }}>
      {/* Mobile overlay */}
      {isMobile && showSidebar && (
        <div
          className="fixed inset-0 z-40 bg-black/60"
          onClick={() => setShowSidebar(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`${isMobile ? 'fixed inset-y-0 left-0 z-50 transition-transform duration-300' : 'relative'} ${
          isMobile && !showSidebar ? '-translate-x-full' : 'translate-x-0'
        }`}
        style={{ height: '100%' }}
      >
        <Sidebar />
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 relative">
        {/* Mobile top bar */}
        {isMobile && (
          <div className="flex items-center gap-3 px-3 py-2 border-b border-white/5 z-10" style={{ background: 'rgba(255,255,255,0.02)' }}>
            <button
              onClick={() => setShowSidebar(true)}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-all"
            >
              ☰
            </button>
            <span className="text-white/50 text-sm font-medium gradient-text">ChatWave</span>
          </div>
        )}

        <ChatArea />
      </div>
    </div>
  );
};

export default App;
