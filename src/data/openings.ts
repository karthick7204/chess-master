import { OpeningInfo, MiddlegameStrategy } from '../types/chess';

export interface Variation {
  id: string;
  title: string;
  level: number;
  moves: string[]; // SAN moves
  notes: string[]; // Coaching explanation per ply (matches moves length)
}

export interface Opening {
  id: string;
  eco: string;
  name: string;
  side: 'white' | 'black';
  category: 'e4' | 'd4' | 'flank';
  difficulty: 1 | 2 | 3;
  recommended?: boolean;
  coachBlurb?: string;
  description: string;
  rootMoves: string[]; // Short signature sequence for opening recognition
  variations: Variation[];
  middlegameStrategy?: MiddlegameStrategy;
}

export const OPENINGS: Opening[] = [
  // =========================================================================
  // 1. CARO-KANN DEFENSE (Black — 7 Variations matching Chess.com trainer)
  // =========================================================================
  {
    id: 'caro-kann',
    eco: 'B12',
    name: 'Caro-Kann Defense',
    side: 'black',
    category: 'e4',
    difficulty: 2,
    recommended: true,
    coachBlurb: "Let's check out the Caro-Kann — a reliable, strategically rich defense.",
    description:
      'Positional defense to 1.e4, fighting for light square control without blocking in the light-squared bishop.',
    rootMoves: ['e4', 'c6'],
    variations: [
      {
        id: 'ck-exchange-1',
        title: 'Exchange Variation #1',
        level: 1,
        moves: [
          'e4', 'c6', 'd4', 'd5', 'exd5', 'cxd5', 'Bd3', 'Nc6',
          'c3', 'Nf6', 'Bf4', 'Bg4', 'Qb3', 'Qd7'
        ],
        notes: [
          'White claims the center and opens lines for the queen and bishop.',
          'The Caro-Kann! You prepare ...d5 while keeping the c8-bishop diagonal open.',
          'White takes full central space with both central pawns.',
          'Strike directly at the e4 pawn, challenging White’s center.',
          'The Exchange Variation: White clarifies the center early and creates a Carlsbad structure.',
          'Recapture with the c-pawn to keep a central pawn on d5 and open the c-file.',
          'White aims the light-squared bishop toward the kingside.',
          'Develop your knight naturally while putting immediate pressure on White’s d4 pawn.',
          'White reinforces the d4 pawn and prepares a solid pyramid.',
          'Develop the kingside knight to control e4 and prepare castling.',
          'White places the bishop on an active diagonal controlling e5.',
          'Develop your light-squared bishop actively before closing the chain with ...e6!',
          'White steps off the pin and attacks your undefended b7 pawn.',
          'Calmly defend b7 with the queen while connecting rooks for the middlegame.'
        ]
      },
      {
        id: 'ck-exchange-2',
        title: 'Exchange Variation #2',
        level: 1,
        moves: [
          'e4', 'c6', 'd4', 'd5', 'exd5', 'cxd5', 'c4', 'Nf6',
          'Nc3', 'e6', 'Nf3', 'Be7', 'cxd5', 'Nxd5', 'Bd3', 'O-O',
          'O-O', 'Nc6'
        ],
        notes: [
          'White opens with the King’s Pawn.',
          'You answer with the solid Caro-Kann preparation.',
          'White occupies the center with d4.',
          'Challenge White’s center immediately.',
          'White exchanges on d5.',
          'Recapture on d5 to maintain a central anchor.',
          'The Panov-Botvinnik Attack! White immediately attacks d5 with the c-pawn.',
          'Defend d5 cleanly with natural kingside development.',
          'White adds another attacker to d5.',
          'Reinforce d5 solidly and open the diagonal for your dark-squared bishop.',
          'White develops and prepares to castle.',
          'Develop solidly to e7 so you are ready to castle away from central tactics.',
          'White releases the tension, accepting an Isolated Queen’s Pawn (IQP).',
          'Recapture with the knight to establish a strong central blockade on d5!',
          'White activates the bishop toward your kingside.',
          'Tuck your king away safely before challenging White’s center.',
          'White castles to safety.',
          'Complete minor piece development and increase pressure on White’s isolated d4 pawn.'
        ]
      },
      {
        id: 'ck-advance-bishop-swap',
        title: 'Advance Variation: Bishop Swap',
        level: 1,
        moves: [
          'e4', 'c6', 'd4', 'd5', 'e5', 'Bf5', 'Bd3', 'Bxd3',
          'Qxd3', 'e6', 'Nf3', 'Qb6', 'O-O', 'Qa6', 'Qxa6', 'Nxa6',
          'c3', 'c5'
        ],
        notes: [
          'White claims central space.',
          'Prepare ...d5 with the Caro-Kann.',
          'White forms a full central pawn duo.',
          'Challenge the e4 pawn.',
          'The Advance Variation: White grabs space and fixes the central pawn chain.',
          'Key Caro-Kann idea! Get your light-squared bishop outside the pawn chain before playing ...e6.',
          'White immediately offers a trade of light-squared bishops.',
          'Happily swap bishops! Trading off your historically "bad" bishop solves Black’s main opening problem.',
          'White recaptures with the queen.',
          'Now lock in a rock-solid light-square pawn structure and open the f8-bishop.',
          'White develops the kingside knight.',
          'Put pressure on d4 and b2 while eyeing the a6 square.',
          'White castles kingside.',
          'Offer a queen trade on a6! Without queens, White’s space advantage loses its attacking sting.',
          'White accepts the queen swap.',
          'Recapture cleanly; the knight will jump to c7 or b4 later.',
          'White bolsters d4.',
          'Strike at the base of White’s pawn chain with the thematic ...c5 break!'
        ]
      },
      {
        id: 'ck-advance-pawn-chain-1',
        title: 'Advance Variation: Pawn Chain Attack #1',
        level: 1,
        moves: [
          'e4', 'c6', 'd4', 'd5', 'e5', 'Bf5', 'Nf3', 'e6',
          'Be2', 'c5', 'Be3', 'Qb6', 'Nc3', 'Nc6', 'O-O', 'cxd4'
        ],
        notes: [
          'White opens with 1.e4.',
          'Prepare ...d5 solidly.',
          'White builds the center.',
          'Counter-strike in the center.',
          'White advances to e5 to gain space.',
          'Free the light-squared bishop outside the pawn chain.',
          'White develops calmly (the Short System).',
          'Support d5 and prepare to mobilize your dark-squared bishop and ...c5 break.',
          'White prepares fast castling.',
          'Attack the base of White’s d4-e5 pawn chain immediately!',
          'White defends d4 with the bishop.',
          'Increase pressure on both d4 and White’s undefended b2 pawn!',
          'White develops and prepares tactical defense of b2.',
          'Pile more pressure onto the d4 square with your queenside knight.',
          'White castles kingside.',
          'Crack open the center by capturing on d4, winning active piece play.'
        ]
      },
      {
        id: 'ck-advance-pawn-chain-2',
        title: 'Advance Variation: Pawn Chain Attack #2',
        level: 1,
        moves: [
          'e4', 'c6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6',
          'Nf3', 'Bg4', 'Be2', 'e6', 'O-O', 'cxd4', 'cxd4', 'Nge7'
        ],
        notes: [
          'White opens with the King’s Pawn.',
          'The Caro-Kann Defense.',
          'White claims central space.',
          'Challenge White’s center.',
          'White pushes e5.',
          'The Botvinnik-Carls ...c5 line! Strike the center immediately, saving a tempo compared to the French.',
          'White defends d4 with the c-pawn.',
          'Develop and add pressure to the d4 square.',
          'White develops and reinforces d4.',
          'Pin the f3 knight! This indirectly weakens White’s control over d4.',
          'White breaks the pin and prepares castling.',
          'Lock in your solid center and open the f8-bishop.',
          'White castles kingside.',
          'Exchange on d4 to open the c-file for your rooks.',
          'White recaptures to maintain the pawn chain.',
          'Develop to e7 so the knight can hop to f5, targeting d4 once again!'
        ]
      },
      {
        id: 'ck-classical-pawn-grab',
        title: 'Classical Variation: Central Pawn Grab',
        level: 1,
        moves: [
          'e4', 'c6', 'd4', 'd5', 'Nc3', 'dxe4', 'Nxe4', 'Bf5',
          'Ng3', 'Bg6', 'h4', 'h6', 'Nf3', 'Nd7', 'h5', 'Bh7',
          'Bd3', 'Bxd3'
        ],
        notes: [
          'White opens 1.e4.',
          'Caro-Kann Defense.',
          'White claims central space.',
          'Challenge e4 immediately.',
          'The Classical Variation: White defends e4 with a developing move.',
          'Grab the central pawn to open lines and clarify the tension.',
          'White recaptures centrally with the knight.',
          'Develop the light-squared bishop with tempo against the e4 knight!',
          'White chases your bishop while moving the knight to the kingside.',
          'Tuck the bishop back safely to g6, keeping an eye on the h7-b1 diagonal.',
          'White threatens h5 to trap your bishop!',
          'Crucial prophylactic move! Create a safe retreat square on h7.',
          'White develops and guards e5.',
          'Develop the knight to d7 to prevent Ne5 and prepare ...Ngf6.',
          'White gains kingside space and nudges your bishop.',
          'Retreat cleanly to your prepared h7 hideout.',
          'White offers to trade off your strong light-squared bishop.',
          'Accept the trade to remove White’s dangerous attacking bishop and simplify.'
        ]
      },
      {
        id: 'ck-classical-bishop-faceoff',
        title: 'Classical Variation: Bishop Face-Off',
        level: 1,
        moves: [
          'e4', 'c6', 'd4', 'd5', 'Nc3', 'dxe4', 'Nxe4', 'Bf5',
          'Ng3', 'Bg6', 'Nf3', 'Nd7', 'Bd3', 'Bxd3', 'Qxd3', 'e6'
        ],
        notes: [
          'White plays 1.e4.',
          'Play 1...c6 to prepare ...d5.',
          'White occupies the center.',
          'Strike at White’s e4 pawn.',
          'White defends e4 with the knight.',
          'Capture on e4.',
          'White recaptures with the knight.',
          'Activate your light-squared bishop with tempo!',
          'White attacks your bishop.',
          'Retreat to g6, controlling the key light squares.',
          'White develops naturally without pushing h4.',
          'Develop the queenside knight to support ...Ngf6 and control e5.',
          'White challenges your bishop directly on the diagonal.',
          'Trade bishops cleanly so your remaining pieces have zero traffic jams.',
          'White recaptures with the queen.',
          'Solidify your center with ...e6; you are ready for ...Ngf6, ...Be7, and ...c5!'
        ]
      }
    ],
    middlegameStrategy: {
      corePawnStructure:
        'Solid asymmetrical center. Black trades off the light-squared bishop early, avoids structural weaknesses, and prepares the liberating ...c6-c5 pawn break.',
      whitePlans: [
        {
          title: 'Kingside Space & Central Break',
          description: 'Use the e4/e5 space advantage to coordinate piece attacks toward h7 or push c4 and d5.',
          pawnBreaks: ['c2-c4', 'd4-d5'],
          keyMoves: ['Bd3', 'Nf3', 'c4', 'Rhe1'],
          piecePlacement: 'Active rooks on central files and knights eyeing e5'
        }
      ],
      blackPlans: [
        {
          title: 'The Thematic ...c5 Counterstrike',
          description: 'Castle safely, place knights on d7/f6, and strike White’s center with ...c6-c5 to equalize and seize the endgame edge.',
          pawnBreaks: ['...c6-c5'],
          keyMoves: ['...e6', '...Ngf6', '...Be7', '...O-O', '...c5'],
          piecePlacement: 'Solid pawns on e6/d5, rooks on c8 and d8'
        }
      ],
      criticalSquares: ['e5', 'd5', 'c5', 'f5', 'h7'],
      endgameTransitionNote:
        'Black’s clean pawn structure shines in simplified endgames—trading queens often favors Black.'
    }
  },

  // =========================================================================
  // 2. ITALIAN GAME (White — 6 Variations)
  // =========================================================================
  {
    id: 'italian-game',
    eco: 'C50',
    name: 'Italian Game',
    side: 'white',
    category: 'e4',
    difficulty: 1,
    recommended: true,
    coachBlurb: 'The Italian Game teaches pure classical principles: fast development and central control!',
    description:
      'Classical 1.e4 opening aiming for rapid kingside development, central dominance, and pressure against f7.',
    rootMoves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4'],
    variations: [
      {
        id: 'it-giuoco-pianissimo',
        title: 'Giuoco Pianissimo: Knight Maneuver',
        level: 1,
        moves: [
          'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'c3', 'Nf6',
          'd3', 'd6', 'O-O', 'O-O', 'Re1', 'a6', 'Bb3', 'Ba7',
          'Nbd2', 'Re8', 'Nf1'
        ],
        notes: [
          'Seize the center and open lines for your queen and bishop.',
          'Black mirrors your central claim.',
          'Develop with tempo, attacking Black’s undefended e5 pawn.',
          'Black defends e5 and develops toward the center.',
          'The Italian Bishop! Aim directly at Black’s weakest square, f7.',
          'Black mirrors with the Giuoco Piano.',
          'Prepare central expansion and create a retreat path for your bishop.',
          'Black develops and attacks your e4 pawn.',
          'Calmly defend e4—the hallmark of the Giuoco Pianissimo ("Very Quiet Game").',
          'Black reinforces e5 and opens the c8-bishop.',
          'Castle early for king safety.',
          'Black castles kingside as well.',
          'Place your rook on the central e-file and open f1 for your knight.',
          'Black gives the c5-bishop a retreat square on a7.',
          'Tuck your Italian bishop safely away from ...Na5.',
          'Black mirrors by retreating to a7.',
          'Begin the famous Spanish/Italian knight journey: b1 -> d2 -> f1 -> g3!',
          'Black activates the rook on the e-file.',
          'Step two of the maneuver! Your knight now heads to g3 and then the dream f5 outpost.'
        ]
      },
      {
        id: 'it-center-attack',
        title: 'Giuoco Piano: Center Attack',
        level: 1,
        moves: [
          'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'c3', 'Nf6',
          'd4', 'exd4', 'cxd4', 'Bb4+', 'Bd2', 'Bxd2+', 'Nbxd2', 'd5',
          'exd5', 'Nxd5', 'Qb3'
        ],
        notes: [
          'Claim the center with 1.e4.',
          'Black replies symmetrically.',
          'Attack e5 immediately.',
          'Black defends e5.',
          'Develop the bishop to c4 targeting f7.',
          'Black plays the classical ...Bc5.',
          'Prepare an immediate central strike with d4.',
          'Black attacks e4.',
          'Strike the center right away! Attack both e5 and the c5-bishop.',
          'Black captures to avoid losing a tempo.',
          'Recapture with a formidable central pawn duo.',
          'Black gives check to disrupt your momentum.',
          'Block the check while developing a piece.',
          'Black trades off the light-squared bishops.',
          'Recapture toward the center, keeping your king ready to castle.',
          'Black counter-strikes in the center to break up your pawn duo.',
          'Open the e-file by capturing on d5.',
          'Black recaptures centrally with the knight.',
          'Activate the queen with a double threat against d5 and b7!'
        ]
      },
      {
        id: 'it-evans-gambit',
        title: 'Evans Gambit: Wing Sacrifice',
        level: 2,
        moves: [
          'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'b4', 'Bxb4',
          'c3', 'Ba5', 'd4', 'exd4', 'O-O', 'd6', 'cxd4', 'Bb6',
          'Nc3'
        ],
        notes: [
          'Open with 1.e4.',
          'Black responds symmetrically.',
          'Develop and attack e5.',
          'Black defends e5.',
          'Aim at f7.',
          'Black develops to c5.',
          'The Evans Gambit! Sacrifice the b-pawn to deflect Black’s bishop and gain massive tempo.',
          'Black accepts the gambit pawn.',
          'Hit the bishop immediately while preparing d4.',
          'Black retreats to pin the c3 square.',
          'Blast open the center with tempo!',
          'Black takes on d4.',
          'Ignore the d4 pawn for a moment—castle fast and bring your rook into the attack!',
          'Black tries to hold the center together.',
          'Reclaim your huge d4+e4 pawn center.',
          'Black drops the bishop back to safety.',
          'Rapidly develop your pieces toward Black’s uncastled king!'
        ]
      },
      {
        id: 'it-fried-liver',
        title: 'Two Knights: Fried Liver Attack',
        level: 2,
        moves: [
          'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Nf6', 'Ng5', 'd5',
          'exd5', 'Nxd5', 'Nxf7', 'Kxf7', 'Qf3+', 'Ke6', 'Nc3'
        ],
        notes: [
          'Claim the center.',
          'Black answers 1...e5.',
          'Attack e5.',
          'Black defends e5.',
          'Aim at f7.',
          'Black chooses the Two Knights Defense, attacking e4.',
          'Double-attack the vulnerable f7 square immediately!',
          'Black blocks the bishop’s diagonal—the only good reply.',
          'Capture the d5 pawn.',
          'Black falls into the trap! (5...Na5 is required instead of 5...Nxd5?)',
          'BOOM! Sacrifice the knight on f7 to drag Black’s king into the open!',
          'Black’s king is forced to capture.',
          'Fork the exposed king and the pinned d5 knight!',
          'Black must defend the knight with the king.',
          'Pile another attacker onto the pinned d5 knight—White has a winning assault!'
        ]
      },
      {
        id: 'it-polerio-counter',
        title: 'Two Knights: Against 5...Na5',
        level: 2,
        moves: [
          'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Nf6', 'Ng5', 'd5',
          'exd5', 'Na5', 'Bb5+', 'c6', 'dxc6', 'bxc6', 'Be2', 'h6',
          'Nf3'
        ],
        notes: [
          'Open with 1.e4.',
          'Black plays 1...e5.',
          'Develop and attack e5.',
          'Black defends e5.',
          'Target f7.',
          'Two Knights Defense.',
          'Press f7 right away.',
          'Black blocks the diagonal.',
          'Take on d5.',
          'Black plays the sharp Polerio Defense, refusing the Fried Liver.',
          'Give check to keep the initiative and disrupt Black’s coordination.',
          'Black blocks and offers a pawn.',
          'Accept the pawn to maintain material advantage.',
          'Black recaptures to open lines.',
          'Retreat cleanly to e2—the safest square against ...e4.',
          'Black kicks your knight.',
          'Retreat to f3; you are up a clean pawn and ready to castle and consolidate.'
        ]
      },
      {
        id: 'it-hungarian',
        title: 'Hungarian Defense: Space Squeeze',
        level: 1,
        moves: [
          'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Be7', 'd4', 'exd4',
          'Nxd4', 'Nf6', 'Nc3', 'O-O', 'O-O'
        ],
        notes: [
          'Claim the center.',
          'Black plays 1...e5.',
          'Attack e5.',
          'Black defends e5.',
          'Italian Bishop on c4.',
          'Black plays the passive Hungarian Defense to stay extra solid.',
          'Punish Black’s passivity by immediately seizing central space with d4!',
          'Black captures to avoid being cramped.',
          'Recapture centrally with great piece activity.',
          'Black develops and hits e4.',
          'Defend e4 naturally while gaining a clear lead in development.',
          'Black castles kingside.',
          'Castle kingside—White enjoys a comfortable space advantage and smooth attack.'
        ]
      }
    ],
    middlegameStrategy: {
      corePawnStructure:
        'Symmetrical or open e4/e5 center. White leverages piece coordination, the f5 knight outpost, and timely d3-d4 breaks.',
      whitePlans: [
        {
          title: 'Knight Journey to f5',
          description: 'Maneuver Nbd2-f1-g3-f5 to generate relentless kingside pressure.',
          pawnBreaks: ['d3-d4'],
          keyMoves: ['Nbd2', 'Nf1', 'Ng3', 'Nf5'],
          piecePlacement: 'Bishop on b3/c2, Rook on e1, Knight on f5'
        }
      ],
      blackPlans: [
        {
          title: 'Central Break with ...d5',
          description: 'Preserve the bishop on a7 and liberate with ...d6-d5.',
          pawnBreaks: ['...d6-d5'],
          keyMoves: ['...a6', '...Ba7', '...Be6', '...d5'],
          piecePlacement: 'Bishop on a7, Rook on e8'
        }
      ],
      criticalSquares: ['f5', 'f7', 'd4', 'd5'],
      endgameTransitionNote:
        'White’s active Italian bishop and superior piece coordination often create decisive kingside or central pawn majorities.'
    }
  },

  // =========================================================================
  // 3. SICILIAN DEFENSE (Black — 6 Variations)
  // =========================================================================
  {
    id: 'sicilian-defense',
    eco: 'B20',
    name: 'Sicilian Defense',
    side: 'black',
    category: 'e4',
    difficulty: 3,
    coachBlurb: 'Ready to fight for a win with Black? The Sicilian creates sharp, unbalanced battles!',
    description:
      'Sharp, asymmetrical fight for the initiative against 1.e4. Black trades a flank pawn for White’s center and plays to win.',
    rootMoves: ['e4', 'c5'],
    variations: [
      {
        id: 'sic-najdorf-english',
        title: 'Najdorf: English Attack',
        level: 1,
        moves: [
          'e4', 'c5', 'Nf3', 'd6', 'd4', 'cxd4', 'Nxd4', 'Nf6',
          'Nc3', 'a6', 'Be3', 'e5', 'Nb3', 'Be6', 'f3', 'Be7',
          'Qd2', 'O-O'
        ],
        notes: [
          'White opens 1.e4.',
          'The Sicilian Defense! Fight for d4 asymmetrically.',
          'White prepares d4.',
          'Control e5 and open the light-squared bishop.',
          'White opens the center.',
          'Trade your flank c-pawn for White’s central d-pawn—giving you a 2-to-1 center majority!',
          'White recaptures centrally.',
          'Develop and immediately attack White’s e4 pawn.',
          'White defends e4.',
          'The iconic Najdorf move 5...a6! Prevents Bb5/Nb5 and prepares queenside expansion with ...b5.',
          'White sets up the dangerous English Attack.',
          'Grab space and kick White’s knight out of the center!',
          'White’s knight retreats to b3.',
          'Develop actively and reinforce the d5 square.',
          'White guards g4 and prepares a kingside pawn storm.',
          'Develop cleanly and prepare to castle.',
          'White prepares queenside castling.',
          'Castle safely; now prepare your queenside counterattack with ...Nbd7, ...b5, and ...Rc8!'
        ]
      },
      {
        id: 'sic-dragon-yugoslav',
        title: 'Dragon Variation: Yugoslav Attack',
        level: 2,
        moves: [
          'e4', 'c5', 'Nf3', 'd6', 'd4', 'cxd4', 'Nxd4', 'Nf6',
          'Nc3', 'g6', 'Be3', 'Bg7', 'f3', 'O-O', 'Qd2', 'Nc6',
          'Bc4', 'Bd7'
        ],
        notes: [
          'White plays 1.e4.',
          'Answer with the sharp Sicilian.',
          'White develops.',
          'Solidly prepare development.',
          'Open Sicilian.',
          'Trade wing pawn for center pawn.',
          'White recaptures.',
          'Attack e4.',
          'White defends e4.',
          'The Dragon! Prepare to fianchetto your dark-squared bishop along the lethal h8-a1 diagonal.',
          'White starts the Yugoslav Attack.',
          'Unleash the fire-breathing Dragon bishop on g7!',
          'White prevents ...Ng4 and supports g4.',
          'Castle kingside to protect the king and activate the rook.',
          'White connects queenside castling and eyes Bh6.',
          'Develop with tempo toward the d4 knight.',
          'White aims at f7 and controls d5.',
          'Complete development so ...Rc8 and ...Ne5 can launch your fierce c-file counterattack!'
        ]
      },
      {
        id: 'sic-alapin',
        title: 'Alapin Variation: Central Counterstrike',
        level: 1,
        moves: [
          'e4', 'c5', 'c3', 'd5', 'exd5', 'Qxd5', 'd4', 'Nf6',
          'Nf3', 'e6', 'Be2', 'Nc6', 'O-O', 'cxd4', 'cxd4', 'Be7'
        ],
        notes: [
          'White opens 1.e4.',
          'Sicilian Defense.',
          'The Alapin! White prepares a big d4 pawn center.',
          'Strike back immediately with 2...d5 before White can stabilize!',
          'White captures on d5.',
          'Recapture centrally with the queen (White has no Nc3 to chase it!).',
          'White builds the center.',
          'Develop and control d5/e4.',
          'White develops.',
          'Open your dark-squared bishop and reinforce d5.',
          'White prepares to castle.',
          'Develop actively and pressure d4.',
          'White castles kingside.',
          'Give White an isolated d4 pawn to target in the middlegame.',
          'White recaptures.',
          'Complete kingside development; Black has an easy, harmonious position.'
        ]
      },
      {
        id: 'sic-closed',
        title: 'Closed Sicilian: Queenside Expansion',
        level: 1,
        moves: [
          'e4', 'c5', 'Nc3', 'Nc6', 'g3', 'g6', 'Bg2', 'Bg7',
          'd3', 'd6', 'f4', 'e6', 'Nf3', 'Nge7', 'O-O', 'O-O'
        ],
        notes: [
          'White plays 1.e4.',
          'Sicilian Defense.',
          'The Closed Sicilian avoids early central exchanges.',
          'Fight for the vital d4 square right away.',
          'White prepares a kingside fianchetto.',
          'Mirror the fianchetto to dominate the long dark diagonal.',
          'White puts the bishop on g2.',
          'Your g7-bishop radiates power directly at d4 and b2.',
          'White supports e4.',
          'Control e5 and prepare ...Rb8 and ...b5.',
          'White launches kingside space.',
          'Keep your center rock-solid and prepare ...Nge7 so you don’t block your g7-bishop!',
          'White develops.',
          'Ideal knight square! It supports ...d5 or ...Nd4 without blocking the bishop.',
          'White castles.',
          'Castle safely; next you will roll the queenside pawns with ...Rb8 and ...b5!'
        ]
      },
      {
        id: 'sic-rossolimo',
        title: 'Rossolimo Attack: Bishop Pair Setup',
        level: 2,
        moves: [
          'e4', 'c5', 'Nf3', 'Nc6', 'Bb5', 'g6', 'Bxc6', 'dxc6',
          'd3', 'Bg7', 'O-O', 'Nf6', 'h3', 'O-O'
        ],
        notes: [
          'White plays 1.e4.',
          'Sicilian Defense.',
          'White develops.',
          'Develop toward the center.',
          'The Rossolimo! White threatens to double your pawns.',
          'Stay flexible with ...g6 to fianchetto the bishop and control d4.',
          'White trades bishop for knight.',
          'Recapture with the d-pawn! This opens your queen and c8-bishop immediately.',
          'White builds a solid structure.',
          'Deploy your dark-squared bishop along the long diagonal.',
          'White castles.',
          'Develop your knight toward the center.',
          'White prevents ...Bg4.',
          'Castle safely; you hold the powerful bishop pair and active piece play!'
        ]
      },
      {
        id: 'sic-accelerated-dragon',
        title: 'Accelerated Dragon: Maroczy Counter',
        level: 2,
        moves: [
          'e4', 'c5', 'Nf3', 'Nc6', 'd4', 'cxd4', 'Nxd4', 'g6',
          'c4', 'Bg7', 'Be3', 'Nf6', 'Nc3', 'O-O', 'Be2', 'd6'
        ],
        notes: [
          'White opens 1.e4.',
          'Sicilian Defense.',
          'White develops.',
          'Develop the queenside knight first.',
          'White opens the center.',
          'Trade c-pawn for d-pawn.',
          'White recaptures.',
          'The Accelerated Dragon! Fianchetto right away without playing ...d6 yet.',
          'White sets up the Maroczy Bind to clamp down on d5.',
          'Activate your Dragon bishop with tempo against d4.',
          'White reinforces the d4 knight.',
          'Develop and prepare to castle.',
          'White defends e4 and completes knight development.',
          'Castle kingside to safety.',
          'White prepares to castle.',
          'Now play ...d6 to prepare ...Nxd4 and ...Be6—fighting smoothly against the bind!'
        ]
      }
    ],
    middlegameStrategy: {
      corePawnStructure:
        'Asymmetrical Open Sicilian: Black has the half-open c-file and a 2-to-1 central pawn majority, while White seeks kingside attacks.',
      whitePlans: [
        {
          title: 'Kingside Pawn Storm',
          description: 'Castle queenside and launch f3, g4, h4 to crack Black’s kingside.',
          pawnBreaks: ['g4-g5', 'h4-h5'],
          keyMoves: ['Be3', 'f3', 'Qd2', 'O-O-O', 'g4'],
          piecePlacement: 'Rooks on g1/h1, Bishop aiming at h6'
        }
      ],
      blackPlans: [
        {
          title: 'C-File & Queenside Avalanche',
          description: 'Place a rook on c8, expand with ...b5-b4, and strike in the center with ...d6-d5.',
          pawnBreaks: ['...b5-b4', '...d6-d5'],
          keyMoves: ['...Rc8', '...b5', '...a5', '...Nc4'],
          piecePlacement: 'Rook on c8, Knight on c4/e5, Bishop on e6/g7'
        }
      ],
      criticalSquares: ['d5', 'c4', 'c2', 'd6'],
      endgameTransitionNote:
        'Black’s extra central pawn and intact queenside majority make most Sicilian endgames favorable for Black.'
    }
  },

  // =========================================================================
  // 4. QUEEN'S GAMBIT (White — 6 Variations)
  // =========================================================================
  {
    id: 'queens-gambit',
    eco: 'D30',
    name: "Queen's Gambit",
    side: 'white',
    category: 'd4',
    difficulty: 2,
    recommended: true,
    coachBlurb: "The Queen's Gambit gives White lasting central control and rich positional middlegames.",
    description:
      'Classical 1.d4 weapon offering the c4 pawn to deflect Black’s center and establish long-term central and queenside dominance.',
    rootMoves: ['d4', 'd5', 'c4'],
    variations: [
      {
        id: 'qg-exchange-minority',
        title: 'QGD Exchange: Minority Attack Setup',
        level: 1,
        moves: [
          'd4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'cxd5', 'exd5',
          'Bg5', 'Be7', 'e3', 'c6', 'Bd3', 'Nbd7', 'Qc2', 'O-O',
          'Nge2'
        ],
        notes: [
          'Claim the center with 1.d4.',
          'Black matches your central claim.',
          'The Queen’s Gambit! Attack d5 with a flank pawn.',
          'Black declines and reinforces d5.',
          'Develop and add pressure to d5.',
          'Black develops and defends d5.',
          'The Exchange Variation: lock in the famous Carlsbad pawn structure.',
          'Black recaptures, releasing the c8-bishop.',
          'Pin the f6 knight immediately.',
          'Black breaks the pin.',
          'Solidify your d4 pawn and open your light-squared bishop.',
          'Black strengthens d5.',
          'Aim the bishop toward Black’s castled king.',
          'Black develops the second knight.',
          'Control e4 and connect with your bishop on the b1-h7 diagonal.',
          'Black castles kingside.',
          'Develop to e2 so f3 and e4 remain possible alongside the queenside Minority Attack (b4-b5)!'
        ]
      },
      {
        id: 'qg-qga-center',
        title: 'Queen’s Gambit Accepted: Center Takeover',
        level: 1,
        moves: [
          'd4', 'd5', 'c4', 'dxc4', 'Nf3', 'Nf6', 'e3', 'e6',
          'Bxc4', 'c5', 'O-O', 'a6', 'Qe2', 'b5', 'Bb3'
        ],
        notes: [
          'Open with 1.d4.',
          'Black plays 1...d5.',
          'Offer the c4 pawn.',
          'Black accepts the gambit!',
          'Develop smoothly and prevent ...e5.',
          'Black develops the knight.',
          'Open the light-squared bishop to win back the c4 pawn effortlessly.',
          'Black opens the dark-squared bishop.',
          'Regain your pawn with a dominant central position!',
          'Black strikes back at your center.',
          'Castle to safety.',
          'Black prepares queenside expansion.',
          'Step the queen off the d-file so Rd1 can pressure Black’s queen!',
          'Black pushes with tempo.',
          'Retreat cleanly to b3, eyeing e6 and f7.'
        ]
      },
      {
        id: 'qg-orthodox',
        title: 'QGD Orthodox: Classical Pressure',
        level: 2,
        moves: [
          'd4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'Bg5', 'Be7',
          'e3', 'O-O', 'Nf3', 'Nbd7', 'Rc1', 'c6', 'Bd3', 'dxc4',
          'Bxc4'
        ],
        notes: [
          'Open 1.d4.',
          'Black replies 1...d5.',
          'Challenge d5 with the Queen’s Gambit.',
          'Black declines solidly.',
          'Develop and pressure d5.',
          'Black defends d5.',
          'Pin the f6 knight.',
          'Black breaks the pin.',
          'Build a rock-solid center.',
          'Black castles kingside.',
          'Develop your kingside knight.',
          'Black develops to d7 to prepare ...c6 or ...c5.',
          'Smart waiting move! Place the rook on the future open c-file before moving the f1-bishop.',
          'Black reinforces d5.',
          'Develop the bishop to its prime attacking square.',
          'Black captures on c4.',
          'Recapture cleanly—White has harmonious development and central control!'
        ]
      },
      {
        id: 'qg-slav-main',
        title: 'Slav Defense: Main Line',
        level: 2,
        moves: [
          'd4', 'd5', 'c4', 'c6', 'Nf3', 'Nf6', 'Nc3', 'dxc4',
          'a4', 'Bf5', 'e3', 'e6', 'Bxc4', 'Bb4', 'O-O'
        ],
        notes: [
          'Open 1.d4.',
          'Black plays 1...d5.',
          'Queen’s Gambit.',
          'The Slav Defense! Black supports d5 without blocking the c8-bishop.',
          'Develop naturally.',
          'Black defends d5.',
          'Develop and add pressure to d5.',
          'Black captures on c4.',
          'Crucial move! Stop ...b5 so Black cannot hold onto the extra c4 pawn.',
          'Black activates the light-squared bishop.',
          'Prepare to recapture on c4.',
          'Black builds a solid wall.',
          'Win back the c4 pawn with active development.',
          'Black pins your knight.',
          'Castle safely; White is ready to push e4 and dominate the center!'
        ]
      },
      {
        id: 'qg-albin-refutation',
        title: 'Albin Countergambit: Refutation',
        level: 1,
        moves: [
          'd4', 'd5', 'c4', 'e5', 'dxe5', 'd4', 'Nf3', 'Nc6',
          'g3', 'Be6', 'Nbd2', 'Qd7', 'Bg2', 'O-O-O', 'O-O'
        ],
        notes: [
          'Open 1.d4.',
          'Black plays 1...d5.',
          'Offer the Queen’s Gambit.',
          'The tricky Albin Countergambit! Black sacrifices a pawn for a wedge on d4.',
          'Accept the central pawn cleanly.',
          'Black pushes d4 to cramp your queenside.',
          'Develop and attack d4 immediately (avoid 4.e3? which falls for the Lasker Trap!).',
          'Black defends d4.',
          'Fianchetto your bishop to attack Black’s queenside and d4 pawn!',
          'Black develops and targets c4.',
          'Develop solidly without blocking the g2-bishop.',
          'Black prepares queenside castling.',
          'Unleash the g2-bishop along the long diagonal!',
          'Black castles queenside.',
          'Castle safely; you are up a clean pawn and ready to attack Black’s king with a3 and b4!'
        ]
      },
      {
        id: 'qg-tarrasch',
        title: 'Tarrasch Defense: Rubinstein Fianchetto',
        level: 2,
        moves: [
          'd4', 'd5', 'c4', 'e6', 'Nc3', 'c5', 'cxd5', 'exd5',
          'Nf3', 'Nc6', 'g3', 'Nf6', 'Bg2', 'Be7', 'O-O'
        ],
        notes: [
          'Open 1.d4.',
          'Black plays 1...d5.',
          'Queen’s Gambit.',
          'Black declines with ...e6.',
          'Develop toward the center.',
          'The Tarrasch Defense! Black accepts an isolated d5 pawn for active pieces.',
          'Clarify the center immediately.',
          'Black recaptures with the e-pawn.',
          'Develop and control d4.',
          'Black develops actively.',
          'The Rubinstein setup! Fianchetto to g2 to aim laser fire directly at Black’s isolated d5 pawn.',
          'Black develops.',
          'Put maximum long-term pressure on d5.',
          'Black prepares castling.',
          'Castle safely; White’s plan is to blockade d4 and pile up on the weak d5 pawn!'
        ]
      }
    ],
    middlegameStrategy: {
      corePawnStructure:
        'Carlsbad or Classical d4 center. White chooses between the Queenside Minority Attack (b4-b5) or central expansion (e3-e4).',
      whitePlans: [
        {
          title: 'The Queenside Minority Attack',
          description: 'Push a3, b4, and b5 to fracture Black’s c6/d5 pawn structure and create a backward c6 pawn.',
          pawnBreaks: ['b4-b5', 'e3-e4'],
          keyMoves: ['Rab1', 'b4', 'b5', 'bxc6'],
          piecePlacement: 'Rooks on b1 and c1, Bishop on d3'
        }
      ],
      blackPlans: [
        {
          title: 'Kingside Piece Counterplay',
          description: 'Plant a knight on e4 and swing pieces toward White’s castled king.',
          pawnBreaks: ['...c6-c5', '...f7-f5'],
          keyMoves: ['...Nf8', '...Ng6', '...Ne4'],
          piecePlacement: 'Knight on e4, Rook on e8'
        }
      ],
      criticalSquares: ['c6', 'b5', 'e4', 'd4'],
      endgameTransitionNote:
        'Leaving Black with a weak c6 or isolated d5 pawn gives White a dream endgame target.'
    }
  },

  // =========================================================================
  // 5. RUY LOPEZ / SPANISH OPENING (White — 5 Variations)
  // =========================================================================
  {
    id: 'ruy-lopez',
    eco: 'C65',
    name: 'Ruy Lopez',
    side: 'white',
    category: 'e4',
    difficulty: 3,
    coachBlurb: 'The Ruy Lopez is the favorite of World Champions — deep strategy and relentless pressure.',
    description:
      'The ultimate classical 1.e4 opening, putting relentless strategic pressure on Black’s e5 defender and building a commanding center.',
    rootMoves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bb5'],
    variations: [
      {
        id: 'rl-closed-main',
        title: 'Closed Ruy Lopez: Classical Center',
        level: 1,
        moves: [
          'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'a6', 'Ba4', 'Nf6',
          'O-O', 'Be7', 'Re1', 'b5', 'Bb3', 'd6', 'c3', 'O-O',
          'h3'
        ],
        notes: [
          'Claim the center.',
          'Black responds symmetrically.',
          'Attack e5.',
          'Black defends e5.',
          'The Ruy Lopez! Pressure the defender of e5.',
          'Morphy Defense: Black immediately questions your bishop.',
          'Maintain the pin/pressure along the diagonal.',
          'Black develops and attacks e4.',
          'Castle! Your e4 pawn is indirectly defended by Re1 tactics.',
          'Black prepares to castle and threatens ...Nxe4.',
          'Defend e4 solidly and prepare c3 and d4.',
          'Black kicks the bishop to gain queenside space.',
          'Drop back to b3, keeping eyes on f7.',
          'Black bolsters e5.',
          'Prepare d4 and open the c2 retreat square for your prized Spanish bishop.',
          'Black castles kingside.',
          'Prevent ...Bg4 before launching your central d4 push!'
        ]
      },
      {
        id: 'rl-exchange',
        title: 'Exchange Variation: Endgame Squeeze',
        level: 1,
        moves: [
          'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'a6', 'Bxc6', 'dxc6',
          'O-O', 'f6', 'd4', 'exd4', 'Nxd4', 'c5', 'Nb3', 'Qxd1',
          'Rxd1'
        ],
        notes: [
          'Open 1.e4.',
          'Black plays 1...e5.',
          'Attack e5.',
          'Black defends e5.',
          'Ruy Lopez.',
          'Black asks the bishop to declare its intentions.',
          'Fischer’s favorite! Inflict doubled c-pawns to create a winning 4-vs-3 kingside pawn majority.',
          'Black recaptures and opens the queen.',
          'Castle immediately—don’t take e5 yet because of ...Qd4!',
          'Black defends e5 solidly.',
          'Open the center to activate your pieces and steer toward a favorable endgame.',
          'Black captures on d4.',
          'Recapture centrally.',
          'Black drives your knight away.',
          'Retreat cleanly to b3.',
          'Black trades queens.',
          'Take over the open d-file! Your 4-vs-3 kingside pawn majority is a long-term trump card.'
        ]
      },
      {
        id: 'rl-anti-berlin',
        title: 'Berlin Defense: Anti-Berlin (4.d3)',
        level: 1,
        moves: [
          'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'd3', 'Bc5',
          'c3', 'O-O', 'O-O', 'd6', 'Re1', 'a6', 'Ba4'
        ],
        notes: [
          'Open 1.e4.',
          'Black plays 1...e5.',
          'Attack e5.',
          'Black defends e5.',
          'Ruy Lopez.',
          'The rock-solid Berlin Defense!',
          'The Anti-Berlin! Keep queens on the board and steer into rich middlegame maneuvering.',
          'Black develops actively.',
          'Prepare d4 and a retreat square on c2.',
          'Black castles kingside.',
          'Castle safely.',
          'Black reinforces e5.',
          'Activate the rook on the e-file.',
          'Black kicks your bishop.',
          'Preserve your Spanish bishop; next play Nbd2-f1-g3!'
        ]
      },
      {
        id: 'rl-open-spanish',
        title: 'Open Ruy Lopez: Central Initiative',
        level: 2,
        moves: [
          'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'a6', 'Ba4', 'Nf6',
          'O-O', 'Nxe4', 'd4', 'b5', 'Bb3', 'd5', 'dxe5', 'Be6',
          'c3'
        ],
        notes: [
          'Open 1.e4.',
          'Black plays 1...e5.',
          'Attack e5.',
          'Black defends e5.',
          'Ruy Lopez.',
          'Morphy Defense.',
          'Keep the tension.',
          'Black attacks e4.',
          'Castle kingside.',
          'The Open Ruy Lopez! Black boldly grabs the e4 pawn.',
          'Immediately strike in the center to open lines against Black’s king!',
          'Black kicks the bishop.',
          'Retreat to b3 targeting d5 and f7.',
          'Black bolsters the e4 knight.',
          'Regain the pawn and seize a strong e5 wedge.',
          'Black reinforces d5.',
          'Create a safe retreat on c2 and cement your central grip!'
        ]
      },
      {
        id: 'rl-anti-marshall',
        title: 'Anti-Marshall: Sidestepping 8...d5',
        level: 2,
        moves: [
          'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'a6', 'Ba4', 'Nf6',
          'O-O', 'Be7', 'Re1', 'b5', 'Bb3', 'O-O', 'a4', 'Bb7',
          'd3'
        ],
        notes: [
          'Open 1.e4.',
          'Black plays 1...e5.',
          'Attack e5.',
          'Black defends e5.',
          'Ruy Lopez.',
          'Morphy Defense.',
          'Retreat to a4.',
          'Black attacks e4.',
          'Castle kingside.',
          'Black prepares to castle.',
          'Defend e4.',
          'Black pushes b5.',
          'Retreat to b3.',
          'Black castles immediately, signaling the sharp Marshall Attack (8...d5!).',
          'The Anti-Marshall (8.a4)! Attack Black’s queenside before allowing ...d5.',
          'Black develops the bishop to defend b5 indirectly.',
          'Solidly defend e4 and play a rich strategic battle on both flanks.'
        ]
      }
    ],
    middlegameStrategy: {
      corePawnStructure:
        'Classical Spanish center with White building c3+d4 and rerouting Nbd2-f1-g3 while preserving the light-squared bishop on c2.',
      whitePlans: [
        {
          title: 'Spanish Knight Maneuver & d4 Break',
          description: 'Route the knight to g3/f5 while pushing d4 to squeeze Black’s central pieces.',
          pawnBreaks: ['d3-d4', 'f2-f4'],
          keyMoves: ['Nbd2', 'Nf1', 'Ng3', 'd4'],
          piecePlacement: 'Bishop on c2, Rook on e1, Knight on f5'
        }
      ],
      blackPlans: [
        {
          title: 'Queenside Counterplay with ...c5',
          description: 'Advance ...b5 and ...c5 to attack White’s d4 pawn and contest the c-file.',
          pawnBreaks: ['...c7-c5', '...d6-d5'],
          keyMoves: ['...Na5', '...c5', '...Qc7', '...Rfc8'],
          piecePlacement: 'Rook on c8, Knight on c6, Queen on c7'
        }
      ],
      criticalSquares: ['d4', 'f5', 'c4', 'c2'],
      endgameTransitionNote:
        'White’s intact kingside pawn majority and dominant light-squared bishop frequently decide endgames.'
    }
  },

  // =========================================================================
  // 6. FRENCH DEFENSE (Black — 5 Variations)
  // =========================================================================
  {
    id: 'french-defense',
    eco: 'C00',
    name: 'French Defense',
    side: 'black',
    category: 'e4',
    difficulty: 2,
    coachBlurb: 'The French Defense lets you build a fortress and counterpunch White’s center with ...c5!',
    description:
      'A strategic counterattacking reply to 1.e4, conceding central space to counterpunch from the flanks.',
    rootMoves: ['e4', 'e6'],
    variations: [
      {
        id: 'fr-advance',
        title: 'Advance Variation: Pawn Chain Assault',
        level: 1,
        moves: [
          'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6',
          'Nf3', 'Qb6', 'a3', 'c4', 'Nbd2', 'Na5'
        ],
        notes: [
          'White claims central space.',
          'The French Defense! Solidly prepare ...d5.',
          'White builds a full center.',
          'Strike at e4 right away.',
          'The Advance Variation: White grabs space and creates a central pawn chain.',
          'Immediate signature French counterstrike! Attack the base of White’s chain at d4.',
          'White defends d4 with the c-pawn.',
          'Add another attacker onto d4.',
          'White reinforces d4.',
          'Pile onto d4 AND pressure White’s undefended b2 pawn!',
          'White prepares queenside expansion with b4.',
          'Clamp down on the queenside dark squares and stop b4!',
          'White develops toward the center.',
          'Target the weak b3 square—Black has seized full queenside control!'
        ]
      },
      {
        id: 'fr-winawer',
        title: 'Winawer Variation: Dark-Square Fight',
        level: 2,
        moves: [
          'e4', 'e6', 'd4', 'd5', 'Nc3', 'Bb4', 'e5', 'c5',
          'a3', 'Bxc3+', 'bxc3', 'Ne7', 'Nf3', 'Qa5', 'Bd2', 'Nbc6'
        ],
        notes: [
          'White opens 1.e4.',
          'French Defense.',
          'White plays 2.d4.',
          'Challenge e4.',
          'White defends e4 with the knight.',
          'The sharp Winawer! Pin the knight and indirectly attack e4.',
          'White gains central space.',
          'Attack White’s center right away.',
          'White questions your bishop.',
          'Shatter White’s queenside pawn structure with doubled c-pawns!',
          'White recaptures and keeps the bishop pair.',
          'Develop cleanly to e7 (ready to go to f5 or g6 without blocking ...f6).',
          'White develops.',
          'Attack the weak c3 pawn and pin the a3 pawn.',
          'White defends c3.',
          'Bring the second knight into the battle against d4 and c3!'
        ]
      },
      {
        id: 'fr-tarrasch',
        title: 'Tarrasch Variation: Open Center',
        level: 1,
        moves: [
          'e4', 'e6', 'd4', 'd5', 'Nd2', 'c5', 'exd5', 'Qxd5',
          'Ngf3', 'cxd4', 'Bc4', 'Qd6', 'O-O', 'Nf6'
        ],
        notes: [
          'White opens 1.e4.',
          'French Defense.',
          'White plays d4.',
          'Challenge e4.',
          'The Tarrasch Variation! White avoids the ...Bb4 pin.',
          'Strike back immediately with 3...c5!',
          'White captures on d5.',
          'Recapture with the queen to keep a clean pawn structure.',
          'White develops.',
          'Open the center by capturing on d4.',
          'White attacks your queen with tempo.',
          'Drop the queen back to a safe, active square.',
          'White castles kingside.',
          'Develop naturally; Black has free piece play and an easy game!'
        ]
      },
      {
        id: 'fr-classical',
        title: 'Classical Variation: Steinitz Counterplay',
        level: 2,
        moves: [
          'e4', 'e6', 'd4', 'd5', 'Nc3', 'Nf6', 'e5', 'Nfd7',
          'f4', 'c5', 'Nf3', 'Nc6', 'Be3', 'cxd4', 'Nxd4', 'Bc5'
        ],
        notes: [
          'White opens 1.e4.',
          'French Defense.',
          'White takes the center.',
          'Challenge e4.',
          'White defends e4.',
          'Develop and attack e4 directly.',
          'White advances with tempo.',
          'Retreat to d7—from here the knight supports both ...c5 and ...f6!',
          'White builds an imposing pawn wall.',
          'Immediately attack White’s center!',
          'White reinforces d4.',
          'Add pressure to d4.',
          'White guards d4 again.',
          'Open the c-file by taking on d4.',
          'White recaptures.',
          'Develop actively and challenge White’s central knight!'
        ]
      },
      {
        id: 'fr-exchange',
        title: 'Exchange Variation: Active Symmetry',
        level: 1,
        moves: [
          'e4', 'e6', 'd4', 'd5', 'exd5', 'exd5', 'Nf3', 'Nf6',
          'Bd3', 'Bd6', 'O-O', 'O-O', 'Bg5', 'Bg4'
        ],
        notes: [
          'White opens 1.e4.',
          'French Defense.',
          'White claims the center.',
          'Strike at e4.',
          'White chooses the quiet Exchange Variation.',
          'Recapture symmetrically—now your c8-bishop is completely free!',
          'White develops.',
          'Develop cleanly toward the center.',
          'White aims at the kingside.',
          'Place your bishop on its most active diagonal.',
          'White castles.',
          'Castle safely.',
          'White pins your knight.',
          'Counter-pin immediately! Black has completely equalized with zero problems.'
        ]
      }
    ],
    middlegameStrategy: {
      corePawnStructure:
        'Interlocking pawn chain (White d4-e5 vs Black d5-e6). Black attacks the base (d4) with ...c5 and later undermines the head (e5) with ...f6.',
      whitePlans: [
        {
          title: 'Kingside Space Attack',
          description: 'Use the e5 space advantage to build a kingside attack with Bd3, Qg4, and f4-f5.',
          pawnBreaks: ['f4-f5'],
          keyMoves: ['Bd3', 'f4', 'Qg4', 'f5'],
          piecePlacement: 'Queen on g4, Bishop on d3, Rook on f1'
        }
      ],
      blackPlans: [
        {
          title: 'Double Pawn Break (...c5 & ...f6)',
          description: 'Bombard d4 with ...c5, ...Nc6, ...Qb6, and break White’s head pawn with ...f7-f6.',
          pawnBreaks: ['...c7-c5', '...f7-f6'],
          keyMoves: ['...c5', '...Nc6', '...Qb6', '...f6'],
          piecePlacement: 'Queen on b6, Rook on c8/f8'
        }
      ],
      criticalSquares: ['d4', 'e5', 'c4', 'f6'],
      endgameTransitionNote:
        'Trade off or activate your light-squared bishop on c8 before entering minor piece endgames.'
    }
  },

  // =========================================================================
  // 7. KING'S INDIAN DEFENSE (Black — 5 Variations)
  // =========================================================================
  {
    id: 'kings-indian',
    eco: 'E60',
    name: "King's Indian Defense",
    side: 'black',
    category: 'd4',
    difficulty: 3,
    coachBlurb: "Love kingside attacks? The King's Indian launches a fiery ...f5-f4 pawn storm!",
    description:
      'Hypermodern, uncompromising counterattacking weapon against 1.d4. Black invites a huge White center, then explodes it with ...e5 or ...f5.',
    rootMoves: ['d4', 'Nf6', 'c4', 'g6'],
    variations: [
      {
        id: 'kid-classical',
        title: 'Classical Mar del Plata: Kingside Storm',
        level: 1,
        moves: [
          'd4', 'Nf6', 'c4', 'g6', 'Nc3', 'Bg7', 'e4', 'd6',
          'Nf3', 'O-O', 'Be2', 'e5', 'O-O', 'Nc6', 'd5', 'Ne7',
          'Ne1', 'Nd7', 'Be3', 'f5'
        ],
        notes: [
          'White opens 1.d4.',
          'Stop e4 for a moment and stay flexible.',
          'White grabs queenside space.',
          'Prepare the signature King’s Indian fianchetto!',
          'White builds central control.',
          'Your dark-squared bishop becomes a powerhouse on g7.',
          'White erects the big classical center.',
          'Prepare the thematic ...e5 strike.',
          'White develops.',
          'Castle safely before exploding the center.',
          'White prepares to castle.',
          'Strike right at White’s center with ...e5!',
          'White castles kingside.',
          'Add pressure to d4 and force White to decide the center.',
          'White locks the center—now the race on opposite wings begins!',
          'Drop the knight back to support ...f5 and reroute to g6.',
          'White prepares f3 and c5 on the queenside.',
          'Clear the f-pawn so your kingside avalanche can begin!',
          'White develops.',
          'Launch the iconic ...f5 pawn storm! Next come ...f4, ...g5, and ...g4 for checkmate!'
        ]
      },
      {
        id: 'kid-samisch',
        title: 'Sämisch Variation: Queenside Strike',
        level: 2,
        moves: [
          'd4', 'Nf6', 'c4', 'g6', 'Nc3', 'Bg7', 'e4', 'd6',
          'f3', 'O-O', 'Be3', 'c5', 'Nge2', 'Nc6', 'd5', 'Ne5'
        ],
        notes: [
          'White plays 1.d4.',
          'Develop cleanly.',
          'White pushes c4.',
          'Prepare ...Bg7.',
          'White develops.',
          'Fianchetto the bishop.',
          'White claims the center.',
          'Control e5.',
          'The Sämisch! White reinforces e4 and prepares Qd2 and O-O-O.',
          'Castle immediately.',
          'White develops the bishop.',
          'Counter-strike with ...c5 to exploit White’s slow kingside development!',
          'White develops.',
          'Attack d4 and prepare to hop into e5.',
          'White closes the center.',
          'Leap into the juicy e5 outpost, targeting c4 immediately!'
        ]
      },
      {
        id: 'kid-four-pawns',
        title: 'Four Pawns Attack: Counter-Explosion',
        level: 2,
        moves: [
          'd4', 'Nf6', 'c4', 'g6', 'Nc3', 'Bg7', 'e4', 'd6',
          'f4', 'O-O', 'Nf3', 'c5', 'd5', 'e6', 'Be2', 'exd5'
        ],
        notes: [
          'White plays 1.d4.',
          'Flexible knight development.',
          'White pushes c4.',
          'Fianchetto setup.',
          'White develops.',
          'Bishop to g7.',
          'White occupies e4.',
          'Prepare counterplay.',
          'The aggressive Four Pawns Attack! White overextends in the center.',
          'Castle fast before opening lines against White’s uncastled king.',
          'White develops.',
          'Immediately challenge White’s overextended pawn front!',
          'White advances.',
          'Undermine the d5 spearhead with ...e6!',
          'White prepares castling.',
          'Rip open the e-file so ...Re8 can punish White’s loose center!'
        ]
      },
      {
        id: 'kid-fianchetto',
        title: 'Fianchetto System: Solid ...c6 & ...e5',
        level: 1,
        moves: [
          'd4', 'Nf6', 'c4', 'g6', 'Nf3', 'Bg7', 'g3', 'O-O',
          'Bg2', 'd6', 'O-O', 'Nbd7', 'Nc3', 'e5', 'e4', 'c6'
        ],
        notes: [
          'White opens 1.d4.',
          'Develop the knight.',
          'White pushes c4.',
          'Prepare ...Bg7.',
          'White develops.',
          'Place the bishop on g7.',
          'White chooses the positional Fianchetto System.',
          'Castle early.',
          'White completes the fianchetto.',
          'Support ...e5.',
          'White castles.',
          'Develop to d7 to back up the ...e5 advance cleanly.',
          'White develops.',
          'Claim your share of the center with ...e5!',
          'White takes e4.',
          'Solidify d5 and prepare ...Qb6 or ...Re8 with balanced dynamic play.'
        ]
      },
      {
        id: 'kid-exchange-line',
        title: 'Exchange Variation: Central Outpost',
        level: 1,
        moves: [
          'd4', 'Nf6', 'c4', 'g6', 'Nc3', 'Bg7', 'e4', 'd6',
          'Nf3', 'O-O', 'Be2', 'e5', 'dxe5', 'dxe5', 'Qxd8', 'Rxd8'
        ],
        notes: [
          'White plays 1.d4.',
          'Develop knight.',
          'White pushes c4.',
          'Fianchetto setup.',
          'White develops.',
          'Bishop to g7.',
          'White grabs the center.',
          'Prepare ...e5.',
          'White develops.',
          'Castle kingside.',
          'White prepares to castle.',
          'Challenge White’s center.',
          'White simplifies with the Exchange Variation.',
          'Recapture toward the center—you control the juicy d4 square!',
          'White trades queens.',
          'Activate your rook on the open d-file; Black is rock-solid with ...c6 and ...Nd7 coming!'
        ]
      }
    ],
    middlegameStrategy: {
      corePawnStructure:
        'Locked center (White d5 vs Black e5). Opposite-wing race: White attacks the queenside (c5) while Black storms the kingside (...f5-f4, ...g5-g4).',
      whitePlans: [
        {
          title: 'Queenside C-File Breakthrough',
          description: 'Advance c4-c5, open the c-file, and invade c7.',
          pawnBreaks: ['c4-c5'],
          keyMoves: ['c5', 'cxd6', 'Nb5', 'Rc7'],
          piecePlacement: 'Rook on c7, Knight on b5, Bishop on f2'
        }
      ],
      blackPlans: [
        {
          title: 'Kingside Mating Avalanche',
          description: 'Push ...f5-f4, ...g5-g4, bring knights to g6/f6, and storm White’s king.',
          pawnBreaks: ['...f5-f4', '...g5-g4'],
          keyMoves: ['...f5', '...f4', '...g5', '...Ng6', '...g4'],
          piecePlacement: 'Knights on g6/f6, Rook on f7/g7'
        }
      ],
      criticalSquares: ['c7', 'f4', 'g4', 'd6'],
      endgameTransitionNote:
        'Black wants a fierce middlegame attack before White’s queenside pawn majority wins the endgame.'
    }
  },

  // =========================================================================
  // 8. LONDON SYSTEM (White — 5 Variations)
  // =========================================================================
  {
    id: 'london-system',
    eco: 'D02',
    name: 'London System',
    side: 'white',
    category: 'd4',
    difficulty: 1,
    recommended: true,
    coachBlurb: 'The London System is ultra-solid, easy to learn, and works against almost any Black setup.',
    description:
      'Universal, rock-solid 1.d4 system. White builds an impenetrable pawn pyramid (c3-d4-e3) with the dark-squared bishop active on f4.',
    rootMoves: ['d4', 'd5', 'Bf4'],
    variations: [
      {
        id: 'lon-classical',
        title: 'Classical Pyramid: e5 Outpost',
        level: 1,
        moves: [
          'd4', 'd5', 'Bf4', 'Nf6', 'e3', 'e6', 'Nd2', 'c5',
          'c3', 'Nc6', 'Ngf3', 'Bd6', 'Bg3', 'O-O', 'Bd3'
        ],
        notes: [
          'Open solidly with 1.d4.',
          'Black claims the center.',
          'The London Bishop! Get it outside the pawn chain BEFORE playing e3.',
          'Black develops naturally.',
          'Build the first wall of your London Pyramid.',
          'Black prepares to develop the dark-squared bishop.',
          'Develop to d2 so c3 stays open for your pawn pyramid.',
          'Black challenges your d4 anchor.',
          'Complete the impenetrable c3-d4-e3 London Pyramid!',
          'Black develops toward the center.',
          'Develop the kingside knight and control e5.',
          'Black challenges your f4-bishop.',
          'Retreat to g3! If Black captures, hxg3 opens your h-file for a deadly rook attack!',
          'Black castles kingside.',
          'Aim at h7—next plant your knight on e5 and launch a kingside attack!'
        ]
      },
      {
        id: 'lon-anti-qb6',
        title: 'Against Early ...Qb6: Tactical Defense',
        level: 1,
        moves: [
          'd4', 'd5', 'Bf4', 'c5', 'e3', 'Nc6', 'c3', 'Qb6',
          'Qb3', 'c4', 'Qc2', 'Bf5', 'Qc1'
        ],
        notes: [
          'Open 1.d4.',
          'Black plays 1...d5.',
          'Develop the London bishop.',
          'Black hits the center early.',
          'Reinforce d4.',
          'Black develops.',
          'Complete the pawn pyramid.',
          'Black immediately attacks your undefended b2 pawn!',
          'Calmly defend b2 with Qb3—if Black trades queens, axb3 opens your a-file!',
          'Black tries to chase your queen.',
          'Drop back to c2 while keeping control of e4.',
          'Black activates the bishop with tempo.',
          'Step back neatly to c1; you are completely solid and ready for Nd2 and Ngf3.'
        ]
      },
      {
        id: 'lon-vs-kid',
        title: 'Against King’s Indian Setup: h4 Attack',
        level: 2,
        moves: [
          'd4', 'Nf6', 'Bf4', 'g6', 'Nc3', 'Bg7', 'e4', 'd6',
          'Qd2', 'O-O', 'O-O-O', 'Nc6', 'Bh6'
        ],
        notes: [
          'Open 1.d4.',
          'Black plays 1...Nf6.',
          'Develop the bishop to f4.',
          'Black chooses a King’s Indian setup.',
          'Switch to the aggressive 150/Jobava London plan with Nc3!',
          'Black fianchettoes the bishop.',
          'Grab the center with e4 now that Black didn’t play ...d5!',
          'Black prevents e5.',
          'Form the Queen + Bishop battery aiming at h6!',
          'Black castles kingside.',
          'Castle queenside for a ferocious opposite-side attack!',
          'Black develops.',
          'Trade off Black’s prized g7 defender—next launch h4-h5 for checkmate!'
        ]
      },
      {
        id: 'lon-jobava',
        title: 'Jobava London: Nb5 Threat',
        level: 2,
        moves: [
          'd4', 'd5', 'Nc3', 'Nf6', 'Bf4', 'c5', 'e3', 'Nc6',
          'Nb5', 'Qa5+', 'c3', 'e5', 'dxe5'
        ],
        notes: [
          'Open 1.d4.',
          'Black plays 1...d5.',
          'The Jobava London! Put the knight on c3 to threaten Nb5-c7.',
          'Black develops.',
          'Aim your bishop straight at c7!',
          'Black strikes at d4.',
          'Reinforce d4 and open your light-squared bishop.',
          'Black forgets to stop Nb5!',
          'Leap to b5, threatening a devastating fork on c7!',
          'Black gives check to distract you.',
          'Block calmly with c3 while keeping the c7 threat alive.',
          'Black tries to counter-attack in the center.',
          'Capture on e5 with a clear advantage and relentless threats!'
        ]
      },
      {
        id: 'lon-pillsbury',
        title: 'Pillsbury Attack: f4 & Ne5 Setup',
        level: 1,
        moves: [
          'd4', 'd5', 'Bf4', 'Nf6', 'e3', 'c5', 'c3', 'Nc6',
          'Nd2', 'e6', 'Ngf3', 'Bd6', 'Bg3', 'O-O', 'Bd3', 'b6',
          'Ne5', 'Bb7', 'f4'
        ],
        notes: [
          'Open 1.d4.',
          'Black plays 1...d5.',
          'London bishop on f4.',
          'Black develops.',
          'Reinforce d4.',
          'Black challenges the center.',
          'Complete the London Pyramid.',
          'Black develops.',
          'Support Ngf3 and e4.',
          'Black prepares ...Bd6.',
          'Control the juicy e5 square.',
          'Black challenges your bishop.',
          'Retreat cleanly to g3.',
          'Black castles.',
          'Point the light-squared bishop at h7.',
          'Black prepares to fianchetto the queen’s bishop.',
          'Anchor your monster knight directly on the e5 outpost!',
          'Black develops to b7.',
          'Cement the e5 knight with f4! Next come Qf3 and g4 for an unstoppable kingside attack.'
        ]
      }
    ],
    middlegameStrategy: {
      corePawnStructure:
        'The London Pyramid (c3-d4-e3-f4). White anchors a dominant knight on e5 and launches a kingside attack.',
      whitePlans: [
        {
          title: 'The Pillsbury Kingside Storm',
          description: 'Plant Ne5, cement it with f4, swing the queen to f3/h3, and push g4-g5.',
          pawnBreaks: ['g4-g5', 'e3-e4'],
          keyMoves: ['Ne5', 'f4', 'Qf3', 'g4', 'Qh3'],
          piecePlacement: 'Knight on e5, Bishop on d3, Queen on f3/h3'
        }
      ],
      blackPlans: [
        {
          title: 'Queenside Pressure & ...e5 Break',
          description: 'Pressure b2/d4 with ...Qb6 and ...cxd4, then challenge e5.',
          pawnBreaks: ['...c5xd4', '...e6-e5'],
          keyMoves: ['...Qb6', '...cxd4', '...Ne7', '...Nf5'],
          piecePlacement: 'Queen on b6, Bishop on b7'
        }
      ],
      criticalSquares: ['e5', 'd4', 'f4', 'h7'],
      endgameTransitionNote:
        'White’s ultra-solid pyramid leaves almost zero structural targets in the endgame.'
    }
  },

  // =========================================================================
  // 9. QUEEN'S GAMBIT DECLINED (Black — 4 Variations)
  // =========================================================================
  {
    id: 'queens-gambit-declined',
    eco: 'D37',
    name: "Queen's Gambit Declined",
    side: 'black',
    category: 'd4',
    difficulty: 2,
    recommended: true,
    coachBlurb: "The Queen's Gambit Declined is a rock-solid classical defense trusted by amateurs and Grandmasters.",
    description:
      "Classical, evergreen defense to the Queen's Gambit, a dependable favorite of amateurs and Grandmasters.",
    rootMoves: ['d4', 'd5', 'c4', 'e6'],
    variations: [
      {
        id: 'qgd-orthodox-black',
        title: 'Orthodox Defense: Capablanca Freeing Maneuver',
        level: 1,
        moves: [
          'd4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'Bg5', 'Be7',
          'e3', 'O-O', 'Nf3', 'Nbd7', 'Rc1', 'c6', 'Bd3', 'dxc4',
          'Bxc4', 'Nd5'
        ],
        notes: [
          'White opens with 1.d4.',
          'Stake an equal share in the center right away.',
          'White offers the Queen’s Gambit.',
          'Decline cleanly and fortify your d5 anchor.',
          'White adds pressure to d5.',
          'Develop and reinforce d5.',
          'White pins your f6 knight.',
          'Break the pin calmly and prepare to castle.',
          'White opens the light-squared bishop.',
          'Castle kingside for immediate safety.',
          'White develops the kingside knight.',
          'Develop smoothly to d7, supporting ...c5 or ...e5 later.',
          'White activates the rook on the c-file.',
          'Build a rock-solid triangle on c6-d5-e6.',
          'White develops the bishop.',
          'Capture on c4 to win a tempo before freeing your pieces.',
          'White recaptures with the bishop.',
          'Capablanca’s famous freeing maneuver! Swap off minor pieces to relieve all cramp.'
        ]
      },
      {
        id: 'qgd-exchange-black',
        title: 'Exchange Variation: Kingside Counterplay',
        level: 1,
        moves: [
          'd4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'cxd5', 'exd5',
          'Bg5', 'Be7', 'e3', 'c6', 'Bd3', 'Nbd7', 'Qc2', 'O-O',
          'Nf3', 'Re8'
        ],
        notes: [
          'White plays 1.d4.',
          'Occupy d5.',
          'White plays c4.',
          'Reinforce d5.',
          'White develops.',
          'Develop and protect d5.',
          'White exchanges on d5.',
          'Recapture with the e-pawn — freeing your light-squared bishop immediately!',
          'White pins the knight.',
          'Break the pin smoothly.',
          'White plays e3.',
          'Bolster d5 solidly.',
          'White develops to d3.',
          'Develop the second knight toward e8/f8-g6.',
          'White eyes h7 and e4.',
          'Castle kingside safely.',
          'White develops.',
          'Claim the half-open e-file! Next reroute ...Nf8 and ...Ne4 for kingside counterplay.'
        ]
      },
      {
        id: 'qgd-tartakower',
        title: 'Tartakower Defense: Active ...b6 Fianchetto',
        level: 2,
        moves: [
          'd4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'Bg5', 'Be7',
          'e3', 'O-O', 'Nf3', 'h6', 'Bh4', 'b6', 'Bd3', 'Bb7'
        ],
        notes: [
          'White opens 1.d4.',
          'Reply symmetrically with 1...d5.',
          'White offers the c4 pawn.',
          'Decline solidly with 2...e6.',
          'White pressures d5.',
          'Develop and defend d5.',
          'White pins your knight.',
          'Unpin and prepare castling.',
          'White reinforces d4.',
          'Castle kingside.',
          'White develops.',
          'Put the question to White’s bishop!',
          'White preserves the pin.',
          'The Tartakower Defense! Fianchetto your c8-bishop to solve its development cleanly.',
          'White develops the light-squared bishop.',
          'Activate the bishop on the long diagonal, ready for ...Nbd7 and ...c5!'
        ]
      },
      {
        id: 'qgd-ragozin',
        title: 'Ragozin Defense: Active ...Bb4 Pin',
        level: 2,
        moves: [
          'd4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'Nf3', 'Bb4',
          'Bg5', 'dxc4', 'e4', 'c5', 'Bxc4', 'cxd4'
        ],
        notes: [
          'White opens 1.d4.',
          'Claim central space.',
          'White plays c4.',
          'Support d5.',
          'White develops.',
          'Develop and defend d5.',
          'White develops the kingside knight.',
          'The dynamic Ragozin! Pin the c3 knight to fight actively for e4.',
          'White counter-pins.',
          'Snatch the c4 pawn and force sharp play.',
          'White grabs the center.',
          'Counter-strike immediately at White’s d4 pawn!',
          'White recaptures c4.',
          'Open the center with active piece play and counter-chances!'
        ]
      }
    ],
    middlegameStrategy: {
      corePawnStructure:
        'Classical d5/e6 wall. Black uses Capablanca’s ...Nd5 trade or the ...c5 / ...e5 pawn breaks to equalize cleanly.',
      whitePlans: [
        {
          title: 'Queenside Minority Attack',
          description: 'Advance b4-b5 to create a backward pawn on c6.',
          pawnBreaks: ['b4-b5'],
          keyMoves: ['Rab1', 'b4', 'b5'],
          piecePlacement: 'Rooks on b1 and c1'
        }
      ],
      blackPlans: [
        {
          title: 'Freeing Trades & ...c5 Break',
          description: 'Swap minor pieces with ...Nd5 or fianchetto ...Bb7, then strike with ...c5.',
          pawnBreaks: ['...c6-c5', '...e6-e5'],
          keyMoves: ['...Nd5', '...c5', '...Re8'],
          piecePlacement: 'Rook on e8/c8, active bishops'
        }
      ],
      criticalSquares: ['d5', 'e4', 'c5', 'c6'],
      endgameTransitionNote:
        'Once Black frees the c8-bishop, the QGD structure leads to rock-solid, easy endgames.'
    }
  },

  // =========================================================================
  // 10. PETROV'S DEFENSE (Black — 4 Variations)
  // =========================================================================
  {
    id: 'petrovs-defense',
    eco: 'C42',
    name: "Petrov's Defense",
    side: 'black',
    category: 'e4',
    difficulty: 2,
    coachBlurb: "Petrov's Defense neutralizes White's sharp 1.e4 attacks with immediate counter-pressure!",
    description:
      'Enduring safety-first reply to the king pawn, inviting early trades to neutralize any quick attacking ideas.',
    rootMoves: ['e4', 'e5', 'Nf3', 'Nf6'],
    variations: [
      {
        id: 'pet-classical',
        title: 'Classical Attack: Clean Symmetry Break',
        level: 1,
        moves: [
          'e4', 'e5', 'Nf3', 'Nf6', 'Nxe5', 'd6', 'Nf3', 'Nxe4',
          'd4', 'd5', 'Bd3', 'Nc6', 'O-O', 'Be7'
        ],
        notes: [
          'White opens 1.e4.',
          'Reply classically with 1...e5.',
          'White attacks e5.',
          'Petrov’s Defense! Instead of defending e5 passively, counter-attack White’s e4 pawn!',
          'White captures e5.',
          'IMPORTANT: Always kick the knight with 3...d6 first! (Never 3...Nxe4?? which loses to 4.Qe2!).',
          'White’s knight retreats.',
          'Now safely win back the e4 pawn!',
          'White claims central space.',
          'Anchor your e4 knight securely with ...d5!',
          'White develops and eyes your knight.',
          'Develop cleanly and control d4/e5.',
          'White castles kingside.',
          'Prepare fast castling; Black has a super-solid, active position!'
        ]
      },
      {
        id: 'pet-steinitz',
        title: 'Steinitz Attack (3.d4): Central Simplification',
        level: 1,
        moves: [
          'e4', 'e5', 'Nf3', 'Nf6', 'd4', 'Nxe4', 'Bd3', 'd5',
          'Nxe5', 'Nd7', 'Nxd7', 'Bxd7', 'O-O', 'Qh4'
        ],
        notes: [
          'White plays 1.e4.',
          'Play 1...e5.',
          'White develops.',
          'Counter-attack with 2...Nf6.',
          'The Steinitz Attack: White strikes the center immediately.',
          'Capture the e4 pawn cleanly.',
          'White attacks your knight.',
          'Support the knight solidly with ...d5!',
          'White wins back e5.',
          'Challenge White’s strong e5 knight right away!',
          'White trades knights.',
          'Recapture smoothly while developing the light-squared bishop.',
          'White castles.',
          'Activate your queen toward the kingside; Black has great activity!'
        ]
      },
      {
        id: 'pet-three-knights',
        title: 'Three Knights (3.Nc3): Solid Development',
        level: 1,
        moves: [
          'e4', 'e5', 'Nf3', 'Nf6', 'Nc3', 'Nc6', 'Bb5', 'Bb4',
          'O-O', 'O-O', 'd3', 'd6'
        ],
        notes: [
          'White plays 1.e4.',
          'Play 1...e5.',
          'White develops.',
          'Petrov’s Defense.',
          'White defends e4 peacefully.',
          'Transpose into the rock-solid Four Knights Game.',
          'White pins the c6 knight.',
          'Mirror the active pin on c3!',
          'White castles.',
          'Castle safely.',
          'White defends e4.',
          'Mirror solidly — complete equality with zero weaknesses!'
        ]
      },
      {
        id: 'pet-stafford-safe',
        title: 'Against 3.Bc4: Fork Trick Refutation',
        level: 2,
        moves: [
          'e4', 'e5', 'Nf3', 'Nf6', 'Bc4', 'Nxe4', 'Nc3', 'Nxc3',
          'dxc3', 'f6', 'O-O', 'Nc6'
        ],
        notes: [
          'White plays 1.e4.',
          'Play 1...e5.',
          'White develops.',
          'Petrov’s Defense.',
          'White tries the tricky Boden-Kieseritzky / Urusov Gambit!',
          'Accept the e4 pawn boldly.',
          'White offers a pawn for quick development.',
          'Trade off the knight cleanly.',
          'White opens the d-file.',
          'Key defensive move! Blunt White’s c4-bishop and defend e5 solidly.',
          'White castles.',
          'Develop cleanly; Black is a full pawn ahead with a solid fortress!'
        ]
      }
    ],
    middlegameStrategy: {
      corePawnStructure:
        'Open symmetrical e-file. Black neutralizes early attacks via active piece trades and solid central outposts on e4/d5.',
      whitePlans: [
        {
          title: 'C4 Break Against d5',
          description: 'Play c4 to challenge Black’s d5 anchor and create an asymmetrical struggle.',
          pawnBreaks: ['c2-c4'],
          keyMoves: ['c4', 'Nc3', 'Re1'],
          piecePlacement: 'Rooks on e1 and c1'
        }
      ],
      blackPlans: [
        {
          title: 'Active Outpost on e4 & Solid Structure',
          description: 'Maintain active pieces on the e-file and neutralize White’s initiative before outplaying in the endgame.',
          pawnBreaks: ['...c7-c5'],
          keyMoves: ['...Be7', '...O-O', '...Re8', '...Bf5'],
          piecePlacement: 'Rook on e8, Bishop on f5/g4'
        }
      ],
      criticalSquares: ['e4', 'e5', 'd5', 'c5'],
      endgameTransitionNote:
        'Petrov endgames are notoriously resilient for Black with zero pawn weaknesses.'
    }
  },

  // =========================================================================
  // 11. SCOTCH GAME (White — 4 Variations)
  // =========================================================================
  {
    id: 'scotch-game',
    eco: 'C45',
    name: 'Scotch Game',
    side: 'white',
    category: 'e4',
    difficulty: 1,
    coachBlurb: 'Garry Kasparov revived the Scotch Game to blast open the center on move 3!',
    description:
      'Direct, aggressive 1.e4 opening that immediately opens the center on move 3 for fast piece play and attacking chances.',
    rootMoves: ['e4', 'e5', 'Nf3', 'Nc6', 'd4'],
    variations: [
      {
        id: 'sco-classical',
        title: 'Classical Variation (4...Bc5): Central Domination',
        level: 1,
        moves: [
          'e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4', 'Nxd4', 'Bc5',
          'Be3', 'Qf6', 'c3', 'Nge7', 'Bc4', 'O-O', 'O-O'
        ],
        notes: [
          'Seize the center with 1.e4.',
          'Black mirrors with 1...e5.',
          'Develop and attack e5.',
          'Black defends e5.',
          'The Scotch Game! Immediately crack open the center on move 3!',
          'Black captures to avoid being pushed off the board.',
          'Recapture centrally with the knight.',
          'Black develops with tempo against your d4 knight.',
          'Reinforce d4 with a developing move (threatening Nxc6!).',
          'Black triples up against d4.',
          'Solidly anchor your d4 knight and open c2/b3.',
          'Black develops to e7.',
          'Aim at f7 with strong central control.',
          'Black castles kingside.',
          'Castle safely — White enjoys more central space and effortless piece play!'
        ]
      },
      {
        id: 'sco-schmidt',
        title: 'Schmidt Variation (4...Nf6): Space Squeeze',
        level: 1,
        moves: [
          'e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4', 'Nxd4', 'Nf6',
          'Nxc6', 'bxc6', 'e5', 'Qe7', 'Qe2', 'Nd5', 'c4'
        ],
        notes: [
          'Open 1.e4.',
          'Black plays 1...e5.',
          'Attack e5.',
          'Black defends e5.',
          'Scotch Game!',
          'Black captures.',
          'Recapture centrally.',
          'The Schmidt Variation: Black counter-attacks e4 immediately.',
          'Trade on c6 to fracture Black’s queenside pawns!',
          'Black recaptures toward the center.',
          'Kick Black’s knight with tempo!',
          'Black pins your e5 pawn to the king.',
          'Unpin smoothly while defending e5!',
          'Black leaps into the center.',
          'Chase the knight again! White has a big space advantage and better pawn structure.'
        ]
      },
      {
        id: 'sco-gambit',
        title: 'Scotch Gambit: Rapid Attack on f7',
        level: 2,
        moves: [
          'e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4', 'Bc4', 'Bc5',
          'c3', 'Nf6', 'cxd4', 'Bb4+', 'Bd2', 'Bxd2+', 'Nbxd2'
        ],
        notes: [
          'Open 1.e4.',
          'Black plays 1...e5.',
          'Attack e5.',
          'Black defends e5.',
          'Scotch Game!',
          'Black captures.',
          'The Scotch Gambit! Skip recapturing immediately to target f7 at lightning speed!',
          'Black develops.',
          'Offer another pawn to build a massive pawn center.',
          'Black develops and attacks e4.',
          'Reclaim your huge d4+e4 pawn center with tempo!',
          'Black gives check.',
          'Block cleanly with development.',
          'Black trades bishops.',
          'Recapture toward the center; White has a dream attacking setup!'
        ]
      },
      {
        id: 'sco-mieses',
        title: 'Mieses Line: Endgame Pawn Majority',
        level: 2,
        moves: [
          'e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4', 'Nxd4', 'Nf6',
          'Nxc6', 'bxc6', 'e5', 'Qe7', 'Qe2', 'Nd5', 'c4', 'Ba6',
          'b3'
        ],
        notes: [
          'Open 1.e4.',
          'Black plays 1...e5.',
          'Attack e5.',
          'Black defends e5.',
          'Scotch Game!',
          'Black takes.',
          'Recapture centrally.',
          'Black attacks e4.',
          'Inflict doubled c-pawns.',
          'Black recaptures.',
          'Gain space with tempo.',
          'Black pins the e-pawn.',
          'Defend e5 and prepare development.',
          'Black centralizes the knight.',
          'Attack the d5 knight.',
          'Black pins your c4 pawn to the queen!',
          'Calmly support c4; White keeps a lasting structural edge for both middlegame and endgame!'
        ]
      }
    ],
    middlegameStrategy: {
      corePawnStructure:
        'Open center with White holding an extra central pawn (e4/e5) and superior kingside pawn majority.',
      whitePlans: [
        {
          title: 'Central Space & Kingside Push',
          description: 'Use the e4/e5 space advantage to coordinate f4, Bc4, and kingside piece attacks.',
          pawnBreaks: ['f2-f4', 'e4-e5'],
          keyMoves: ['Be3', 'Bc4', 'O-O', 'f4'],
          piecePlacement: 'Active bishops on c4/e3, rooks on d1/e1'
        }
      ],
      blackPlans: [
        {
          title: 'Counter-Strike with ...d5',
          description: 'Free the position with ...d5 and target White’s central e-pawn.',
          pawnBreaks: ['...d7-d5'],
          keyMoves: ['...O-O', '...d5', '...Re8'],
          piecePlacement: 'Active queen and rooks along central files'
        }
      ],
      criticalSquares: ['d4', 'e5', 'f7', 'd5'],
      endgameTransitionNote:
        'White’s intact kingside pawn majority gives strong winning chances in simplified endgames.'
    }
  }
];

