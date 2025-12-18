import React from 'react';
import FlappyGame from './components/FlappyGame';

function App() {
  return (
    <div className="min-h-screen w-full bg-slate-900 flex items-center justify-center p-4 bg-pattern">
      <div className="relative">
        <div className="absolute -inset-4 bg-gradient-to-r from-orange-600 to-purple-600 rounded-[30px] blur-lg opacity-75 animate-pulse"></div>
        <div className="relative rounded-2xl overflow-hidden border-4 border-slate-800">
           <FlappyGame />
        </div>
      </div>
      
      {/* Footer / Credits */}
      <div className="fixed bottom-4 text-white/50 text-xs text-center font-mono">
        Made with ❤️ & Samosas • AI Powered Roasts
      </div>
    </div>
  );
}

export default App;
