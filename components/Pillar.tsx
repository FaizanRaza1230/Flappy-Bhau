import React from 'react';
import { PIPE_WIDTH } from '../constants';

interface PillarProps {
  height: number;
  top: number;
  isTop: boolean;
  x: number;
}

const Pillar: React.FC<PillarProps> = ({ height, top, isTop, x }) => {
  return (
    <div
      className="absolute flex flex-col items-center justify-end"
      style={{
        left: x,
        width: PIPE_WIDTH,
        height: height,
        top: top,
      }}
    >
      {/* Pillar Shaft */}
      <div 
        className="w-10/12 flex-grow bg-slate-200 border-x-2 border-slate-400 relative overflow-hidden"
        style={{
             backgroundImage: "linear-gradient(90deg, transparent 50%, rgba(0,0,0,0.05) 50%)",
             backgroundSize: "10px 100%"
        }}
      >
        <div className="absolute top-0 left-0 w-full h-full opacity-20 bg-[url('https://www.transparenttextures.com/patterns/marble.png')]"></div>
      </div>

      {/* Capital / Base (Decorative End) */}
      <div 
        className={`w-full h-8 bg-amber-600 border-2 border-amber-800 flex items-center justify-center shadow-md z-10 ${isTop ? 'rounded-b-lg order-last' : 'rounded-t-lg order-first'}`}
      >
         <div className="w-1/2 h-1/2 border-2 border-yellow-400 rounded-full"></div>
      </div>
    </div>
  );
};

export default Pillar;