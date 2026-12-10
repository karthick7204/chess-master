import { Chess, Square } from 'chess.js';
import { MoveQuality, PieceColor } from '../types/chess';
import { ChessAnalysisEngine } from './stockfishEngine';
import { findOpeningByMoves } from '../data/openings';

export interface ReviewedMove {
  ply: number; // 1-based ply index
  moveNumber: number;
  color: PieceColor;
  from: Square;
  to: Square;
  san: string;
  fenBefore: string;
  fenAfter: string;
  evalBefore: number; // in pawns from White's perspective
  evalAfter: number;  // in pawns from White's perspective
  cpLoss: number;     // centipawns lost by the mover (>= 0)
  accuracy: number;   // 0..100 for this move
  quality: MoveQuality;
  bestMove: { from: Square; to: Square; san: string } | null;
}

export interface QualityCounts {
  book: number;
  best: number;
  excellent: number;
  good: number;
  inaccuracy: number;
  mistake: number;
  blunder: number;
}

export interface GameReviewReport {
  moves: ReviewedMove[];
  evalSeries: number[]; // eval at ply 0..N (length = moves.length + 1)
  whiteAccuracy: number;
  blackAccuracy: number;
  whiteCounts: QualityCounts;
  blackCounts: QualityCounts;
  keyMomentPlies: number[]; // plies that are mistakes or blunders
}

function emptyCounts(): QualityCounts {
  return {
    book: 0,
    best: 0,
    excellent: 0,
    good: 0,
    inaccuracy: 0,
    mistake: 0,
    blunder: 0
  };
}

// Converts centipawn eval (White's perspective) to win probability 0..100
function evalToWinChance(evalPawns: number): number {
  const cp = Math.max(-1500, Math.min(1500, evalPawns * 100));
  return 50 + 50 * (2 / (1 + Math.exp(-0.00368208 * cp)) - 1);
}

function computeMoveAccuracy(winChanceBefore: number, winChanceAfter: number): number {
  const drop = Math.max(0, winChanceBefore - winChanceAfter);
  const raw = 103.1668 * Math.exp(-0.04354 * drop) - 3.1669;
  return Math.max(0, Math.min(100, raw));
}

function classifyMove(
  isBook: boolean,
  isExactBest: boolean,
  cpLoss: number
): MoveQuality {
  if (isBook) return 'book';
  if (isExactBest || cpLoss <= 15) return 'best';
  if (cpLoss <= 45) return 'excellent';
  if (cpLoss <= 95) return 'good';
  if (cpLoss <= 185) return 'inaccuracy';
  if (cpLoss <= 340) return 'mistake';
  return 'blunder';
}

export function analyzeGameForReview(
  fenHistory: string[],
  movesRecord: { from: Square; to: Square; san: string }[]
): GameReviewReport {
  const reviewedMoves: ReviewedMove[] = [];
  const evalSeries: number[] = [];
  const whiteCounts = emptyCounts();
  const blackCounts = emptyCounts();
  const whiteAccs: number[] = [];
  const blackAccs: number[] = [];
  const keyMomentPlies: number[] = [];

  if (fenHistory.length === 0 || movesRecord.length === 0) {
    return {
      moves: [],
      evalSeries: [0],
      whiteAccuracy: 100,
      blackAccuracy: 100,
      whiteCounts,
      blackCounts,
      keyMomentPlies: []
    };
  }

  // Initial position evaluation (ply 0)
  const startChess = new Chess(fenHistory[0]);
  let prevEval = ChessAnalysisEngine.evaluatePosition(startChess);
  evalSeries.push(prevEval);

  const sanPrefix: string[] = [];

  for (let i = 0; i < movesRecord.length; i++) {
    const move = movesRecord[i];
    const fenBefore = fenHistory[i];
    const fenAfter = fenHistory[i + 1];
    if (!fenBefore || !fenAfter) break;

    const ply = i + 1;
    const moveNumber = Math.ceil(ply / 2);
    const color: PieceColor = i % 2 === 0 ? 'w' : 'b';

    sanPrefix.push(move.san);
    const isBook = ply <= 10 && findOpeningByMoves(sanPrefix) !== null;

    const chessBefore = new Chess(fenBefore);
    const chessAfter = new Chess(fenAfter);

    // Best move from position before (depth 2 for fast, responsive review)
    let bestMove: { from: Square; to: Square; san: string } | null = null;
    try {
      const res = ChessAnalysisEngine.getBestMove(chessBefore, 2);
      if (res?.bestMove) {
        bestMove = {
          from: res.bestMove.from as Square,
          to: res.bestMove.to as Square,
          san: res.bestMove.san
        };
      }
    } catch {
      bestMove = null;
    }

    const evalAfter = ChessAnalysisEngine.evaluatePosition(chessAfter);
    evalSeries.push(evalAfter);

    // Centipawn loss from the mover's perspective
    const moverEvalBefore = color === 'w' ? prevEval : -prevEval;
    const moverEvalAfter = color === 'w' ? evalAfter : -evalAfter;
    const cpLoss = Math.max(0, Math.round((moverEvalBefore - moverEvalAfter) * 100));

    const isExactBest =
      bestMove !== null &&
      ((bestMove.from === move.from && bestMove.to === move.to) || bestMove.san === move.san);

    const quality = classifyMove(isBook, isExactBest, cpLoss);

    const winBefore = evalToWinChance(moverEvalBefore);
    const winAfter = evalToWinChance(moverEvalAfter);
    const accuracy = isBook || isExactBest ? 100 : computeMoveAccuracy(winBefore, winAfter);

    if (color === 'w') {
      whiteCounts[quality]++;
      whiteAccs.push(accuracy);
    } else {
      blackCounts[quality]++;
      blackAccs.push(accuracy);
    }

    if (quality === 'mistake' || quality === 'blunder') {
      keyMomentPlies.push(ply);
    }

    reviewedMoves.push({
      ply,
      moveNumber,
      color,
      from: move.from,
      to: move.to,
      san: move.san,
      fenBefore,
      fenAfter,
      evalBefore: prevEval,
      evalAfter,
      cpLoss,
      accuracy,
      quality,
      bestMove
    });

    prevEval = evalAfter;
  }

  const avg = (arr: number[]) =>
    arr.length === 0 ? 100 : Math.round((arr.reduce((a, b) => a + b, 0) / arr.length) * 10) / 10;

  return {
    moves: reviewedMoves,
    evalSeries,
    whiteAccuracy: avg(whiteAccs),
    blackAccuracy: avg(blackAccs),
    whiteCounts,
    blackCounts,
    keyMomentPlies
  };
}
