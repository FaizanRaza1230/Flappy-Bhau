import React, { useEffect, useState } from 'react';
import { RefreshCw, Share2, Trophy } from 'lucide-react';
import { getRoast } from '../services/geminiService';

interface GameOverProps {
  score: number;
  highScore: number;
  onRestart: () => void;
}

const GameOver: React.FC<GameOverProps> = ({ score, highScore, onRestart }) => {
  const [roast, setRoast] = useState<string>("Thinking of a good insult...");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    getRoast(score).then((text) => {
      if (isMounted) {
        setRoast(text);
        setLoading(false);
      }
    });
    return () => { isMounted = false; };
  }, [score]);

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-white rounded-3xl p-8 w-full max-w-sm shadow-2xl border-4 border-orange-500 animate-[bounce_0.5s_ease-out]">
        
        <div className="text-center mb-6">
          <h2 className="text-3xl font-black text-orange-600 mb-2 font-serif">Khatam!</h2>
          <p className="text-gray-500 text-sm">(Game Over)</p>
        </div>

        <div className="flex justify-center gap-4 mb-6">
          <div className="bg-orange-100 p-4 rounded-xl flex flex-col items-center w-28 border-2 border-orange-200">
            <span className="text-xs font-bold text-orange-400 uppercase">Score</span>
            <span className="text-3xl font-bold text-orange-600">{score}</span>
          </div>
          <div className="bg-yellow-100 p-4 rounded-xl flex flex-col items-center w-28 border-2 border-yellow-200">
            <span className="text-xs font-bold text-yellow-500 uppercase">Best</span>
            <span className="text-3xl font-bold text-yellow-600">{highScore}</span>
          </div>
        </div>

        <div className="bg-slate-100 p-4 rounded-xl mb-6 relative border border-slate-200">
          <div className="absolute -top-3 -left-2 bg-purple-600 text-white text-xs font-bold px-2 py-1 rounded shadow-sm">
            Uncleji says:
          </div>
          <p className="text-slate-700 italic text-sm mt-2 min-h-[60px] flex items-center justify-center">
            {loading ? (
              <span className="flex items-center gap-2">
                <span className="animate-spin rounded-full h-4 w-4 border-b-2 border-purple-600"></span>
                Judging you...
              </span>
            ) : (
              `"${roast}"`
            )}
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <button
            onClick={onRestart}
            className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-bold py-3 px-6 rounded-xl shadow-lg transform transition active:scale-95 flex items-center justify-center gap-2"
          >
            <RefreshCw size={20} />
            Try Again Beta
          </button>
          
          <button className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-xl shadow-md transform transition active:scale-95 flex items-center justify-center gap-2 opacity-80" onClick={() => alert("Share feature coming soon! Tell your friends manually for now.")}>
             <Share2 size={18} />
             Share Disappointment
          </button>
        </div>
      </div>
    </div>
  );
};

export default GameOver;
