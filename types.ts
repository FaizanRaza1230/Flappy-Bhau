export enum GameState {
  START = 'START',
  PLAYING = 'PLAYING',
  GAME_OVER = 'GAME_OVER'
}

export interface PipeData {
  id: number;
  x: number;
  topHeight: number; // Height of the top pipe
  passed: boolean; // Has the bird passed this pipe?
}

export interface ScoreBoardProps {
  score: number;
  highScore: number;
}
