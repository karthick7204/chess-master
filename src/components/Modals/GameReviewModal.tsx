import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { Chess, Square, PieceSymbol } from 'chess.js';
import {
  X,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Sparkles,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
  SkipForward
} from 'lucide-react';
import { BoardArrow, BoardThemeId, MoveQuality, PieceColor } from '../../types/chess';
import { ChessBoardContainer } from '../Board/ChessBoardContainer';
import { GameReviewReport, ReviewedMove } from '../../services/gameReviewService';
import { ChessAnalysisEngine } from '../../services/stockfishEngine';
import { SoundService } from '../../services/soundService';

interface GameReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  report: GameReviewReport | null;
  playerColor: PieceColor;
  opponentName: string;
  boardTheme?: BoardThemeId;
}

const QUALITY_META: {
  key: MoveQuality;
  label: string;
  badge: string;
  colorClass: string;
}[] = [
  { key: 'book', label: 'Book', badge: '📖', colorClass: 'text-sky-400' },
  { key: 'best', label: 'Best', badge: '★', colorClass: 'text-[#81b64c]' },
  { key: 'excellent', label: 'Excellent', badge: '!', colorClass: 'text-emerald-400' },
  { key: 'good', label: 'Good', badge: '✓', colorClass: 'text-zinc-300' },
  { key: 'inaccuracy', label: 'Inaccuracy', badge: '?!', colorClass: 'text-amber-400' },
  { key: 'mistake', label: 'Mistake', badge: '?', colorClass: 'text-orange-400' },
  { key: 'blunder', label: 'Blunder', badge: '??', colorClass: 'text-red-400' }
];

