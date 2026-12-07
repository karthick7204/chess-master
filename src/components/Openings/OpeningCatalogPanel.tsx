import React, { useState, useMemo } from 'react';
import { Chess } from 'chess.js';
import { Opening } from '../../data/openings';
import {
  BookOpen,
  Check,
  ChevronDown,
  Crown,
  List,
  Search,
  Volume2,
  VolumeX
} from 'lucide-react';

interface OpeningCatalogPanelProps {
  openings: Opening[];
  highlightedOpening: Opening;
  completedVariationIds: string[];
  startedOpeningIds: string[];
  onHighlightOpening: (opening: Opening) => void;
  onStartCourse: (opening: Opening) => void;
}

const PIECE_GLYPHS: Record<string, string> = {
  wp: '♙',
  wn: '♘',
  wb: '♗',
  wr: '♖',
  wq: '♕',
  wk: '♔',
  bp: '♟',
  bn: '♞',
  bb: '♝',
  br: '♜',
  bq: '♛',
  bk: '♚'
};

// Renders a real 4x4 cropped central window (c..f, ranks 6..3 or flipped for Black) of the opening's signature position!
export const OpeningPositionMiniBoard: React.FC<{ opening: Opening }> = ({ opening }) => {
  const cells = useMemo(() => {
    const chess = new Chess();
    for (const m of opening.rootMoves) {
      try {
        chess.move(m);
      } catch {
        break;
      }
    }
    const board = chess.board(); // [0] = rank 8, [7] = rank 1; col [0] = file a, [7] = file h
    // Center crop: ranks 6..3 (rows 2..5), files c..f (cols 2..5)
    // If black opening, flip perspective so black is at bottom!
    const rows = opening.side === 'black' ? [5, 4, 3, 2] : [2, 3, 4, 5];
    const cols = opening.side === 'black' ? [5, 4, 3, 2] : [2, 3, 4, 5];

    const grid: { key: string; isLight: boolean; pieceKey: string | null }[] = [];
    for (const r of rows) {
      for (const c of cols) {
        const sq = board[r][c];
        grid.push({
          key: `${r}-${c}`,
          isLight: (r + c) % 2 === 0,
          pieceKey: sq ? `${sq.color}${sq.type}` : null
        });
      }
    }
    return grid;
  }, [opening]);

  return (
    <div className="w-[68px] h-[68px] rounded-md overflow-hidden grid grid-cols-4 grid-rows-4 shrink-0 border border-black/50 shadow-md">
      {cells.map(cell => (
        <div
          key={cell.key}
          className={`flex items-center justify-center text-[13px] leading-none select-none ${
            cell.isLight ? 'bg-[#ebecd0]' : 'bg-[#739552]'
          }`}
        >
          {cell.pieceKey && (
            <span
              className={
                cell.pieceKey.startsWith('w')
                  ? 'text-white drop-shadow-[0_1px_1.5px_rgba(0,0,0,0.9)] font-bold'
                  : 'text-zinc-900 drop-shadow-[0_1px_0px_rgba(255,255,255,0.35)] font-bold'
              }
            >
              {PIECE_GLYPHS[cell.pieceKey]}
            </span>
          )}
        </div>
      ))}
    </div>
  );
};

