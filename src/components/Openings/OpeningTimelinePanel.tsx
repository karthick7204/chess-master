import React, { useState, useMemo } from 'react';
import { Opening, Variation } from '../../data/openings';
import {
  ArrowLeft,
  Check,
  ChevronDown,
  Clock,
  Search,
  Sparkles,
  X
} from 'lucide-react';

interface OpeningTimelinePanelProps {
  openings: Opening[];
  selectedOpening: Opening;
  selectedVariation: Variation;
  mode: 'learn' | 'practice';
  completedVariationIds: string[];
  onBackToCatalog: () => void;
  onChangeMode: (mode: 'learn' | 'practice') => void;
  onSelectOpening: (opening: Opening) => void;
  onSelectVariation: (variation: Variation) => void;
  onStartPracticeCta: () => void;
}

// Mini 4x4 Chess.com-style opening thumbnail
const OpeningMiniBoard: React.FC<{ side: 'white' | 'black' }> = ({ side }) => {
  const squares = [];
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      const isLight = (r + c) % 2 === 0;
      let piece: string | null = null;
      if (side === 'black') {
        if (r === 1 && c === 1) piece = '♙';
        if (r === 3 && c === 3) piece = '♟';
      } else {
        if (r === 1 && c === 2) piece = '♟';
        if (r === 2 && c === 1) piece = '♙';
      }
      squares.push(
        <div
          key={`${r}-${c}`}
          className={`flex items-center justify-center text-[11px] leading-none select-none ${
            isLight ? 'bg-[#ebecd0]' : 'bg-[#739552]'
          }`}
        >
          {piece && (
            <span
              className={
                piece === '♙'
                  ? 'text-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.85)] font-bold'
                  : 'text-zinc-900 drop-shadow-[0_1px_0px_rgba(255,255,255,0.4)] font-bold'
              }
            >
              {piece}
            </span>
          )}
        </div>
      );
    }
  }
  return (
    <div className="w-14 h-14 rounded-md overflow-hidden grid grid-cols-4 grid-rows-4 shrink-0 border border-black/40 shadow-md">
      {squares}
    </div>
  );
};

// Signal bars indicating opening difficulty (1..3)
const DifficultyBars: React.FC<{ level: 1 | 2 | 3 }> = ({ level }) => (
  <div
    className="flex items-end gap-[2px] h-3.5 shrink-0"
    title={level === 1 ? 'Beginner Friendly' : level === 2 ? 'Intermediate' : 'Advanced'}
  >
    <span className={`w-[3px] h-1.5 rounded-xs ${level >= 1 ? 'bg-zinc-400' : 'bg-zinc-700'}`} />
    <span className={`w-[3px] h-2.5 rounded-xs ${level >= 2 ? 'bg-zinc-400' : 'bg-zinc-700'}`} />
    <span className={`w-[3px] h-3.5 rounded-xs ${level >= 3 ? 'bg-zinc-400' : 'bg-zinc-700'}`} />
  </div>
);

