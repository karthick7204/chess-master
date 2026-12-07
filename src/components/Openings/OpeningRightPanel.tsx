import React, { useState, useMemo } from 'react';
import { Opening, Variation } from '../../data/openings';
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Compass,
  Layers,
  Lightbulb,
  RotateCcw,
  Shield,
  SkipForward,
  Swords,
  Target
} from 'lucide-react';

interface OpeningRightPanelProps {
  opening: Opening;
  variation: Variation;
  mode: 'learn' | 'practice';
  plyIndex: number;
  isOpponentThinking: boolean;
  isCompleted: boolean;
  feedbackStatus: 'idle' | 'correct' | 'wrong' | 'hint' | 'completed';
  feedbackMessage: string;
  onJumpToPly: (ply: number) => void;
  onStepMove: (dir: 'start' | 'prev' | 'next' | 'end') => void;
  onShowHint: () => void;
  onResetLine: () => void;
  onNextVariation: () => void;
  hasNextVariation: boolean;
}

export const OpeningRightPanel: React.FC<OpeningRightPanelProps> = ({
  opening,
  variation,
  mode,
  plyIndex,
  isOpponentThinking,
  isCompleted,
  feedbackStatus,
  feedbackMessage,
  onJumpToPly,
  onStepMove,
  onShowHint,
  onResetLine,
  onNextVariation,
  hasNextVariation
}) => {
  const [activeTab, setActiveTab] = useState<'moves' | 'middlegame'>('moves');
  const totalPlies = variation.moves.length;

  // Group variation moves into pairs: { moveNum, white, black }
  const movePairs = useMemo(() => {
    const pairs: {
      moveNum: number;
      white?: { san: string; ply: number };
      black?: { san: string; ply: number };
    }[] = [];

    for (let i = 0; i < variation.moves.length; i += 2) {
      pairs.push({
        moveNum: Math.floor(i / 2) + 1,
        white: { san: variation.moves[i], ply: i + 1 },
        black: variation.moves[i + 1]
          ? { san: variation.moves[i + 1], ply: i + 2 }
          : undefined
      });
    }
    return pairs;
  }, [variation]);

  const currentNote =
    plyIndex > 0 && variation.notes[plyIndex - 1]
      ? variation.notes[plyIndex - 1]
      : mode === 'learn'
      ? `Step through ${variation.title} move-by-move or click any move below to study its exact purpose.`
      : `Play the ${opening.side === 'white' ? 'White' : 'Black'} book moves on the board. Click Hint anytime for a directional arrow!`;

  const currentMoveLabel = useMemo(() => {
    if (plyIndex === 0) return null;
    const moveNum = Math.ceil(plyIndex / 2);
    const isWhiteMove = plyIndex % 2 === 1;
    const san = variation.moves[plyIndex - 1];
    return `${moveNum}${isWhiteMove ? '.' : '...'} ${san}`;
  }, [plyIndex, variation]);

  const strategy = opening.middlegameStrategy;

  return (
    <div className="flex flex-col h-full bg-[#21201d] border border-[#312e2b] rounded-xl overflow-hidden shadow-2xl">
      {/* Header: Variation Title + Sub-Tab Switcher */}
      <div className="p-3.5 bg-[#262522] border-b border-[#312e2b] space-y-2.5">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="px-1.5 py-0.2 rounded bg-[#1b332d] border border-[#2a4f45] text-[#4ec9a3] text-[10px] font-extrabold">
                LVL {variation.level}
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                {mode === 'learn' ? 'Tutorial Mode' : 'Interactive Drill'}
              </span>
            </div>
            <h3 className="text-sm font-extrabold text-white mt-1 truncate">
              {variation.title}
            </h3>
          </div>

          <span className="text-[11px] font-mono text-zinc-400 bg-[#1a1916] px-2 py-1 rounded border border-[#312e2b] shrink-0">
            {plyIndex}/{totalPlies}
          </span>
        </div>

        {/* Sub-tabs: Move Line vs Middlegame Plans */}
        <div className="grid grid-cols-2 gap-1.5 bg-[#191815] p-1 rounded-lg border border-[#312e2b]">
          <button
            onClick={() => setActiveTab('moves')}
            className={`py-1.5 rounded-md text-xs font-bold transition flex items-center justify-center gap-1.5 ${
              activeTab === 'moves'
                ? 'bg-[#312e2b] text-white shadow'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5 text-[#4ec9a3]" />
            <span>Move Line</span>
          </button>
          <button
            onClick={() => setActiveTab('middlegame')}
            className={`py-1.5 rounded-md text-xs font-bold transition flex items-center justify-center gap-1.5 ${
              activeTab === 'middlegame'
                ? 'bg-[#312e2b] text-amber-300 shadow'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Swords className="w-3.5 h-3.5 text-amber-400" />
            <span>Middlegame</span>
          </button>
        </div>
      </div>

      {activeTab === 'moves' ? (
        <>
          {/* Live Status / Coaching Explanation Box */}
          <div className="p-3.5 border-b border-[#312e2b] bg-[#1c1b18] space-y-2">
            {/* Live Mode Feedback Banner (Both Learn & Practice) */}
            {feedbackStatus === 'wrong' ? (
              <div className="p-2.5 rounded-lg bg-red-500/15 border border-red-500/40 text-red-300 text-xs font-semibold flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                <span>{feedbackMessage || 'Wrong move for this line — try again.'}</span>
              </div>
            ) : feedbackStatus === 'completed' || isCompleted ? (
              <div className="p-2.5 rounded-lg bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>
                  {mode === 'practice'
                    ? 'Variation completed! Great job mastering this line.'
                    : 'Tutorial line complete! Click Practice to test yourself without arrows.'}
                </span>
              </div>
            ) : feedbackStatus === 'hint' ? (
              <div className="p-2.5 rounded-lg bg-amber-500/15 border border-amber-500/40 text-amber-200 text-xs font-semibold flex items-center gap-2">
                <Lightbulb className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{feedbackMessage}</span>
              </div>
            ) : isOpponentThinking ? (
              <div className="p-2 rounded-lg bg-[#262522] border border-[#363430] text-zinc-300 text-xs flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                <span>Opponent playing book move...</span>
              </div>
            ) : mode === 'learn' ? (
              <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span>
                  Follow the green arrow on the board — play{' '}
                  <span className="font-mono font-extrabold text-white">
                    {variation.moves[plyIndex]}
                  </span>
                </span>
              </div>
            ) : (
              <div className="p-2 rounded-lg bg-[#1b332d]/60 border border-[#2a4f45] text-[#6cdbb7] text-xs font-semibold flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#4ec9a3]" />
                <span>
                  Your turn — find the best {opening.side === 'white' ? 'White' : 'Black'} move!
                </span>
              </div>
            )}

            {/* Coaching Note for Current Ply */}
            <div className="p-3 rounded-lg bg-[#242320] border border-[#35332f]">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                  Coach Explanation
                </span>
                {currentMoveLabel && (
                  <span className="text-[11px] font-mono font-extrabold px-2 py-0.2 rounded bg-[#81b64c]/20 text-[#9ad15e] border border-[#81b64c]/30">
                    {currentMoveLabel}
                  </span>
                )}
              </div>
              <p className="text-xs text-zinc-200 leading-relaxed">{currentNote}</p>
            </div>
          </div>

          {/* Tutorial / Notation Column */}
          <div className="flex-1 overflow-y-auto p-3 space-y-1 bg-[#1a1916]">
            <div className="flex items-center justify-between px-2 pb-1.5 text-[10px] font-bold uppercase tracking-wider text-zinc-500">
              <span>Move Sequence</span>
              <span>{mode === 'learn' ? 'Click any move' : 'Revealed as played'}</span>
            </div>

            <div className="space-y-1">
              {movePairs.map(pair => {
                const showWhite =
                  mode === 'learn' || isCompleted || (pair.white && pair.white.ply <= plyIndex);
                const showBlack =
                  mode === 'learn' || isCompleted || (pair.black && pair.black.ply <= plyIndex);

                return (
                  <div
                    key={pair.moveNum}
                    className="grid grid-cols-12 items-center px-2 py-1 rounded-md bg-[#21201d] border border-[#2b2926] text-xs font-mono"
                  >
                    <span className="col-span-2 text-zinc-500 font-semibold text-[11px]">
                      {pair.moveNum}.
                    </span>

                    {/* White move cell */}
                    <div className="col-span-5 pr-1">
                      {pair.white && (
                        showWhite ? (
                          <button
                            onClick={() => mode === 'learn' && onJumpToPly(pair.white!.ply)}
                            disabled={mode === 'practice' && !isCompleted}
                            className={`w-full text-left px-2 py-1 rounded font-semibold transition flex items-center justify-between ${
                              plyIndex === pair.white.ply
                                ? 'bg-[#81b64c] text-white shadow-sm'
                                : mode === 'learn'
                                ? 'text-zinc-200 hover:bg-[#312e2b] cursor-pointer'
                                : 'text-zinc-300 cursor-default'
                            }`}
                          >
                            <span>{pair.white.san}</span>
                            {mode === 'practice' && pair.white.ply <= plyIndex && (
                              <span className="text-[9px] text-[#4ec9a3]">✓</span>
                            )}
                          </button>
                        ) : (
                          <span className="block px-2 py-1 text-zinc-600 select-none">•••</span>
                        )
                      )}
                    </div>

                    {/* Black move cell */}
                    <div className="col-span-5 pl-1">
                      {pair.black && (
                        showBlack ? (
                          <button
                            onClick={() => mode === 'learn' && onJumpToPly(pair.black!.ply)}
                            disabled={mode === 'practice' && !isCompleted}
                            className={`w-full text-left px-2 py-1 rounded font-semibold transition flex items-center justify-between ${
                              plyIndex === pair.black.ply
                                ? 'bg-[#81b64c] text-white shadow-sm'
                                : mode === 'learn'
                                ? 'text-zinc-200 hover:bg-[#312e2b] cursor-pointer'
                                : 'text-zinc-300 cursor-default'
                            }`}
                          >
                            <span>{pair.black.san}</span>
                            {mode === 'practice' && pair.black.ply <= plyIndex && (
                              <span className="text-[9px] text-[#4ec9a3]">✓</span>
                            )}
                          </button>
                        ) : (
                          <span className="block px-2 py-1 text-zinc-600 select-none">•••</span>
                        )
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Controls Footer */}
          <div className="p-3 bg-[#1e1d1a] border-t border-[#312e2b] space-y-2">
            {/* Learn Mode Stepper (Prev / Next / Start / End) */}
            {mode === 'learn' && (
              <div className="grid grid-cols-4 gap-1.5">
                <button
                  onClick={() => onStepMove('start')}
                  disabled={plyIndex === 0}
                  className="py-2 rounded-lg bg-[#2b2926] hover:bg-[#383531] disabled:opacity-35 disabled:pointer-events-none text-zinc-200 flex items-center justify-center transition"
                  title="Start (Home)"
                >
                  <ChevronsLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onStepMove('prev')}
                  disabled={plyIndex === 0}
                  className="py-2 rounded-lg bg-[#2b2926] hover:bg-[#383531] disabled:opacity-35 disabled:pointer-events-none text-zinc-200 flex items-center justify-center gap-1 text-xs font-bold transition"
                  title="Previous Move (←)"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Prev</span>
                </button>
                <button
                  onClick={() => onStepMove('next')}
                  disabled={plyIndex >= totalPlies}
                  className="py-2 rounded-lg bg-[#2b2926] hover:bg-[#383531] disabled:opacity-35 disabled:pointer-events-none text-zinc-200 flex items-center justify-center gap-1 text-xs font-bold transition"
                  title="Next Move (→)"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onStepMove('end')}
                  disabled={plyIndex >= totalPlies}
                  className="py-2 rounded-lg bg-[#2b2926] hover:bg-[#383531] disabled:opacity-35 disabled:pointer-events-none text-zinc-200 flex items-center justify-center transition"
                  title="End (End)"
                >
                  <ChevronsRight className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* Primary Controls: Hint, Reset Line, Next Variation */}
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={onShowHint}
                disabled={plyIndex >= totalPlies || isOpponentThinking}
                className="py-2 px-3 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 disabled:opacity-35 disabled:pointer-events-none border border-amber-500/35 text-amber-300 font-bold text-xs flex items-center justify-center gap-1.5 transition"
                title="Show directional hint arrow for the next book move"
              >
                <Lightbulb className="w-3.5 h-3.5" />
                <span>Hint</span>
              </button>

              <button
                onClick={onResetLine}
                className="py-2 px-3 rounded-lg bg-[#2b2926] hover:bg-[#383531] border border-[#3d3a36] text-zinc-200 font-bold text-xs flex items-center justify-center gap-1.5 transition"
                title="Reset current variation to move 1"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Line</span>
              </button>
            </div>

            <button
              onClick={onNextVariation}
              disabled={!hasNextVariation}
              className="w-full py-2.5 px-3 rounded-lg bg-[#81b64c] hover:bg-[#73a343] disabled:opacity-40 disabled:pointer-events-none text-white font-extrabold text-xs flex items-center justify-center gap-1.5 shadow-md transition"
            >
              <span>Next Variation</span>
              <SkipForward className="w-3.5 h-3.5" />
            </button>
          </div>
        </>
      ) : (
        /* Middlegame Plans Tab */
        <div className="flex-1 overflow-y-auto p-3.5 space-y-3 bg-[#1a1916]">
          <div className="p-3 rounded-xl bg-[#21201d] border border-amber-500/30">
            <div className="flex items-center gap-1.5 mb-1.5">
              <Layers className="w-3.5 h-3.5 text-amber-400" />
              <h4 className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                Pawn Structure
              </h4>
            </div>
            <p className="text-xs text-zinc-300 leading-relaxed">
              {strategy?.corePawnStructure || opening.description}
            </p>
          </div>

          {strategy?.whitePlans.map((plan, idx) => (
            <div
              key={`w-${idx}`}
              className="p-3 rounded-xl bg-[#21201d] border border-[#312e2b] space-y-1.5"
            >
              <div className="text-xs font-extrabold text-emerald-400 flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5" />
                <span>White: {plan.title}</span>
              </div>
              <p className="text-xs text-zinc-300 leading-relaxed">{plan.description}</p>
              {plan.keyMoves && plan.keyMoves.length > 0 && (
                <div className="flex items-center gap-1 flex-wrap pt-1">
                  {plan.keyMoves.map((m, i) => (
                    <React.Fragment key={m}>
                      <span className="text-[10px] font-mono bg-[#181715] text-zinc-200 px-1.5 py-0.5 rounded border border-zinc-800">
                        {m}
                      </span>
                      {i < plan.keyMoves!.length - 1 && (
                        <ArrowRight className="w-2.5 h-2.5 text-zinc-600" />
                      )}
                    </React.Fragment>
                  ))}
                </div>
              )}
            </div>
          ))}

          {strategy?.blackPlans.map((plan, idx) => (
            <div
              key={`b-${idx}`}
              className="p-3 rounded-xl bg-[#21201d] border border-[#312e2b] space-y-1.5"
            >
              <div className="text-xs font-extrabold text-sky-400 flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5" />
                <span>Black: {plan.title}</span>
              </div>
              <p className="text-xs text-zinc-300 leading-relaxed">{plan.description}</p>
              {plan.keyMoves && plan.keyMoves.length > 0 && (
                <div className="flex items-center gap-1 flex-wrap pt-1">
                  {plan.keyMoves.map((m, i) => (
                    <React.Fragment key={m}>
                      <span className="text-[10px] font-mono bg-[#181715] text-zinc-200 px-1.5 py-0.5 rounded border border-zinc-800">
                        {m}
                      </span>
                      {i < plan.keyMoves!.length - 1 && (
                        <ArrowRight className="w-2.5 h-2.5 text-zinc-600" />
                      )}
                    </React.Fragment>
                  ))}
                </div>
              )}
            </div>
          ))}

          {strategy?.criticalSquares && strategy.criticalSquares.length > 0 && (
            <div className="p-3 rounded-xl bg-[#21201d] border border-[#312e2b]">
              <div className="flex items-center gap-1.5 mb-2">
                <Target className="w-3.5 h-3.5 text-rose-400" />
                <h4 className="text-[11px] font-bold uppercase tracking-wider text-zinc-300">
                  Critical Squares
                </h4>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {strategy.criticalSquares.map(sq => (
                  <span
                    key={sq}
                    className="px-2 py-0.5 rounded bg-[#181715] border border-zinc-800 text-xs font-mono font-bold text-amber-300"
                  >
                    {sq}
                  </span>
                ))}
              </div>
            </div>
          )}

          {strategy?.endgameTransitionNote && (
            <div className="p-3 rounded-xl bg-[#21201d] border border-[#312e2b]">
              <h4 className="text-[11px] font-bold uppercase tracking-wider text-zinc-300 mb-1">
                👑 Endgame Transition
              </h4>
              <p className="text-xs text-zinc-300 leading-relaxed">
                {strategy.endgameTransitionNote}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
