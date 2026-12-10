import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { RotateCcw, Search } from 'lucide-react';
import { CoachCommentary } from '../../types/chess';

interface GameOverModalProps {
  isOpen: boolean;
  winner: 'player' | 'coach' | 'draw' | null;
  reason: string;
  commentaries?: CoachCommentary[];
  opponentName?: string;
  isVsMode?: boolean;
  onPlayAgain: () => void;
  onOpenReview?: () => void;
  onOpenDrills?: () => void;
  diagnosticFocus?: string;
}

export const GameOverModal: React.FC<GameOverModalProps> = ({
  isOpen,
  winner,
  reason,
  commentaries = [],
  opponentName = 'Computer',
  isVsMode = false,
  onPlayAgain,
  onOpenReview,
  onOpenDrills,
  diagnosticFocus = 'Piece Safety'
}) => {
  useEffect(() => {
    if (isOpen && winner === 'player') {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
  }, [isOpen, winner]);

  if (!isOpen) return null;

  // Count player move qualities
  let bookCount = 0;
  let bestCount = 0;
  let blunderCount = 0;
  let mistakeCount = 0;

  for (const c of commentaries) {
    if (c.speaker === 'coach' && c.quality) {
      if (c.quality === 'book') bookCount++;
      if (c.quality === 'best' || c.quality === 'excellent') bestCount++;
      if (c.quality === 'blunder') blunderCount++;
      if (c.quality === 'mistake') mistakeCount++;
    }
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-sm w-full p-6 text-center shadow-2xl">
        <div className="w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center text-3xl shadow-lg border border-slate-700 bg-slate-800">
          {winner === 'player' ? '🏆' : winner === 'coach' ? '♟️' : '🤝'}
        </div>

        <h3 className="text-xl font-bold text-white mb-1">
          {winner === 'player'
            ? 'Victory! You Won!'
            : winner === 'coach'
            ? `${isVsMode ? opponentName : 'Coach'} Won the Game`
            : 'Game Drawn'}
        </h3>
        <p className="text-xs text-slate-400 mb-5">
          {reason}
        </p>

        {/* Stats card (Only for Coach instructional mode with critiques) */}
        {!isVsMode && commentaries.length > 0 && (
          <div className="bg-slate-950/70 rounded-xl p-3 border border-slate-800/80 mb-5 text-xs grid grid-cols-3 gap-2">
            <div className="p-2 rounded-lg bg-slate-900 border border-slate-800">
              <span className="block font-bold text-emerald-400 text-sm">{bestCount}</span>
              <span className="text-[10px] text-slate-400">Best Moves</span>
            </div>
            <div className="p-2 rounded-lg bg-slate-900 border border-slate-800">
              <span className="block font-bold text-blue-400 text-sm">{bookCount}</span>
              <span className="text-[10px] text-slate-400">Book Moves</span>
            </div>
            <div className="p-2 rounded-lg bg-slate-900 border border-slate-800">
              <span className="block font-bold text-red-400 text-sm">{blunderCount}</span>
              <span className="text-[10px] text-slate-400">Blunders</span>
            </div>
          </div>
        )}

        {/* Adaptive Coach Diagnosis & Practice Button */}
        {!isVsMode && onOpenDrills && (
          <div className="mb-4 p-3 rounded-xl bg-slate-950/80 border border-amber-500/30 text-left text-xs">
            <div className="text-[10px] font-bold uppercase tracking-wider text-amber-400 mb-1 flex items-center gap-1">
              <span>🎯</span>
              <span>AI Coach Game Diagnosis</span>
            </div>
            <p className="text-slate-300 leading-snug mb-2.5">
              Based on this match, focus on <strong className="text-white">{diagnosticFocus}</strong>. Practice targeted exercises to cement this technique.
            </p>
            <button
              onClick={onOpenDrills}
              className="w-full py-2 px-3 rounded-lg text-xs font-bold bg-[#81b64c] hover:bg-[#73a343] text-white flex items-center justify-center gap-1.5 transition shadow"
            >
              <span>Practice Recommended Drill</span>
              <span>↗</span>
            </button>
          </div>
        )}

        <div className="space-y-2.5">
          {onOpenReview && (
            <button
              onClick={onOpenReview}
              className="w-full py-2.5 px-4 rounded-xl text-sm font-extrabold bg-[#81b64c] hover:bg-[#95c95e] text-white shadow-lg flex items-center justify-center gap-2 transition"
            >
              <Search className="w-4 h-4" />
              <span>Game Review & Accuracy</span>
            </button>
          )}

          <button
            onClick={onPlayAgain}
            className="w-full py-3 px-4 rounded-xl text-sm font-bold bg-gradient-to-r from-sky-500 to-emerald-500 hover:from-sky-400 hover:to-emerald-400 text-slate-950 shadow-lg flex items-center justify-center gap-2 transition"
          >
            <RotateCcw className="w-4 h-4" />
            Play Another Game
          </button>
        </div>
      </div>
    </div>
  );
};