export const OpeningTimelinePanel: React.FC<OpeningTimelinePanelProps> = ({
  openings,
  selectedOpening,
  selectedVariation,
  mode,
  completedVariationIds,
  onBackToCatalog,
  onChangeMode,
  onSelectOpening,
  onSelectVariation,
  onStartPracticeCta
}) => {
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [sideFilter, setSideFilter] = useState<'all' | 'white' | 'black'>('all');

  const completedSet = useMemo(() => new Set(completedVariationIds), [completedVariationIds]);

  const openingCompletedCount = useMemo(
    () => selectedOpening.variations.filter(v => completedSet.has(v.id)).length,
    [selectedOpening, completedSet]
  );

  const remainingToPractice = selectedOpening.variations.length - openingCompletedCount;
  const isOpeningMastered =
    selectedOpening.variations.length > 0 &&
    openingCompletedCount === selectedOpening.variations.length;

  const filteredOpenings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return openings.filter(op => {
      const matchesSide = sideFilter === 'all' || op.side === sideFilter;
      const matchesQuery =
        !q ||
        op.name.toLowerCase().includes(q) ||
        op.eco.toLowerCase().includes(q) ||
        op.description.toLowerCase().includes(q) ||
        op.variations.some(v => v.title.toLowerCase().includes(q));
      return matchesSide && matchesQuery;
    });
  }, [openings, searchQuery, sideFilter]);

  return (
    <div className="flex flex-col h-full bg-[#21201d] border border-[#312e2b] rounded-xl overflow-hidden shadow-2xl select-none">
      {/* Back to All Openings Bar */}
      <div className="px-3.5 py-2 bg-[#181715] border-b border-[#2e2c28] flex items-center justify-between">
        <button
          onClick={onBackToCatalog}
          className="text-xs font-bold text-zinc-300 hover:text-white flex items-center gap-1.5 transition group"
        >
          <ArrowLeft className="w-3.5 h-3.5 text-zinc-400 group-hover:text-[#81b64c] group-hover:-translate-x-0.5 transition" />
          <span>All Openings</span>
        </button>
        <span className="text-[10px] font-mono text-zinc-500 font-semibold">
          {openingCompletedCount}/{selectedOpening.variations.length} mastered
        </span>
      </div>

      {/* Top Mode Tabs: Learn | Practice [N] */}
      <div className="grid grid-cols-2 bg-[#1c1b18] border-b border-[#312e2b]">
        <button
          onClick={() => onChangeMode('learn')}
          className={`relative py-3 text-xs font-bold tracking-wide transition flex items-center justify-center gap-1.5 ${
            mode === 'learn'
              ? 'text-white'
              : 'text-zinc-400 hover:text-zinc-200'
          }`}
        >
          <span>Learn</span>
          {mode === 'learn' && (
            <span className="absolute bottom-0 inset-x-0 h-[2.5px] bg-white rounded-t-full" />
          )}
        </button>

        <button
          onClick={() => onChangeMode('practice')}
          className={`relative py-3 text-xs font-bold tracking-wide transition flex items-center justify-center gap-2 ${
            mode === 'practice'
              ? 'text-white'
              : 'text-zinc-400 hover:text-zinc-200'
          }`}
        >
          <span>Practice</span>
          <span className="px-1.5 py-0.2 rounded bg-[#32302c] text-[10px] font-extrabold text-zinc-200 leading-4">
            {remainingToPractice > 0 ? remainingToPractice : selectedOpening.variations.length}
          </span>
          {mode === 'practice' && (
            <span className="absolute bottom-0 inset-x-0 h-[2.5px] bg-white rounded-t-full" />
          )}
        </button>
      </div>

      {/* Opening Header Card + Opening Picker Toggle */}
      <div className="p-4 border-b border-[#2e2c28] bg-[#21201d] relative">
        <div className="flex items-start gap-3">
          <OpeningMiniBoard side={selectedOpening.side} />

          <div className="flex-1 min-w-0">
            <button
              onClick={() => setIsPickerOpen(prev => !prev)}
              className="group w-full text-left flex items-center justify-between gap-1.5"
              title="Switch Opening"
            >
              <div className="flex items-center gap-1.5 min-w-0">
                <h2 className="text-[15px] font-extrabold text-white truncate group-hover:text-[#81b64c] transition">
                  {selectedOpening.name}
                </h2>
                <span
                  className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${
                    isOpeningMastered
                      ? 'bg-[#81b64c] text-zinc-950'
                      : 'bg-[#81b64c]/85 text-zinc-950'
                  }`}
                  title={
                    isOpeningMastered
                      ? 'All variations mastered!'
                      : `${openingCompletedCount}/${selectedOpening.variations.length} mastered`
                  }
                >
                  <Check className="w-2.5 h-2.5 stroke-[3.5]" />
                </span>
              </div>

              <span className="p-1 rounded bg-[#2d2b27] group-hover:bg-[#3a3733] text-zinc-300 transition shrink-0">
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${
                    isPickerOpen ? 'rotate-180' : ''
                  }`}
                />
              </span>
            </button>

            <div className="flex items-end justify-between gap-2 mt-1">
              <p className="text-[11.5px] text-zinc-400 leading-snug line-clamp-3">
                {selectedOpening.description}
              </p>
              <DifficultyBars level={selectedOpening.difficulty} />
            </div>
          </div>
        </div>

        {/* Segmented Mastery Progress Bar + Side Pill */}
        <div className="mt-3.5 flex items-center gap-2.5">
          <div className="flex-1 flex items-center gap-[3px] h-2.5 bg-[#191815] p-[2px] rounded-full overflow-hidden border border-[#2d2b28]">
            {selectedOpening.variations.map((v, idx) => {
              const isDone = completedSet.has(v.id);
              const isFirst = idx === 0;
              const isLast = idx === selectedOpening.variations.length - 1;
              return (
                <div
                  key={v.id}
                  title={`${v.title}: ${isDone ? 'Mastered' : 'Not yet completed'}`}
                  className={`flex-1 h-full transition-all duration-300 ${
                    isFirst ? 'rounded-l-full' : ''
                  } ${isLast ? 'rounded-r-full' : ''} ${
                    isDone
                      ? 'bg-gradient-to-r from-[#58c4a5] to-[#42ad8d] shadow-[0_0_8px_rgba(72,184,151,0.45)]'
                      : 'bg-[#33312d]'
                  }`}
                />
              );
            })}
          </div>

          <span className="px-2 py-0.5 rounded bg-[#2f2d29] border border-[#3e3b36] text-[11px] font-bold text-zinc-200 capitalize shrink-0">
            {selectedOpening.side}
          </span>
        </div>

        {/* Searchable Opening Picker Dropdown / Drawer */}
        {isPickerOpen && (
          <div className="mt-3 bg-[#191815] border border-[#3c3934] rounded-xl overflow-hidden shadow-2xl">
            <div className="p-2.5 border-b border-[#2d2b28] space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                  Choose Opening ({openings.length})
                </span>
                <button
                  onClick={() => setIsPickerOpen(false)}
                  className="text-zinc-500 hover:text-white p-0.5"
                  title="Close Picker"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Search Input */}
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search Caro-Kann, Sicilian, London..."
                  autoFocus
                  className="w-full bg-[#242320] text-xs text-white pl-8 pr-2.5 py-1.5 rounded-lg border border-[#3a3733] focus:outline-none focus:border-[#48b897] placeholder:text-zinc-500"
                />
              </div>

              {/* Side Filter Pills */}
              <div className="grid grid-cols-3 gap-1 text-[11px]">
                {(['all', 'white', 'black'] as const).map(side => (
                  <button
                    key={side}
                    onClick={() => setSideFilter(side)}
                    className={`py-1 rounded font-semibold capitalize transition ${
                      sideFilter === side
                        ? 'bg-[#3f7a69] text-white'
                        : 'bg-[#242320] text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    {side === 'all' ? 'All Sides' : side === 'white' ? '♙ White' : '♟ Black'}
                  </button>
                ))}
              </div>
            </div>

            <div className="max-h-64 overflow-y-auto divide-y divide-[#282623]">
              {filteredOpenings.length === 0 ? (
                <div className="p-4 text-center text-xs text-zinc-500">
                  No openings match "{searchQuery}".
                </div>
              ) : (
                filteredOpenings.map(op => {
                  const isCurrent = op.id === selectedOpening.id;
                  const doneCount = op.variations.filter(v => completedSet.has(v.id)).length;
                  return (
                    <button
                      key={op.id}
                      onClick={() => {
                        onSelectOpening(op);
                        setIsPickerOpen(false);
                        setSearchQuery('');
                      }}
                      className={`w-full text-left p-2.5 transition flex items-start justify-between gap-2 ${
                        isCurrent
                          ? 'bg-[#2c2b27] border-l-2 border-[#48b897]'
                          : 'hover:bg-[#23221f]'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 rounded bg-[#21201d] text-zinc-400 border border-[#35332f]">
                            {op.eco}
                          </span>
                          <span className="text-xs font-bold text-white truncate">
                            {op.name}
                          </span>
                        </div>
                        <p className="text-[11px] text-zinc-400 line-clamp-1 mt-0.5">
                          {op.description}
                        </p>
                        <div className="flex items-center gap-2 mt-1 text-[10px] text-zinc-500">
                          <span className="capitalize font-semibold text-zinc-300">
                            {op.side === 'white' ? '♙ White' : '♟ Black'}
                          </span>
                          <span>•</span>
                          <span>{op.variations.length} lines</span>
                          <span>•</span>
                          <span className={doneCount > 0 ? 'text-[#4ec9a3] font-bold' : ''}>
                            {doneCount}/{op.variations.length} mastered
                          </span>
                        </div>
                      </div>
                      {isCurrent && <Check className="w-4 h-4 text-[#48b897] shrink-0 mt-0.5" />}
                    </button>
                  );
                })
              )}
            </div>
          </div>
        )}
      </div>

      {/* Vertical Variation Timeline */}
      <div className="flex-1 overflow-y-auto divide-y divide-[#2b2926]">
        {selectedOpening.variations.map((variation, idx) => {
          const isSelected = variation.id === selectedVariation.id;
          const isCompleted = completedSet.has(variation.id);
          const isFirst = idx === 0;
          const isLast = idx === selectedOpening.variations.length - 1;
          const moveCount = Math.ceil(variation.moves.length / 2);

          return (
            <button
              key={variation.id}
              onClick={() => onSelectVariation(variation)}
              className={`w-full text-left px-4 py-3 flex items-center gap-3.5 transition relative group ${
                isSelected
                  ? 'bg-[#2b2a26]'
                  : 'hover:bg-[#262522]'
              }`}
            >
              {/* Timeline Vertical Connector + Circular Node */}
              <div className="relative flex items-center justify-center w-5 self-stretch shrink-0">
                {/* Upper line segment */}
                {!isFirst && (
                  <span
                    className={`absolute top-0 bottom-1/2 w-[1.5px] ${
                      isCompleted ? 'bg-[#3d7c6a]' : 'bg-[#383632]'
                    }`}
                  />
                )}
                {/* Lower line segment */}
                {!isLast && (
                  <span
                    className={`absolute top-1/2 bottom-0 w-[1.5px] ${
                      isCompleted ? 'bg-[#3d7c6a]' : 'bg-[#383632]'
                    }`}
                  />
                )}

                {/* Node Circle */}
                {isCompleted ? (
                  <span className="relative z-10 w-4 h-4 rounded-full bg-[#48b897] flex items-center justify-center shadow-[0_0_8px_rgba(72,184,151,0.45)]">
                    <Check className="w-2.5 h-2.5 text-[#181715] stroke-[3.5]" />
                  </span>
                ) : (
                  <span
                    className={`relative z-10 w-3.5 h-3.5 rounded-full border-2 transition ${
                      isSelected
                        ? 'bg-[#3f7a69] border-[#5ec7a7] scale-110'
                        : 'bg-[#2c2a27] border-[#4b4843] group-hover:border-zinc-400'
                    }`}
                  />
                )}
              </div>

              {/* Variation Title & Move Count */}
              <div className="flex-1 min-w-0">
                <div
                  className={`text-[13px] truncate transition ${
                    isSelected
                      ? 'font-extrabold text-white'
                      : isCompleted
                      ? 'font-bold text-zinc-200'
                      : 'font-semibold text-zinc-300 group-hover:text-white'
                  }`}
                >
                  {variation.title}
                </div>
                <div className="text-[11px] text-zinc-500 mt-0.5 font-medium">
                  {moveCount} moves
                </div>
              </div>

              {/* Right Badge: Clock icon if completed, else LVL 1 pill */}
              <div className="shrink-0">
                {isCompleted ? (
                  <span
                    className="w-6 h-6 rounded-md bg-[#33312d] border border-[#42403b] flex items-center justify-center text-zinc-300"
                    title="Completed — click to review or re-practice"
                  >
                    <Clock className="w-3.5 h-3.5" />
                  </span>
                ) : (
                  <span className="inline-block px-2 py-0.5 rounded bg-[#1b332d] border border-[#2a4f45] text-[#4ec9a3] text-[10px] font-extrabold tracking-wider">
                    LVL {variation.level}
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Bottom Primary CTA Button ("Practice") */}
      <div className="p-3.5 bg-[#1e1d1a] border-t border-[#312e2b]">
        <button
          onClick={onStartPracticeCta}
          className="w-full py-3 px-4 rounded-xl bg-[#3d7a68] hover:bg-[#478e79] active:scale-[0.99] text-white font-extrabold text-sm tracking-wide shadow-lg border border-[#529e88]/40 transition flex items-center justify-center gap-2"
        >
          {mode === 'practice' ? (
            <>
              <Sparkles className="w-4 h-4" />
              <span>Practice Again</span>
            </>
          ) : (
            <span>Practice</span>
          )}
        </button>
      </div>
    </div>
  );
};