export const GameReviewModal: React.FC<GameReviewModalProps> = ({
  isOpen,
  onClose,
  report,
  playerColor,
  opponentName,
  boardTheme = 'classic-wood'
}) => {
  const [activePly, setActivePly] = useState<number>(0);
  const [isRetryMode, setIsRetryMode] = useState<boolean>(false);
  const [retryIndex, setRetryIndex] = useState<number>(0);
  const [retryStatus, setRetryStatus] = useState<'idle' | 'solved' | 'wrong'>('idle');
  const [retryMessage, setRetryMessage] = useState<string>('');
  const [wrongSquare, setWrongSquare] = useState<Square | null>(null);

  useEffect(() => {
    if (isOpen && report) {
      setActivePly(report.moves.length);
      setIsRetryMode(false);
      setRetryIndex(0);
      setRetryStatus('idle');
      setRetryMessage('');
      setWrongSquare(null);
    }
  }, [isOpen, report]);

  // Player's own mistakes & blunders for "Retry Mistakes"
  const playerMistakes = useMemo<ReviewedMove[]>(() => {
    if (!report) return [];
    return report.moves.filter(
      m => m.color === playerColor && (m.quality === 'mistake' || m.quality === 'blunder')
    );
  }, [report, playerColor]);

  const activeRetryMove = isRetryMode ? playerMistakes[retryIndex] || null : null;
  const activeMove = !isRetryMode && report && activePly > 0 ? report.moves[activePly - 1] : null;

  const displayGame = useMemo(() => {
    if (!report) return new Chess();
    if (isRetryMode && activeRetryMove) {
      return new Chess(activeRetryMove.fenBefore);
    }
    if (activePly === 0) {
      return new Chess(report.moves[0]?.fenBefore || undefined);
    }
    const m = report.moves[activePly - 1];
    return new Chess(m ? m.fenAfter : undefined);
  }, [report, isRetryMode, activeRetryMove, activePly]);

  const boardArrows = useMemo<BoardArrow[]>(() => {
    if (isRetryMode) {
      if (retryStatus === 'solved' && activeRetryMove?.bestMove) {
        return [
          {
            from: activeRetryMove.bestMove.from,
            to: activeRetryMove.bestMove.to,
            color: '#81b64c'
          }
        ];
      }
      return [];
    }
    if (
      activeMove?.bestMove &&
      (activeMove.quality === 'inaccuracy' ||
        activeMove.quality === 'mistake' ||
        activeMove.quality === 'blunder')
    ) {
      return [
        {
          from: activeMove.bestMove.from,
          to: activeMove.bestMove.to,
          color: '#81b64c'
        }
      ];
    }
    return [];
  }, [isRetryMode, retryStatus, activeRetryMove, activeMove]);

  const lastMove = useMemo(() => {
    if (isRetryMode || !activeMove) return null;
    return {
      from: activeMove.from,
      to: activeMove.to,
      quality: activeMove.quality
    };
  }, [isRetryMode, activeMove]);

  const handleRetryBoardMove = useCallback(
    (from: Square, to: Square, promotion?: PieceSymbol): boolean => {
      if (!isRetryMode || !activeRetryMove || retryStatus === 'solved') return false;

      const temp = new Chess(activeRetryMove.fenBefore);
      let played: ReturnType<Chess['move']> | null = null;
      try {
        played = temp.move({ from, to, promotion: promotion || 'q' });
      } catch {
        played = null;
      }

      if (!played) return false;

      const best = activeRetryMove.bestMove;
      const isExactBest =
        best !== null &&
        ((best.from === from && best.to === to) || best.san === played.san);

      const evalAfter = ChessAnalysisEngine.evaluatePosition(temp);
      const moverBefore =
        activeRetryMove.color === 'w' ? activeRetryMove.evalBefore : -activeRetryMove.evalBefore;
      const moverAfter = activeRetryMove.color === 'w' ? evalAfter : -evalAfter;
      const cpLoss = Math.max(0, Math.round((moverBefore - moverAfter) * 100));

      if (isExactBest || cpLoss <= 60) {
        SoundService.playSuccess();
        setRetryStatus('solved');
        setRetryMessage(
          `Great find! ${played.san} avoids the ${activeRetryMove.quality} (${activeRetryMove.san}).`
        );
        setWrongSquare(null);
        return true;
      }

      SoundService.playError();
      setRetryStatus('wrong');
      setRetryMessage(
        `${played.san} still loses advantage. Try finding a stronger move${best ? ' (hint: check active pieces)' : ''}!`
      );
      setWrongSquare(to);
      setTimeout(() => setWrongSquare(null), 500);
      return false;
    },
    [isRetryMode, activeRetryMove, retryStatus]
  );

  const jumpToNextKeyMoment = () => {
    if (!report || report.keyMomentPlies.length === 0) return;
    const next = report.keyMomentPlies.find(p => p > activePly) ?? report.keyMomentPlies[0];
    setIsRetryMode(false);
    setActivePly(next);
    SoundService.playMove();
  };

  // Keyboard navigation inside modal
  useEffect(() => {
    if (!isOpen || !report || isRetryMode) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setActivePly(p => Math.max(0, p - 1));
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setActivePly(p => Math.min(report.moves.length, p + 1));
      } else if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, report, isRetryMode, onClose]);

  if (!isOpen || !report) return null;

  const whiteName = playerColor === 'w' ? 'You' : opponentName;
  const blackName = playerColor === 'b' ? 'You' : opponentName;

  // Build SVG evaluation graph path
  const graphWidth = 360;
  const graphHeight = 84;
  const series = report.evalSeries;
  const maxIdx = Math.max(1, series.length - 1);
  const toX = (idx: number) => (idx / maxIdx) * graphWidth;
  const toY = (ev: number) => {
    const clamped = Math.max(-8, Math.min(8, ev));
    return graphHeight / 2 - (clamped / 8) * (graphHeight / 2 - 4);
  };
  const linePoints = series.map((ev, i) => `${toX(i).toFixed(1)},${toY(ev).toFixed(1)}`).join(' ');
  const areaPath = `M 0,${graphHeight / 2} L ${linePoints} L ${graphWidth},${graphHeight / 2} Z`;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 lg:p-6">
      <div className="bg-[#21201d] border border-[#363430] rounded-2xl max-w-[1120px] w-full max-h-[92dvh] overflow-hidden shadow-2xl flex flex-col">
        {/* Header */}
        <div className="px-5 py-3 bg-[#1c1b18] border-b border-[#312e2b] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="text-lg">🔍</span>
            <div>
              <h2 className="text-sm font-extrabold text-white tracking-wide">
                Game Review & Accuracy Report
              </h2>
              <p className="text-[11px] text-zinc-400">
                {report.moves.length} plies analyzed • {report.keyMomentPlies.length} key moments
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-[#312e2b] transition"
            title="Close Game Review"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body: Left Board + Right Analytics */}
        <div className="flex-1 overflow-y-auto p-4 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* LEFT: Board + Stepper */}
          <div className="lg:col-span-6 flex flex-col items-center">
            <div className="w-full max-w-[500px]">
              <ChessBoardContainer
                game={displayGame}
                boardOrientation={playerColor === 'w' ? 'white' : 'black'}
                arrows={boardArrows}
                onPlayerMove={handleRetryBoardMove}
                isEngineThinking={!isRetryMode || retryStatus === 'solved'}
                playerColor={playerColor}
                allowBothSides={false}
                lastMove={lastMove}
                wrongMoveSquare={wrongSquare}
                maxWidthClass="max-w-[500px]"
                boardTheme={boardTheme}
              />

              {/* Stepper / Retry Bar */}
              {!isRetryMode ? (
                <div className="mt-3 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => setActivePly(0)}
                      disabled={activePly === 0}
                      className="p-2 rounded-lg bg-[#2b2926] hover:bg-[#383531] disabled:opacity-35 text-zinc-200 transition"
                      title="Start"
                    >
                      <ChevronsLeft className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setActivePly(p => Math.max(0, p - 1))}
                      disabled={activePly === 0}
                      className="p-2 rounded-lg bg-[#2b2926] hover:bg-[#383531] disabled:opacity-35 text-zinc-200 transition"
                      title="Previous (←)"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setActivePly(p => Math.min(report.moves.length, p + 1))}
                      disabled={activePly >= report.moves.length}
                      className="p-2 rounded-lg bg-[#2b2926] hover:bg-[#383531] disabled:opacity-35 text-zinc-200 transition"
                      title="Next (→)"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setActivePly(report.moves.length)}
                      disabled={activePly >= report.moves.length}
                      className="p-2 rounded-lg bg-[#2b2926] hover:bg-[#383531] disabled:opacity-35 text-zinc-200 transition"
                      title="End"
                    >
                      <ChevronsRight className="w-4 h-4" />
                    </button>
                  </div>

                  {report.keyMomentPlies.length > 0 && (
                    <button
                      onClick={jumpToNextKeyMoment}
                      className="px-3 py-2 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-300 text-xs font-bold flex items-center gap-1.5 transition"
                    >
                      <SkipForward className="w-3.5 h-3.5" />
                      <span>Next Key Moment</span>
                    </button>
                  )}
                </div>
              ) : (
                <div className="mt-3 p-3 rounded-xl bg-[#1a1916] border border-amber-500/35 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-amber-300">
                      Retry Mistake {retryIndex + 1} / {playerMistakes.length}
                    </span>
                    <button
                      onClick={() => setIsRetryMode(false)}
                      className="text-zinc-400 hover:text-white underline text-[11px]"
                    >
                      Exit Retry
                    </button>
                  </div>

                  {retryStatus === 'solved' ? (
                    <div className="flex items-center justify-between gap-2 text-xs text-emerald-300 font-semibold">
                      <span className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        {retryMessage}
                      </span>
                      {retryIndex < playerMistakes.length - 1 && (
                        <button
                          onClick={() => {
                            setRetryIndex(i => i + 1);
                            setRetryStatus('idle');
                            setRetryMessage('');
                          }}
                          className="px-2.5 py-1 rounded bg-[#81b64c] text-white font-bold shrink-0"
                        >
                          Next →
                        </button>
                      )}
                    </div>
                  ) : retryStatus === 'wrong' ? (
                    <div className="text-xs text-red-300 flex items-center gap-1.5">
                      <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                      <span>{retryMessage}</span>
                    </div>
                  ) : (
                    <p className="text-xs text-zinc-300">
                      You played <span className="font-mono font-bold text-red-400">{activeRetryMove?.san}</span> ({activeRetryMove?.quality}). Play a stronger move on the board!
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* RIGHT: Accuracy, Eval Graph, Move Quality Breakdown & Retry Mistakes */}
          <div className="lg:col-span-6 space-y-4">
            {/* Accuracy Score Cards */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3.5 rounded-xl bg-[#1a1916] border border-[#312e2b] flex items-center justify-between">
                <div>
                  <div className="text-[11px] font-bold uppercase text-zinc-400">⚪ {whiteName}</div>
                  <div className="text-xs text-zinc-500 mt-0.5">Accuracy</div>
                </div>
                <div className="px-3 py-1.5 rounded-lg bg-zinc-100 text-zinc-950 font-black text-lg font-mono shadow">
                  {report.whiteAccuracy.toFixed(1)}%
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-[#1a1916] border border-[#312e2b] flex items-center justify-between">
                <div>
                  <div className="text-[11px] font-bold uppercase text-zinc-400">⚫ {blackName}</div>
                  <div className="text-xs text-zinc-500 mt-0.5">Accuracy</div>
                </div>
                <div className="px-3 py-1.5 rounded-lg bg-[#2e2c28] border border-zinc-600 text-white font-black text-lg font-mono shadow">
                  {report.blackAccuracy.toFixed(1)}%
                </div>
              </div>
            </div>

            {/* Active Move Callout */}
            {activeMove && !isRetryMode && (
              <div className="p-3 rounded-xl bg-[#262522] border border-[#363430] flex items-center justify-between text-xs">
                <div>
                  <span className="font-mono font-extrabold text-white mr-2">
                    {activeMove.moveNumber}
                    {activeMove.color === 'w' ? '.' : '...'} {activeMove.san}
                  </span>
                  <span className="uppercase text-[10px] font-extrabold px-2 py-0.5 rounded bg-[#181715] text-zinc-200">
                    {activeMove.quality}
                  </span>
                  {activeMove.bestMove &&
                    (activeMove.quality === 'inaccuracy' ||
                      activeMove.quality === 'mistake' ||
                      activeMove.quality === 'blunder') && (
                      <span className="ml-2 text-emerald-400 font-semibold">
                        Best: <span className="font-mono">{activeMove.bestMove.san}</span>
                      </span>
                    )}
                </div>
                <span className="font-mono text-zinc-400">
                  {activeMove.evalAfter >= 0 ? `+${activeMove.evalAfter.toFixed(1)}` : activeMove.evalAfter.toFixed(1)}
                </span>
              </div>
            )}

            {/* Evaluation Advantage Graph */}
            <div className="p-3 rounded-xl bg-[#1a1916] border border-[#312e2b]">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                  Evaluation Graph (click any point)
                </span>
                <span className="text-[10px] text-zinc-500 font-mono">
                  Move {activePly}/{report.moves.length}
                </span>
              </div>
              <svg
                viewBox={`0 0 ${graphWidth} ${graphHeight}`}
                className="w-full h-20 rounded-lg bg-[#262522] cursor-pointer overflow-hidden"
                onClick={e => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
                  const ply = Math.round(ratio * report.moves.length);
                  setIsRetryMode(false);
                  setActivePly(ply);
                }}
              >
                {/* Midline (0.0 equal) */}
                <line
                  x1="0"
                  y1={graphHeight / 2}
                  x2={graphWidth}
                  y2={graphHeight / 2}
                  stroke="#3f3d39"
                  strokeDasharray="3 3"
                />
                {/* Eval Area */}
                <path d={areaPath} fill="rgba(255,255,255,0.22)" />
                <polyline
                  fill="none"
                  stroke="#e4e4e7"
                  strokeWidth="1.75"
                  points={linePoints}
                />
                {/* Active ply vertical indicator */}
                <line
                  x1={toX(activePly)}
                  y1="0"
                  x2={toX(activePly)}
                  y2={graphHeight}
                  stroke="#81b64c"
                  strokeWidth="2"
                />
              </svg>
            </div>

            {/* Move Quality Breakdown Table */}
            <div className="p-3 rounded-xl bg-[#1a1916] border border-[#312e2b]">
              <div className="grid grid-cols-12 text-[10px] font-bold uppercase tracking-wider text-zinc-500 pb-1.5 border-b border-[#2b2926]">
                <span className="col-span-3 text-center">White</span>
                <span className="col-span-6 text-center">Classification</span>
                <span className="col-span-3 text-center">Black</span>
              </div>
              <div className="divide-y divide-[#262522] text-xs">
                {QUALITY_META.map(row => (
                  <div key={row.key} className="grid grid-cols-12 py-1.5 items-center">
                    <span className="col-span-3 text-center font-mono font-bold text-white">
                      {report.whiteCounts[row.key]}
                    </span>
                    <span className={`col-span-6 text-center font-semibold flex items-center justify-center gap-1.5 ${row.colorClass}`}>
                      <span>{row.badge}</span>
                      <span>{row.label}</span>
                    </span>
                    <span className="col-span-3 text-center font-mono font-bold text-white">
                      {report.blackCounts[row.key]}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Retry Mistakes CTA */}
            <div className="flex items-center gap-2.5">
              <button
                onClick={() => {
                  setIsRetryMode(true);
                  setRetryIndex(0);
                  setRetryStatus('idle');
                  setRetryMessage('');
                }}
                disabled={playerMistakes.length === 0}
                className="flex-1 py-2.5 px-4 rounded-xl bg-[#81b64c] hover:bg-[#95c95e] disabled:opacity-40 disabled:pointer-events-none text-white font-extrabold text-xs flex items-center justify-center gap-2 shadow-lg transition"
              >
                <Sparkles className="w-4 h-4" />
                <span>
                  {playerMistakes.length > 0
                    ? `Retry Your Mistakes (${playerMistakes.length})`
                    : 'No Mistakes to Retry!'}
                </span>
              </button>

              <button
                onClick={() => {
                  setIsRetryMode(false);
                  setActivePly(0);
                }}
                className="py-2.5 px-3.5 rounded-xl bg-[#2b2926] hover:bg-[#383531] text-zinc-200 font-bold text-xs flex items-center gap-1.5 transition"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Replay</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