// Backward-compatible flattened OpeningInfo[] database for Coach Mode & Practice Board opening detection
export const OPENINGS_DATABASE: OpeningInfo[] = [
  // Root opening signatures so Coach/Practice modes detect openings early (e.g. after 1.e4 c6)
  ...OPENINGS.map(op => ({
    eco: op.eco,
    name: op.name,
    moves: op.rootMoves,
    description: op.description,
    category: op.category,
    side: op.side,
    middlegameStrategy: op.middlegameStrategy
  })),
  // Plus every full variation for deeper recognition
  ...OPENINGS.flatMap(op =>
    op.variations.map(v => ({
      eco: op.eco,
      name: `${op.name}: ${v.title}`,
      moves: v.moves,
      description: op.description,
      category: op.category,
      side: op.side,
      middlegameStrategy: op.middlegameStrategy
    }))
  )
];

export function findOpeningByMoves(sanMoves: string[]): OpeningInfo | null {
  if (!sanMoves || sanMoves.length === 0) return null;

  let bestMatch: OpeningInfo | null = null;
  let maxMatchedMoves = 0;

  for (const opening of OPENINGS_DATABASE) {
    if (opening.moves.length <= sanMoves.length) {
      let isMatch = true;
      for (let i = 0; i < opening.moves.length; i++) {
        if (opening.moves[i] !== sanMoves[i]) {
          isMatch = false;
          break;
        }
      }
      if (isMatch && opening.moves.length > maxMatchedMoves) {
        bestMatch = opening;
        maxMatchedMoves = opening.moves.length;
      }
    }
  }

  return bestMatch;
}
