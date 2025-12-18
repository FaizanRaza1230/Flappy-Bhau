import React from 'react';
import { BIRD_SIZE } from '../constants';

interface TurbanBirdProps {
  rotation: number;
}

const TurbanBird: React.FC<TurbanBirdProps> = ({ rotation }) => {
  return (
    <div
      style={{
        width: BIRD_SIZE,
        height: BIRD_SIZE,
        transform: `rotate(${rotation}deg)`,
        transition: 'transform 0.1s ease-in-out',
      }}
      className="relative"
    >
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-lg"
      >
        {/* Body */}
        <circle cx="50" cy="55" r="30" fill="#FCD34D" stroke="#B45309" strokeWidth="3" />
        
        {/* Wing */}
        <path d="M45 60 Q 65 60 70 50 Q 55 45 45 60" fill="#fff" stroke="#B45309" strokeWidth="2" />
        
        {/* Eye */}
        <circle cx="70" cy="45" r="8" fill="white" />
        <circle cx="72" cy="45" r="3" fill="black" />
        
        {/* Beak */}
        <path d="M78 50 L 95 55 L 78 60 Z" fill="#EF4444" />
        
        {/* Turban (Pagdi) */}
        <path d="M20 35 Q 50 10 80 35 L 75 25 Q 50 0 25 25 Z" fill="#DB2777" stroke="#831843" strokeWidth="2" />
        <circle cx="50" cy="22" r="5" fill="#FBBF24" /> {/* Jewel */}
        <path d="M25 30 L 15 40 L 20 45" fill="none" stroke="#DB2777" strokeWidth="4" /> {/* Turban Tail */}
      </svg>
    </div>
  );
};

export default TurbanBird;