export const OpeningCatalogPanel: React.FC<OpeningCatalogPanelProps> = ({
  openings,
  highlightedOpening,
  completedVariationIds,
  startedOpeningIds,
  onHighlightOpening,
  onStartCourse
}) => {
  const [catalogTab, setCatalogTab] = useState<'all' | 'yours'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sideFilter, setSideFilter] = useState<'all' | 'white' | 'black'>('all');
  const [sortBy, setSortBy] = useState<'popular' | 'beginner' | 'az'>('popular');
  const [isSideMenuOpen, setIsSideMenuOpen] = useState(false);
  const [isSortMenuOpen, setIsSortMenuOpen] = useState(false);
  const [coachMuted, setCoachMuted] = useState(false);

  const completedSet = useMemo(() => new Set(completedVariationIds), [completedVariationIds]);
  const startedSet = useMemo(() => new Set(startedOpeningIds), [startedOpeningIds]);

  const filteredOpenings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = openings.filter(op => {
      if (catalogTab === 'yours') {
        const hasProgress =
          startedSet.has(op.id) || op.variations.some(v => completedSet.has(v.id));
        if (!hasProgress) return false;
      }
      if (sideFilter !== 'all' && op.side !== sideFilter) return false;
      if (
        q &&
        !op.name.toLowerCase().includes(q) &&
        !op.eco.toLowerCase().includes(q) &&
        !op.description.toLowerCase().includes(q) &&
        !op.variations.some(v => v.title.toLowerCase().includes(q))
      ) {
        return false;
      }
      return true;
    });

    if (sortBy === 'beginner') {
      return [...list].sort((a, b) => a.difficulty - b.difficulty);
    }
    if (sortBy === 'az') {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    // Popular: recommended first, preserving catalog order
    return [...list].sort((a, b) => Number(!!b.recommended) - Number(!!a.recommended));
  }, [openings, catalogTab, searchQuery, sideFilter, sortBy, startedSet, completedSet]);

  const coachMessage =
    highlightedOpening.coachBlurb ||
    `Let's check out ${highlightedOpening.name} — ${highlightedOpening.description}`;

  return (
    <div className="flex flex-col h-full bg-[#21201d] border border-[#312e2b] rounded-xl overflow-hidden shadow-2xl select-none">
      {/* Top Header: Book Icon + Openings BETA + Sound Icon */}
      <div className="px-4 py-3 bg-[#1d1c19] border-b border-[#2e2c28] flex items-center justify-between">
        <div className="w-6" />
        <div className="flex items-center gap-2">
          <span className="w-6 h-6 rounded-full bg-[#8b6b4a] flex items-center justify-center text-white shadow">
            <BookOpen className="w-3.5 h-3.5" />
          </span>
          <h2 className="text-sm font-extrabold text-white tracking-wide">Openings</h2>
          <span className="px-1.5 py-0.5 rounded bg-[#2d333d] text-[#9eb2d1] text-[9px] font-extrabold tracking-wider uppercase">
            BETA
          </span>
        </div>
        <button
          onClick={() => setCoachMuted(m => !m)}
          className="text-zinc-400 hover:text-white p-1 rounded transition"
          title={coachMuted ? 'Unmute sounds' : 'Mute coach banner'}
        >
          {coachMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </button>
      </div>

      {/* Coach Speech Bubble */}
      <div className="px-4 py-3 bg-[#21201d] flex items-center gap-3">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#3b5249] to-[#24322d] border-2 border-[#4d6e61] flex items-center justify-center text-2xl shrink-0 shadow-md">
          🧑‍🏫
        </div>
        <div className="relative flex-1 bg-white text-zinc-900 rounded-xl px-3.5 py-2.5 text-xs font-semibold leading-snug shadow-md">
          {/* Speech bubble left triangle */}
          <span className="absolute -left-1.5 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rotate-45 rounded-[1px]" />
          <span className="relative z-10">{coachMessage}</span>
        </div>
      </div>

      {/* Sub-Tabs: Your Openings | All */}
      <div className="grid grid-cols-2 border-b border-[#312e2b] bg-[#21201d]">
        <button
          onClick={() => setCatalogTab('yours')}
          className={`relative py-2.5 text-xs font-bold transition ${
            catalogTab === 'yours' ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'
          }`}
        >
          Your Openings
          {catalogTab === 'yours' && (
            <span className="absolute bottom-0 inset-x-0 h-[2.5px] bg-white rounded-t-full" />
          )}
        </button>
        <button
          onClick={() => setCatalogTab('all')}
          className={`relative py-2.5 text-xs font-bold transition ${
            catalogTab === 'all' ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'
          }`}
        >
          All ({openings.length})
          {catalogTab === 'all' && (
            <span className="absolute bottom-0 inset-x-0 h-[2.5px] bg-white rounded-t-full" />
          )}
        </button>
      </div>

      {/* Search + Side Filter + Sort Bar */}
      <div className="px-3.5 pt-3 pb-2 space-y-2 bg-[#21201d]">
        <div className="flex items-center gap-2">
          {/* Search input */}
          <div className="relative flex-1">
            <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search openings"
              className="w-full bg-[#2b2926] text-xs text-white pl-8 pr-3 py-2 rounded-lg border border-[#3a3733] focus:outline-none focus:border-[#81b64c] placeholder:text-zinc-400"
            />
          </div>

          {/* Side filter dropdown */}
          <div className="relative">
            <button
              onClick={() => {
                setIsSideMenuOpen(o => !o);
                setIsSortMenuOpen(false);
              }}
              className="px-3 py-2 rounded-lg bg-[#2b2926] hover:bg-[#35322e] border border-[#3a3733] text-xs font-bold text-zinc-200 flex items-center gap-1.5 transition"
            >
              <Crown className="w-3.5 h-3.5 text-zinc-300" />
              <span className="capitalize">{sideFilter === 'all' ? 'All' : sideFilter}</span>
              <ChevronDown className="w-3.5 h-3.5 text-zinc-400" />
            </button>

            {isSideMenuOpen && (
              <div className="absolute right-0 mt-1 w-32 bg-[#1a1916] border border-[#3d3a36] rounded-lg shadow-2xl z-30 overflow-hidden py-1">
                {(['all', 'white', 'black'] as const).map(s => (
                  <button
                    key={s}
                    onClick={() => {
                      setSideFilter(s);
                      setIsSideMenuOpen(false);
                    }}
                    className={`w-full text-left px-3 py-1.5 text-xs font-semibold flex items-center justify-between transition ${
                      sideFilter === s
                        ? 'bg-[#2e2c28] text-[#81b64c]'
                        : 'text-zinc-300 hover:bg-[#262522]'
                    }`}
                  >
                    <span className="capitalize">
                      {s === 'all' ? 'All Sides' : s === 'white' ? '♙ White' : '♟ Black'}
                    </span>
                    {sideFilter === s && <Check className="w-3.5 h-3.5" />}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Sort selector */}
        <div className="relative inline-block">
          <button
            onClick={() => {
              setIsSortMenuOpen(o => !o);
              setIsSideMenuOpen(false);
            }}
            className="text-xs font-semibold text-zinc-300 hover:text-white flex items-center gap-1 py-0.5 transition"
          >
            <span>
              {sortBy === 'popular'
                ? 'Popular'
                : sortBy === 'beginner'
                ? 'Beginner First'
                : 'A – Z'}
            </span>
            <ChevronDown className="w-3.5 h-3.5 text-zinc-400" />
          </button>

          {isSortMenuOpen && (
            <div className="absolute left-0 mt-1 w-36 bg-[#1a1916] border border-[#3d3a36] rounded-lg shadow-2xl z-30 overflow-hidden py-1">
              {(
                [
                  { id: 'popular', label: 'Popular' },
                  { id: 'beginner', label: 'Beginner First' },
                  { id: 'az', label: 'A – Z' }
                ] as const
              ).map(item => (
                <button
                  key={item.id}
                  onClick={() => {
                    setSortBy(item.id);
                    setIsSortMenuOpen(false);
                  }}
                  className={`w-full text-left px-3 py-1.5 text-xs font-semibold flex items-center justify-between transition ${
                    sortBy === item.id
                      ? 'bg-[#2e2c28] text-[#81b64c]'
                      : 'text-zinc-300 hover:bg-[#262522]'
                  }`}
                >
                  <span>{item.label}</span>
                  {sortBy === item.id && <Check className="w-3.5 h-3.5" />}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Scrollable Openings Cards List */}
      <div className="flex-1 overflow-y-auto px-2.5 pb-2 space-y-1.5">
        {filteredOpenings.length === 0 ? (
          <div className="p-6 text-center space-y-2">
            <p className="text-xs text-zinc-400">
              {catalogTab === 'yours'
                ? 'You haven’t started any openings yet.'
                : `No openings found matching "${searchQuery}".`}
            </p>
            {catalogTab === 'yours' && (
              <button
                onClick={() => setCatalogTab('all')}
                className="px-3 py-1.5 rounded-lg bg-[#81b64c] text-white text-xs font-bold hover:bg-[#95c95e] transition"
              >
                Browse All Openings
              </button>
            )}
          </div>
        ) : (
          filteredOpenings.map(op => {
            const isHighlighted = op.id === highlightedOpening.id;
            const masteredCount = op.variations.filter(v => completedSet.has(v.id)).length;
            const totalCount = op.variations.length;

            return (
              <button
                key={op.id}
                onClick={() => onHighlightOpening(op)}
                onDoubleClick={() => onStartCourse(op)}
                className={`w-full text-left p-2.5 rounded-xl transition flex items-start gap-3 border ${
                  isHighlighted
                    ? 'bg-[#2c2b27] border-[#81b64c]/70 shadow-md'
                    : 'bg-transparent border-transparent hover:bg-[#272622]'
                }`}
              >
                <OpeningPositionMiniBoard opening={op} />

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-[13px] font-extrabold text-white leading-tight">
                      {op.name}
                    </span>
                    {op.recommended && (
                      <span className="px-1.5 py-0.5 rounded bg-[#3b331b] border border-[#5a4c24] text-[#e0b84b] text-[10px] font-bold leading-none">
                        Recommended
                      </span>
                    )}
                  </div>

                  <p className="text-[11px] text-zinc-400 leading-snug line-clamp-2 mt-1">
                    {op.description}
                  </p>

                  <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                    <span className="px-2 py-0.5 rounded bg-[#2f2d29] border border-[#3d3a36] text-[10px] font-bold text-zinc-200 capitalize">
                      {op.side}
                    </span>
                    <span className="text-[10px] text-zinc-500 font-semibold">
                      {totalCount} lines
                    </span>
                    {masteredCount > 0 && (
                      <span className="text-[10px] font-bold text-[#4ec9a3] bg-[#1b332d] px-1.5 py-0.5 rounded border border-[#2a4f45]">
                        {masteredCount}/{totalCount} ✓
                      </span>
                    )}
                  </div>
                </div>
              </button>
            );
          })
        )}
      </div>

      {/* Bottom Sticky CTA: List Icon + Prominent Green "Start Course" Button */}
      <div className="p-3 bg-[#1d1c19] border-t border-[#312e2b] flex items-center gap-2">
        <button
          onClick={() => {
            setCatalogTab('all');
            setSideFilter('all');
            setSearchQuery('');
          }}
          className="w-11 h-11 rounded-xl bg-[#2b2926] hover:bg-[#383531] border border-[#3d3a36] text-zinc-300 flex items-center justify-center shrink-0 transition"
          title="Reset all filters"
        >
          <List className="w-4 h-4" />
        </button>

        <button
          onClick={() => onStartCourse(highlightedOpening)}
          className="flex-1 h-11 rounded-xl bg-[#81b64c] hover:bg-[#95c95e] active:scale-[0.99] text-white font-extrabold text-sm tracking-wide shadow-lg transition flex items-center justify-center"
        >
          Start Course
        </button>
      </div>
    </div>
  );
};
