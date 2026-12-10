import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { Chess, Square, PieceSymbol } from 'chess.js';
import confetti from 'canvas-confetti';
import { OPENINGS, Opening, Variation } from '../../data/openings';
import { BoardArrow, BoardThemeId } from '../../types/chess';
import { ChessBoardContainer } from '../Board/ChessBoardContainer';
import { SoundService } from '../../services/soundService';
import { getCapturedPieces, PIECE_ICONS } from '../../utils/chessUtils';
import { OpeningCatalogPanel } from './OpeningCatalogPanel';
import { OpeningTimelinePanel } from './OpeningTimelinePanel';
import { OpeningRightPanel } from './OpeningRightPanel';
import {
  ArrowLeftRight,
  AlertCircle,
  BookOpen,
  Check,
  CheckCircle2,
  Play,
  Trophy
} from 'lucide-react';

const COMPLETED_STORAGE_KEY = 'chess_studio_completed_variations_v1';
const STARTED_STORAGE_KEY = 'chess_studio_started_openings_v1';

function loadStringArray(key: string): string[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function saveStringArray(key: string, ids: string[]) {
  try {
    localStorage.setItem(key, JSON.stringify(ids));
  } catch {
    // ignore storage quota errors
  }
}

function playMoveAudio(chessAfter: Chess, executedMove: { captured?: string; san: string }) {
  if (chessAfter.isCheckmate()) {
    SoundService.playCheckmate();
  } else if (chessAfter.inCheck()) {
    SoundService.playCheck();
  } else if (executedMove.captured) {
    SoundService.playCapture();
  } else if (executedMove.san === 'O-O' || executedMove.san === 'O-O-O') {
    SoundService.playCastle();
  } else {
    SoundService.playMove();
  }
}

interface OpeningTrainerViewProps {
  boardTheme?: BoardThemeId;
}

export const OpeningTrainerView: React.FC<OpeningTrainerViewProps> = ({
  boardTheme = 'classic-wood'
}) => {
  // Two-step flow: 'catalog' (All Openings directory) -> 'course' (Learn / Practice setup)
  const [view, setView] = useState<'catalog' | 'course'>('catalog');

  const [selectedOpening, setSelectedOpening] = useState<Opening>(OPENINGS[0]);
  const [selectedVariation, setSelectedVariation] = useState<Variation>(OPENINGS[0].variations[0]);
  const [mode, setMode] = useState<'learn' | 'practice'>('learn');
  const [plyIndex, setPlyIndex] = useState<number>(0);
  const [boardOrientation, setBoardOrientation] = useState<'white' | 'black'>(OPENINGS[0].side);

  // Persisted mastery & started courses
  const [completedVariationIds, setCompletedVariationIds] = useState<string[]>(() =>
    loadStringArray(COMPLETED_STORAGE_KEY)
  );
  const [startedOpeningIds, setStartedOpeningIds] = useState<string[]>(() =>
    loadStringArray(STARTED_STORAGE_KEY)
  );

  // Board visual feedback state
  const [hintArrow, setHintArrow] = useState<BoardArrow | null>(null);
  const [wrongMoveState, setWrongMoveState] = useState<{
    tempFen: string | null;
    targetSquare: Square;
  } | null>(null);
  const [feedbackStatus, setFeedbackStatus] = useState<
    'idle' | 'correct' | 'wrong' | 'hint' | 'completed'
  >('idle');
  const [feedbackMessage, setFeedbackMessage] = useState<string>('');
  const [isOpponentThinking, setIsOpponentThinking] = useState<boolean>(false);

  // Timers for auto-opponent moves (400ms) and wrong-move revert (500ms)
  const opponentTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const revertTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimers = useCallback(() => {
    if (opponentTimerRef.current) {
      clearTimeout(opponentTimerRef.current);
      opponentTimerRef.current = null;
    }
    if (revertTimerRef.current) {
      clearTimeout(revertTimerRef.current);
      revertTimerRef.current = null;
    }
    setIsOpponentThinking(false);
  }, []);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  const markOpeningStarted = useCallback((openingId: string) => {
    setStartedOpeningIds(prev => {
      if (prev.includes(openingId)) return prev;
      const updated = [...prev, openingId];
      saveStringArray(STARTED_STORAGE_KEY, updated);
      return updated;
    });
  }, []);

  const markVariationCompleted = useCallback((variationId: string) => {
    setCompletedVariationIds(prev => {
      if (prev.includes(variationId)) return prev;
      const updated = [...prev, variationId];
      saveStringArray(COMPLETED_STORAGE_KEY, updated);
      return updated;
    });
    setFeedbackStatus('completed');
    setFeedbackMessage('Variation mastered!');
    SoundService.playSuccess();
    confetti({
      particleCount: 85,
      spread: 65,
      origin: { y: 0.62 }
    });
  }, []);

  // Build chess.js position:
  // - In 'catalog' view: preview the highlighted opening's signature rootMoves!
  // - In 'course' view: show the current variation up to plyIndex.
  const baseGame = useMemo(() => {
    const c = new Chess();
    if (view === 'catalog') {
      for (const m of selectedOpening.rootMoves) {
        try {
          c.move(m);
        } catch {
          break;
        }
      }
      return c;
    }
    for (let i = 0; i < plyIndex && i < selectedVariation.moves.length; i++) {
      try {
        c.move(selectedVariation.moves[i]);
      } catch {
        break;
      }
    }
    return c;
  }, [view, selectedOpening, selectedVariation, plyIndex]);

  // If user made a legal off-book move, temporarily render that FEN for 500ms before reverting
  const displayGame = useMemo(() => {
    if (view === 'course' && wrongMoveState?.tempFen) {
      try {
        return new Chess(wrongMoveState.tempFen);
      } catch {
        return baseGame;
      }
    }
    return baseGame;
  }, [view, baseGame, wrongMoveState]);

  // Compute last move highlight
  const lastMove = useMemo(() => {
    const moveList = view === 'catalog' ? selectedOpening.rootMoves : selectedVariation.moves;
    const count = view === 'catalog' ? selectedOpening.rootMoves.length : plyIndex;
    if (count === 0) return null;
    const temp = new Chess();
    for (let i = 0; i < count - 1 && i < moveList.length; i++) {
      try {
        temp.move(moveList[i]);
      } catch {
        return null;
      }
    }
    try {
      const m = temp.move(moveList[count - 1]);
      return m ? { from: m.from as Square, to: m.to as Square } : null;
    } catch {
      return null;
    }
  }, [view, selectedOpening, selectedVariation, plyIndex]);

  // Compute next book move's from/to for Learn-mode guided arrow
  const nextBookMove = useMemo(() => {
    if (view !== 'course' || plyIndex >= selectedVariation.moves.length) return null;
    const expectedSan = selectedVariation.moves[plyIndex];
    const temp = new Chess(baseGame.fen());
    try {
      const m = temp.move(expectedSan);
      return m ? { from: m.from as Square, to: m.to as Square, san: m.san } : null;
    } catch {
      return null;
    }
  }, [view, baseGame, selectedVariation, plyIndex]);

  // Compute board arrows
  const boardArrows = useMemo<BoardArrow[]>(() => {
    if (view === 'catalog') {
      return lastMove ? [{ from: lastMove.from, to: lastMove.to, color: '#81b64c' }] : [];
    }
    if (hintArrow) return [hintArrow];
    if (mode === 'learn' && nextBookMove && !isOpponentThinking && !wrongMoveState) {
      return [{ from: nextBookMove.from, to: nextBookMove.to, color: '#22c55e' }];
    }
    return [];
  }, [view, lastMove, hintArrow, mode, nextBookMove, isOpponentThinking, wrongMoveState]);

  const captured = useMemo(() => getCapturedPieces(displayGame.fen()), [displayGame]);

  // Helper to schedule opponent's automatic book move after 400ms
  const scheduleOpponentMove = useCallback(
    (variation: Variation, nextPly: number, targetMode: 'learn' | 'practice') => {
      if (nextPly >= variation.moves.length) {
        if (targetMode === 'practice') {
          markVariationCompleted(variation.id);
        } else {
          setFeedbackStatus('completed');
          setFeedbackMessage('Tutorial complete! Click Practice to test yourself without arrows.');
          SoundService.playSuccess();
        }
        return;
      }

      setIsOpponentThinking(true);
      opponentTimerRef.current = setTimeout(() => {
        opponentTimerRef.current = null;
        const c = new Chess();
        for (let i = 0; i < nextPly; i++) {
          c.move(variation.moves[i]);
        }
        try {
          const oppMove = c.move(variation.moves[nextPly]);
          if (oppMove) {
            playMoveAudio(c, oppMove);
          }
        } catch {
          // ignore
        }

        const afterOppPly = nextPly + 1;
        setPlyIndex(afterOppPly);
        setIsOpponentThinking(false);

        if (afterOppPly >= variation.moves.length) {
          if (targetMode === 'practice') {
            markVariationCompleted(variation.id);
          } else {
            setFeedbackStatus('completed');
            setFeedbackMessage('Tutorial complete! Click Practice to test yourself without arrows.');
            SoundService.playSuccess();
          }
        }
      }, 400);
    },
    [markVariationCompleted]
  );

  // Initialize / reset a variation inside the course
  const initializeLine = useCallback(
    (opening: Opening, variation: Variation, targetMode: 'learn' | 'practice') => {
      clearTimers();
      setPlyIndex(0);
      setHintArrow(null);
      setWrongMoveState(null);
      setFeedbackStatus('idle');
      setFeedbackMessage('');
      setBoardOrientation(opening.side);

      // If the opening is for Black, trigger White's first book move after 400ms in BOTH Learn and Practice modes
      if (opening.side === 'black' && variation.moves.length > 0) {
        scheduleOpponentMove(variation, 0, targetMode);
      }
    },
    [clearTimers, scheduleOpponentMove]
  );

  // Catalog actions: Highlight an opening on the preview board
  const handleHighlightOpening = useCallback(
    (opening: Opening) => {
      clearTimers();
      setSelectedOpening(opening);
      setSelectedVariation(opening.variations[0]);
      setBoardOrientation(opening.side);
      SoundService.playMove();
    },
    [clearTimers]
  );

  // Catalog action: Enter the Learn / Practice Course for an opening (and optional specific variation & mode)
  const handleEnterCourse = useCallback(
    (
      opening: Opening,
      targetMode: 'learn' | 'practice' = 'learn',
      targetVariation?: Variation
    ) => {
      const chosenVar = targetVariation || opening.variations[0];
      markOpeningStarted(opening.id);
      setSelectedOpening(opening);
      setSelectedVariation(chosenVar);
      setMode(targetMode);
      setView('course');
      initializeLine(opening, chosenVar, targetMode);
    },
    [markOpeningStarted, initializeLine]
  );

  const handleBackToCatalog = useCallback(() => {
    clearTimers();
    setHintArrow(null);
    setWrongMoveState(null);
    setFeedbackStatus('idle');
    setFeedbackMessage('');
    setView('catalog');
    setBoardOrientation(selectedOpening.side);
  }, [clearTimers, selectedOpening.side]);

  // Inside-course opening/variation/mode switching
  const handleSelectOpeningInCourse = useCallback(
    (opening: Opening) => {
      const firstVar = opening.variations[0];
      markOpeningStarted(opening.id);
      setSelectedOpening(opening);
      setSelectedVariation(firstVar);
      initializeLine(opening, firstVar, mode);
    },
    [markOpeningStarted, mode, initializeLine]
  );

  const handleSelectVariation = useCallback(
    (variation: Variation) => {
      setSelectedVariation(variation);
      initializeLine(selectedOpening, variation, mode);
    },
    [selectedOpening, mode, initializeLine]
  );

  const handleChangeMode = useCallback(
    (nextMode: 'learn' | 'practice') => {
      if (nextMode === mode) return;
      setMode(nextMode);
      initializeLine(selectedOpening, selectedVariation, nextMode);
    },
    [mode, selectedOpening, selectedVariation, initializeLine]
  );

  const handleStartPracticeCta = useCallback(() => {
    setMode('practice');
    initializeLine(selectedOpening, selectedVariation, 'practice');
  }, [selectedOpening, selectedVariation, initializeLine]);

  const handleResetLine = useCallback(() => {
    initializeLine(selectedOpening, selectedVariation, mode);
  }, [selectedOpening, selectedVariation, mode, initializeLine]);

  const handleNextVariation = useCallback(() => {
    const idx = selectedOpening.variations.findIndex(v => v.id === selectedVariation.id);
    if (idx >= 0 && idx < selectedOpening.variations.length - 1) {
      const nextVar = selectedOpening.variations[idx + 1];
      setSelectedVariation(nextVar);
      initializeLine(selectedOpening, nextVar, mode);
    }
  }, [selectedOpening, selectedVariation, mode, initializeLine]);

  // Learn mode stepping
  const handleStepMove = useCallback(
    (dir: 'start' | 'prev' | 'next' | 'end') => {
      clearTimers();
      setHintArrow(null);
      setWrongMoveState(null);
      setFeedbackStatus('idle');
      setFeedbackMessage('');

      setPlyIndex(prev => {
        let next = prev;
        if (dir === 'start') next = 0;
        else if (dir === 'prev') next = Math.max(0, prev - 1);
        else if (dir === 'next') next = Math.min(selectedVariation.moves.length, prev + 1);
        else if (dir === 'end') next = selectedVariation.moves.length;

        if (next !== prev) {
          if (next > 0) {
            const c = new Chess();
            for (let i = 0; i < next - 1; i++) c.move(selectedVariation.moves[i]);
            const m = c.move(selectedVariation.moves[next - 1]);
            if (m) playMoveAudio(c, m);
          } else {
            SoundService.playMove();
          }
        }
        return next;
      });
    },
    [clearTimers, selectedVariation]
  );

  const handleJumpToPly = useCallback(
    (targetPly: number) => {
      clearTimers();
      setHintArrow(null);
      setWrongMoveState(null);
      setFeedbackStatus('idle');
      setFeedbackMessage('');
      const clamped = Math.max(0, Math.min(selectedVariation.moves.length, targetPly));
      setPlyIndex(clamped);
      SoundService.playMove();
    },
    [clearTimers, selectedVariation]
  );

  // Hint button: read expected next move (from -> to) and show directional arrow
  const handleShowHint = useCallback(() => {
    if (view !== 'course' || plyIndex >= selectedVariation.moves.length || isOpponentThinking) return;
    const expectedSan = selectedVariation.moves[plyIndex];
    const temp = new Chess(baseGame.fen());
    try {
      const m = temp.move(expectedSan);
      if (m) {
        setHintArrow({
          from: m.from,
          to: m.to,
          color: '#f59e0b'
        });
        setFeedbackStatus('hint');
        setFeedbackMessage(`Hint: Play ${expectedSan} (${m.from} → ${m.to})`);
      }
    } catch {
      // ignore
    }
  }, [view, plyIndex, selectedVariation, isOpponentThinking, baseGame]);

  // Core Move Handler (Works in BOTH Learn Mode guided playback and Practice Mode interactive drill)
  const handleBoardMove = useCallback(
    (from: Square, to: Square, promotion?: PieceSymbol): boolean => {
      if (view !== 'course') return false;
      if (isOpponentThinking || wrongMoveState) return false;
      if (plyIndex >= selectedVariation.moves.length) return false;

      const playerSideCode = selectedOpening.side === 'white' ? 'w' : 'b';
      if (mode === 'practice' && baseGame.turn() !== playerSideCode) return false;

      const expectedSan = selectedVariation.moves[plyIndex];
      const expectedCheck = new Chess(baseGame.fen());
      let expectedMoveObj: { from: string; to: string; san: string; promotion?: string } | null =
        null;
      try {
        expectedMoveObj = expectedCheck.move(expectedSan);
      } catch {
        return false;
      }

      const attemptChess = new Chess(baseGame.fen());
      let attemptedMove: ReturnType<Chess['move']> | null = null;
      try {
        attemptedMove = attemptChess.move({
          from,
          to,
          promotion: promotion || 'q'
        });
      } catch {
        attemptedMove = null;
      }

      const isExactBookMove =
        attemptedMove !== null &&
        expectedMoveObj !== null &&
        (attemptedMove.san === expectedSan ||
          (attemptedMove.from === expectedMoveObj.from &&
            attemptedMove.to === expectedMoveObj.to &&
            (!expectedMoveObj.promotion || attemptedMove.promotion === expectedMoveObj.promotion)));

      if (isExactBookMove && attemptedMove) {
        setHintArrow(null);
        setWrongMoveState(null);
        setFeedbackStatus('correct');
        setFeedbackMessage('');

        playMoveAudio(attemptChess, attemptedMove);

        const nextPly = plyIndex + 1;
        setPlyIndex(nextPly);

        if (nextPly >= selectedVariation.moves.length) {
          if (mode === 'practice') {
            markVariationCompleted(selectedVariation.id);
          } else {
            setFeedbackStatus('completed');
            setFeedbackMessage('Tutorial complete! Switch to Practice to test yourself.');
            SoundService.playSuccess();
          }
        } else {
          const nextTurnIsPlayer = attemptChess.turn() === playerSideCode;
          if (!nextTurnIsPlayer) {
            scheduleOpponentMove(selectedVariation, nextPly, mode);
          }
        }
        return true;
      }

      // Wrong / illegal / off-book move -> red flash + revert after 500ms
      SoundService.playError();
      setFeedbackStatus('wrong');
      setFeedbackMessage(
        mode === 'learn'
          ? `Follow the green arrow — play ${expectedSan}.`
          : 'Wrong move for this line — try again.'
      );

      const tempFen = attemptedMove ? attemptChess.fen() : null;
      setWrongMoveState({
        tempFen,
        targetSquare: to
      });

      if (revertTimerRef.current) clearTimeout(revertTimerRef.current);
      revertTimerRef.current = setTimeout(() => {
        revertTimerRef.current = null;
        setWrongMoveState(null);
      }, 500);

      return attemptedMove !== null;
    },
    [
      view,
      mode,
      isOpponentThinking,
      wrongMoveState,
      plyIndex,
      selectedVariation,
      selectedOpening.side,
      baseGame,
      markVariationCompleted,
      scheduleOpponentMove
    ]
  );

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key.toLowerCase() === 'f') {
        setBoardOrientation(o => (o === 'white' ? 'black' : 'white'));
        return;
      }
      if (view === 'course' && mode === 'learn') {
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          handleStepMove('prev');
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          handleStepMove('next');
        } else if (e.key === 'Home' || e.key === 'ArrowUp') {
          e.preventDefault();
          handleStepMove('start');
        } else if (e.key === 'End' || e.key === 'ArrowDown') {
          e.preventDefault();
          handleStepMove('end');
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [view, mode, handleStepMove]);

  const variationIndex = selectedOpening.variations.findIndex(v => v.id === selectedVariation.id);
  const hasNextVariation =
    variationIndex >= 0 && variationIndex < selectedOpening.variations.length - 1;
  const isVariationFinished = view === 'course' && plyIndex >= selectedVariation.moves.length;

  const topSide = boardOrientation === 'white' ? 'black' : 'white';
  const bottomSide = boardOrientation;
  const completedSet = useMemo(() => new Set(completedVariationIds), [completedVariationIds]);

  return (
    <div className="w-full h-full grid grid-cols-1 lg:grid-cols-[290px_minmax(0,1fr)_280px] xl:grid-cols-[320px_minmax(0,1fr)_310px] 2xl:grid-cols-[340px_minmax(0,1fr)_330px] gap-4 items-stretch">
      {/* ================================================= */}
      {/* LEFT PANEL: Catalog Directory OR Course Timeline  */}
      {/* ================================================= */}
      <div className="w-full h-full min-h-0">
        {view === 'catalog' ? (
          <OpeningCatalogPanel
            openings={OPENINGS}
            highlightedOpening={selectedOpening}
            completedVariationIds={completedVariationIds}
            startedOpeningIds={startedOpeningIds}
            onHighlightOpening={handleHighlightOpening}
            onStartCourse={op => handleEnterCourse(op, 'learn')}
          />
        ) : (
          <OpeningTimelinePanel
            openings={OPENINGS}
            selectedOpening={selectedOpening}
            selectedVariation={selectedVariation}
            mode={mode}
            completedVariationIds={completedVariationIds}
            onBackToCatalog={handleBackToCatalog}
            onChangeMode={handleChangeMode}
            onSelectOpening={handleSelectOpeningInCourse}
            onSelectVariation={handleSelectVariation}
            onStartPracticeCta={handleStartPracticeCta}
          />
        )}
      </div>

      {/* ================================================= */}
      {/* CENTER PANEL: Existing ChessBoardContainer        */}
      {/* ================================================= */}
      <div className="flex flex-col items-center justify-center w-full h-full min-h-0 min-w-0">
        <div className="w-[min(100%,calc(100dvh-152px))] flex flex-col">
          {/* Top Bar: Opponent Side */}
          <div className="w-full flex items-center justify-between pb-1 px-1 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded bg-[#312e2b] border border-zinc-700/60 flex items-center justify-center text-sm shadow-sm">
              {topSide === 'black' ? '♟️' : '♙'}
            </div>
            <span className="font-bold text-white text-xs capitalize">
              {topSide === selectedOpening.side ? 'You' : 'Book Opponent'} ({topSide})
            </span>

            <div className="flex items-center gap-0.5 ml-1.5 text-zinc-400 text-sm">
              {(topSide === 'black' ? captured.blackCaptured : captured.whiteCaptured).map(
                (p, idx) => (
                  <span key={idx} className="leading-none text-white opacity-85">
                    {PIECE_ICONS[p] || p}
                  </span>
                )
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-[#1a1916] border border-[#312e2b] text-emerald-400">
              {selectedOpening.eco} • {selectedOpening.name}
            </span>
            <button
              onClick={() => setBoardOrientation(o => (o === 'white' ? 'black' : 'white'))}
              className="p-1 rounded bg-[#312e2b] hover:bg-[#3d3a36] text-zinc-300 transition flex items-center gap-1 text-[11px]"
              title="Flip Board (F)"
            >
              <ArrowLeftRight className="w-3.5 h-3.5" />
              <span>Flip</span>
            </button>
          </div>
        </div>

          {/* Reused ChessBoardContainer */}
          <div className="w-full relative">
            <ChessBoardContainer
              game={displayGame}
              boardOrientation={boardOrientation}
              arrows={boardArrows}
              onPlayerMove={handleBoardMove}
              isEngineThinking={view === 'catalog' || isOpponentThinking || !!wrongMoveState}
              playerColor={selectedOpening.side === 'white' ? 'w' : 'b'}
              allowBothSides={view === 'course' && mode === 'learn'}
              lastMove={lastMove}
              wrongMoveSquare={view === 'course' ? wrongMoveState?.targetSquare || null : null}
              maxWidthClass="max-w-full"
              boardTheme={boardTheme}
            />
          </div>

          {/* Bottom Bar: Player Side + Status Pill */}
          <div className="w-full flex items-center justify-between pt-1.5 px-1 text-xs min-h-[32px]">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded bg-[#312e2b] border border-zinc-700/60 flex items-center justify-center text-sm shadow-sm">
              {bottomSide === 'white' ? '♙' : '♟️'}
            </div>
            <span className="font-bold text-white text-xs capitalize">
              {bottomSide === selectedOpening.side ? 'You' : 'Book Opponent'} ({bottomSide})
            </span>

            <div className="flex items-center gap-0.5 ml-1.5 text-zinc-400 text-sm">
              {(bottomSide === 'white' ? captured.whiteCaptured : captured.blackCaptured).map(
                (p, idx) => (
                  <span key={idx} className="leading-none text-zinc-300 opacity-85">
                    {PIECE_ICONS[p] || p}
                  </span>
                )
              )}
            </div>
          </div>

          <div>
            {view === 'catalog' ? (
              <span className="text-[11px] font-semibold text-zinc-400">
                Previewing signature setup — click <span className="text-[#81b64c] font-bold">Start Course</span> to begin
              </span>
            ) : feedbackStatus === 'wrong' ? (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-500/20 border border-red-500/40 text-red-300 text-[11px] font-bold">
                <AlertCircle className="w-3.5 h-3.5 text-red-400" />
                {feedbackMessage || 'Wrong move for this line — try again.'}
              </span>
            ) : isVariationFinished ? (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-[11px] font-bold">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                {mode === 'practice' ? 'Line Mastered!' : 'Line Complete!'}
              </span>
            ) : null}
          </div>
          </div>
        </div>
      </div>

      {/* ================================================= */}
      {/* RIGHT PANEL: Course Preview OR Move Line Controls */}
      {/* ================================================= */}
      <div className="w-full h-full min-h-0">
        {view === 'catalog' ? (
          /* Course Syllabus Preview Card when browsing the Catalog */
          <div className="flex flex-col h-full bg-[#21201d] border border-[#312e2b] rounded-xl overflow-hidden shadow-2xl">
            <div className="p-4 bg-[#262522] border-b border-[#312e2b]">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-[#181715] text-emerald-400 border border-emerald-500/30">
                  {selectedOpening.eco}
                </span>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-[#2f2d29] border border-[#3d3a36] text-zinc-200 capitalize">
                  Play as {selectedOpening.side}
                </span>
              </div>
              <h3 className="text-base font-extrabold text-white mt-2">
                {selectedOpening.name}
              </h3>
              <p className="text-xs text-zinc-300 mt-1.5 leading-relaxed">
                {selectedOpening.description}
              </p>

              {/* Signature starting moves pill */}
              <div className="mt-3 p-2 rounded-lg bg-[#1a1916] border border-[#2f2d29] flex items-center gap-2 flex-wrap">
                <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                  Signature:
                </span>
                <span className="text-xs font-mono font-bold text-[#9ad15e]">
                  {selectedOpening.rootMoves
                    .map((m, i) => (i % 2 === 0 ? `${Math.floor(i / 2) + 1}.${m}` : m))
                    .join(' ')}
                </span>
              </div>
            </div>

            {/* Course Variations Syllabus List */}
            <div className="flex-1 overflow-y-auto p-3.5 space-y-2 bg-[#1a1916]">
              <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-zinc-400 px-1">
                <span>Included Lines ({selectedOpening.variations.length})</span>
                <span>Click any line to start</span>
              </div>

              {selectedOpening.variations.map(v => {
                const isDone = completedSet.has(v.id);
                return (
                  <button
                    key={v.id}
                    onClick={() => handleEnterCourse(selectedOpening, 'learn', v)}
                    className="w-full text-left p-2.5 rounded-lg bg-[#21201d] hover:bg-[#2b2a26] border border-[#2f2d29] hover:border-[#4b4843] transition flex items-center justify-between gap-2 group"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-zinc-200 group-hover:text-white truncate flex items-center gap-1.5">
                        {isDone && (
                          <span className="w-3.5 h-3.5 rounded-full bg-[#48b897] flex items-center justify-center shrink-0">
                            <Check className="w-2.5 h-2.5 text-[#181715] stroke-[3.5]" />
                          </span>
                        )}
                        <span className="truncate">{v.title}</span>
                      </div>
                      <div className="text-[10px] text-zinc-500 mt-0.5">
                        {Math.ceil(v.moves.length / 2)} moves • Level {v.level}
                      </div>
                    </div>
                    <Play className="w-3.5 h-3.5 text-zinc-500 group-hover:text-[#81b64c] shrink-0 transition" />
                  </button>
                );
              })}
            </div>

            {/* Quick Start Buttons: Learn | Practice */}
            <div className="p-3.5 bg-[#1e1d1a] border-t border-[#312e2b] grid grid-cols-2 gap-2">
              <button
                onClick={() => handleEnterCourse(selectedOpening, 'learn')}
                className="py-2.5 px-3 rounded-xl bg-[#81b64c] hover:bg-[#95c95e] text-white font-extrabold text-xs flex items-center justify-center gap-1.5 shadow-md transition"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Learn Lines</span>
              </button>

              <button
                onClick={() => handleEnterCourse(selectedOpening, 'practice')}
                className="py-2.5 px-3 rounded-xl bg-[#3d7a68] hover:bg-[#478e79] text-white font-extrabold text-xs flex items-center justify-center gap-1.5 shadow-md transition"
              >
                <Trophy className="w-3.5 h-3.5" />
                <span>Practice Drill</span>
              </button>
            </div>
          </div>
        ) : (
          <OpeningRightPanel
            opening={selectedOpening}
            variation={selectedVariation}
            mode={mode}
            plyIndex={plyIndex}
            isOpponentThinking={isOpponentThinking}
            isCompleted={isVariationFinished}
            feedbackStatus={feedbackStatus}
            feedbackMessage={feedbackMessage}
            onJumpToPly={handleJumpToPly}
            onStepMove={handleStepMove}
            onShowHint={handleShowHint}
            onResetLine={handleResetLine}
            onNextVariation={handleNextVariation}
            hasNextVariation={hasNextVariation}
          />
        )}
      </div>
    </div>
  );
};
