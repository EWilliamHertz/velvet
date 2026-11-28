export type LoveInterestId = 'julian' | 'marcus' | 'soren';
export type CharacterId = LoveInterestId | 'david' | 'elena' | 'narrator';

export interface CharacterStats {
  tension: number; // 0 - 100
  trust: number;   // 0 - 100
}

export interface Character {
  id: CharacterId;
  name: string;
  title: string;
  tagline: string;
  accentColor: string;
  portraitUrl?: string; // Ready for Bunny.net CDN image URL
  dossierBio: string;
  isLoveInterest: boolean;
}

export interface StatEffects {
  alibiRisk?: number;
  julian?: Partial<CharacterStats>;
  marcus?: Partial<CharacterStats>;
  soren?: Partial<CharacterStats>;
}

export interface Choice {
  id: string;
  label: string;
  hint?: string; // Subtle stat-shift feedback tag
  nextSceneId: string;
  effects?: StatEffects;
  setFlags?: Record<string, boolean | string>;
  unlockPhoneThread?: LoveInterestId;
  triggerPhonePrompt?: boolean;
}

export interface Scene {
  id: string;
  chapter: number;
  title: string;
  location: string;
  timeLabel: string;
  speaker: CharacterId;
  speakerMood?: 'guarded' | 'intense' | 'warm' | 'detached' | 'vulnerable';
  text: string;
  backgroundGradient: string;
  backgroundImageUrl?: string; // Ready for Bunny.net CDN image URL
  ambientTag?: string;
  choices: Choice[];
  isChapterEnd?: boolean;
}

export interface PhoneReply {
  id: string;
  label: string;
  hint?: string;
  nextNodeId: string | null;
  effects?: StatEffects;
  setFlags?: Record<string, boolean | string>;
  advanceToSceneId?: string;
}

export interface PhoneMessage {
  id: string;
  sender: 'them' | 'elena';
  text: string;
  timestamp: string;
}

export interface PhoneNode {
  id: string;
  incomingMessages: PhoneMessage[];
  replies: PhoneReply[];
}

export interface PhoneThreadConfig {
  interestId: LoveInterestId;
  contactName: string;
  contactSubtitle: string;
  initialNodeId: string;
  nodes: Record<string, PhoneNode>;
}

export interface PhoneThreadState {
  currentNodeId: string | null;
  history: PhoneMessage[];
  unread: boolean;
  completed: boolean;
  unlocked: boolean;
}

export interface GameState {
  currentSceneId: string;
  visitedSceneIds: string[];
  alibiRisk: number;
  stats: Record<LoveInterestId, CharacterStats>;
  flags: Record<string, boolean | string>;
  phoneThreads: Record<LoveInterestId, PhoneThreadState>;
  lastUpdated: number;
}

export interface SaveSlot {
  slotId: number;
  savedAt: number;
  sceneTitle: string;
  chapter: number;
  alibiRisk: number;
  state: GameState;
}

export const CHARACTERS: Record<CharacterId, Character> = {
  elena: {
    id: 'elena',
    name: 'Elena',
    title: 'Senior Creative Strategist',
    tagline: 'Caught between a gilded routine and midnight.',
    accentColor: '#d4af37',
    dossierBio:
      'Sharp, observant, and quietly suffocating inside a three-year relationship that looks effortless from the outside.',
    isLoveInterest: false,
  },
  david: {
    id: 'david',
    name: 'David',
    title: 'Current Partner · M&A Associate',
    tagline: 'Always watching the clock—until he starts watching you.',
    accentColor: '#71717a',
    dossierBio:
      'Polished, predictable, and increasingly suspicious whenever your schedule stops matching his calendar.',
    isLoveInterest: false,
  },
  julian: {
    id: 'julian',
    name: 'Julian Vance',
    title: 'New Neighbor · Apt 4B',
    tagline: 'Architectural restorer with rain on his coat and secrets in his blueprints.',
    accentColor: '#d4af37',
    dossierBio:
      'Just moved into 4B at The Mercer. Speaks softly, notices everything, and lingers in hallways like he has nowhere else to be.',
    isLoveInterest: true,
  },
  marcus: {
    id: 'marcus',
    name: 'Marcus Thorne',
    title: 'Owner · The Velvet Room',
    tagline: 'Pours rare bourbon after midnight and remembers every alibi.',
    accentColor: '#9f1239',
    dossierBio:
      'Runs the city’s most discreet underground lounge. Protective, dangerous, and impossible to read under amber light.',
    isLoveInterest: true,
  },
  soren: {
    id: 'soren',
    name: 'Soren Lindqvist',
    title: 'Office Rival · Managing Director',
    tagline: 'Every argument feels like a negotiation for something else.',
    accentColor: '#e11d48',
    dossierBio:
      'Your sharpest competitor on the 34th floor. Cold in boardrooms, relentless in late-night messages.',
    isLoveInterest: true,
  },
  narrator: {
    id: 'narrator',
    name: 'Narration',
    title: '',
    tagline: '',
    accentColor: '#a1a1aa',
    dossierBio: '',
    isLoveInterest: false,
  },
};

export const PHONE_THREADS: Record<LoveInterestId, PhoneThreadConfig> = {
  julian: {
    interestId: 'julian',
    contactName: 'Julian (4B)',
    contactSubtitle: 'Shared wall · Apt 4B',
    initialNodeId: 'j_n1',
    nodes: {
      j_n1: {
        id: 'j_n1',
        incomingMessages: [
          {
            id: 'jm1',
            sender: 'them',
            text: 'Hope the unpacking isn’t carrying through the wall. These pre-war floorboards echo.',
            timestamp: '11:42 PM',
          },
        ],
        replies: [
          {
            id: 'jr1_a',
            label: 'Only footsteps. Should I be worried about what you’re building in there?',
            hint: 'Julian Tension +10',
            nextNodeId: 'j_n2_flirt',
            effects: { julian: { tension: 10, trust: 4 } },
          },
          {
            id: 'jr1_b',
            label: 'All quiet on my side. Welcome to the fourth floor, Julian.',
            hint: 'Julian Trust +8',
            nextNodeId: 'j_n2_warm',
            effects: { julian: { trust: 8, tension: 3 } },
          },
        ],
      },
      j_n2_flirt: {
        id: 'j_n2_flirt',
        incomingMessages: [
          {
            id: 'jm2a',
            sender: 'them',
            text: 'Nothing dangerous. Mostly pouring a glass of scotch and wondering if my neighbor sleeps.',
            timestamp: '11:44 PM',
          },
          {
            id: 'jm2a_2',
            sender: 'them',
            text: 'Our balconies are three feet apart, by the way. Just an architectural observation.',
            timestamp: '11:45 PM',
          },
        ],
        replies: [
          {
            id: 'jr2_a',
            label: 'Step onto the terrace in two minutes. I’ll bring my wine.',
            hint: 'Julian Tension +12 · Alibi Risk +8',
            nextNodeId: null,
            effects: { julian: { tension: 12, trust: 6 }, alibiRisk: 8 },
            setFlags: { midnightChoice: 'julian' },
            advanceToSceneId: 'ch1_julian_wall_branch',
          },
          {
            id: 'jr2_b',
            label: 'Dangerous observation for a Thursday night. Get some rest, Julian.',
            hint: 'Julian Tension +5',
            nextNodeId: null,
            effects: { julian: { tension: 5 } },
          },
        ],
      },
      j_n2_warm: {
        id: 'j_n2_warm',
        incomingMessages: [
          {
            id: 'jm2b',
            sender: 'them',
            text: 'Thank you, Elena. Better company than I expected in this building.',
            timestamp: '11:45 PM',
          },
        ],
        replies: [
          {
            id: 'jr2_c',
            label: 'If you need a spare corkscrew, I’m still awake in 4A.',
            hint: 'Julian Trust +6 · Tension +6',
            nextNodeId: null,
            effects: { julian: { trust: 6, tension: 6 }, alibiRisk: 5 },
            setFlags: { midnightChoice: 'julian' },
            advanceToSceneId: 'ch1_julian_wall_branch',
          },
          {
            id: 'jr2_d',
            label: 'Anytime. Goodnight, neighbor.',
            hint: 'Safe Alibi',
            nextNodeId: null,
            effects: { julian: { trust: 4 } },
          },
        ],
      },
    },
  },
  marcus: {
    interestId: 'marcus',
    contactName: 'Marcus Thorne',
    contactSubtitle: 'The Velvet Room',
    initialNodeId: 'm_n1',
    nodes: {
      m_n1: {
        id: 'm_n1',
        incomingMessages: [
          {
            id: 'mm1',
            sender: 'them',
            text: 'Booth four is empty. Rain’s keeping the tourists out.',
            timestamp: '11:36 PM',
          },
          {
            id: 'mm2',
            sender: 'them',
            text: 'Saw your name on the guest list tonight, then watched you walk past the door.',
            timestamp: '11:37 PM',
          },
        ],
        replies: [
          {
            id: 'mr1_a',
            label: 'I was with David. You know I couldn’t slip away—until now.',
            hint: 'Marcus Tension +12 · Alibi Risk +10',
            nextNodeId: 'm_n2_bold',
            effects: { marcus: { tension: 12, trust: 5 }, alibiRisk: 10 },
          },
          {
            id: 'mr1_b',
            label: 'Didn’t realize you kept tabs on the sidewalk, Marcus.',
            hint: 'Marcus Tension +8',
            nextNodeId: 'm_n2_cool',
            effects: { marcus: { tension: 8 } },
          },
        ],
      },
      m_n2_bold: {
        id: 'm_n2_bold',
        incomingMessages: [
          {
            id: 'mm3a',
            sender: 'them',
            text: 'The back alley entrance is unlocked until 1 AM. No cameras, no questions.',
            timestamp: '11:39 PM',
          },
        ],
        replies: [
          {
            id: 'mr2_a',
            label: 'Pour something neat. I’m grabbing my coat.',
            hint: 'Visit The Velvet Room · Alibi Risk +12',
            nextNodeId: null,
            effects: { marcus: { tension: 10, trust: 8 }, alibiRisk: 12 },
            setFlags: { midnightChoice: 'marcus' },
            advanceToSceneId: 'ch1_velvet_room_branch',
          },
          {
            id: 'mr2_b',
            label: 'Raincheck. Keep booth four warm for tomorrow.',
            hint: 'Marcus Trust +4',
            nextNodeId: null,
            effects: { marcus: { trust: 4, tension: 4 } },
          },
        ],
      },
      m_n2_cool: {
        id: 'm_n2_cool',
        incomingMessages: [
          {
            id: 'mm3b',
            sender: 'them',
            text: 'Only when someone looks like they’d rather be anywhere else.',
            timestamp: '11:40 PM',
          },
        ],
        replies: [
          {
            id: 'mr2_c',
            label: 'You’re dangerously observant. Fifteen minutes—just one drink.',
            hint: 'Visit The Velvet Room · Alibi Risk +10',
            nextNodeId: null,
            effects: { marcus: { tension: 10, trust: 6 }, alibiRisk: 10 },
            setFlags: { midnightChoice: 'marcus' },
            advanceToSceneId: 'ch1_velvet_room_branch',
          },
          {
            id: 'mr2_d',
            label: 'Goodnight, Marcus.',
            hint: 'Safe Alibi',
            nextNodeId: null,
            effects: { marcus: { tension: 3 } },
          },
        ],
      },
    },
  },
  soren: {
    interestId: 'soren',
    contactName: 'Soren Lindqvist',
    contactSubtitle: '34th Floor · Strategy',
    initialNodeId: 's_n1',
    nodes: {
      s_n1: {
        id: 's_n1',
        incomingMessages: [
          {
            id: 'sm1',
            sender: 'them',
            text: 'Check slide 14 of the Meridian deck before 8 AM. Unless you enjoy losing in front of the board.',
            timestamp: '11:29 PM',
          },
        ],
        replies: [
          {
            id: 'sr1_a',
            label: 'Is this professional courtesy, Soren, or an excuse to keep me awake?',
            hint: 'Soren Tension +12',
            nextNodeId: 's_n2_sharp',
            effects: { soren: { tension: 12, trust: 4 } },
          },
          {
            id: 'sr1_b',
            label: 'Already fixed it at 6 PM. Try harder tomorrow.',
            hint: 'Soren Trust +8 · Tension +6',
            nextNodeId: 's_n2_respect',
            effects: { soren: { trust: 8, tension: 6 } },
          },
        ],
      },
      s_n2_sharp: {
        id: 's_n2_sharp',
        incomingMessages: [
          {
            id: 'sm2a',
            sender: 'them',
            text: 'If I wanted an excuse, I’d call. Answer if you’re alone.',
            timestamp: '11:32 PM',
          },
        ],
        replies: [
          {
            id: 'sr2_a',
            label: 'I’m alone on my balcony. Call me.',
            hint: 'Soren Tension +10 · Alibi Risk +6',
            nextNodeId: null,
            effects: { soren: { tension: 10, trust: 6 }, alibiRisk: 6 },
            setFlags: { midnightChoice: 'soren' },
            advanceToSceneId: 'ch1_soren_balcony_branch',
          },
          {
            id: 'sr2_b',
            label: 'Save it for the conference room, Lindqvist.',
            hint: 'Soren Tension +4',
            nextNodeId: null,
            effects: { soren: { tension: 4 } },
          },
        ],
      },
      s_n2_respect: {
        id: 's_n2_respect',
        incomingMessages: [
          {
            id: 'sm2b',
            sender: 'them',
            text: 'Impressive. Still—there’s a clause on page 9 you didn’t catch. Two-minute call?',
            timestamp: '11:33 PM',
          },
        ],
        replies: [
          {
            id: 'sr2_c',
            label: 'Fine. Two minutes—don’t waste them.',
            hint: 'Soren Trust +6 · Tension +8',
            nextNodeId: null,
            effects: { soren: { trust: 6, tension: 8 }, alibiRisk: 5 },
            setFlags: { midnightChoice: 'soren' },
            advanceToSceneId: 'ch1_soren_balcony_branch',
          },
          {
            id: 'sr2_d',
            label: 'Email it. I’m clocking out.',
            hint: 'Safe Alibi',
            nextNodeId: null,
            effects: { soren: { trust: 3 } },
          },
        ],
      },
    },
  },
};

export const SCENES: Record<string, Scene> = {
  ch1_dinner_start: {
    id: 'ch1_dinner_start',
    chapter: 1,
    title: 'Glass & Rain',
    location: 'Le Marais Bistro · Midtown',
    timeLabel: '9:15 PM',
    speaker: 'narrator',
    text: 'Rain streaks the floor-to-ceiling glass of Le Marais, blurring the neon red of the avenue into watercolor. Across the linen tablecloth, David cuts his steak with surgical precision, his watch glinting under the low brass pendant.',
    backgroundimageurl: './images/window.jpg',
    backgroundGradient:
      'radial-gradient(circle at 20% 20%, rgba(159, 18, 57, 0.22), transparent 45%), radial-gradient(circle at 80% 75%, rgba(212, 175, 55, 0.14), transparent 50%), linear-gradient(160deg, #09090b 0%, #141218 55%, #09090b 100%)',
    ambientTag: 'Rain on Glass · Soft Jazz',
    choices: [
      {
        id: 'c1_observe',
        label: 'Trace the condensation on your wine glass and wait for him to speak',
        hint: 'Quiet Observation',
        nextSceneId: 'ch1_dinner_toast',
        effects: { alibiRisk: 0 },
      },
      {
        id: 'c1_break_silence',
        label: 'Ask him why he’s checked his phone three times since the appetizer',
        hint: 'Alibi Risk +4',
        nextSceneId: 'ch1_dinner_toast',
        effects: { alibiRisk: 4 },
        setFlags: { confrontedDavidAtDinner: true },
      },
    ],
  },

  ch1_dinner_toast: {
    id: 'ch1_dinner_toast',
    chapter: 1,
    title: 'Rehearsed Company',
    location: 'Le Marais Bistro · Table 12',
    timeLabel: '9:32 PM',
    speaker: 'david',
    speakerMood: 'detached',
    text: '“London’s pushing the merger timeline up to Monday,” David says without looking up from his plate. “I’ll need to stay at the downtown loft tonight—six a.m. call. You don’t mind taking a cab back to The Mercer alone, do you?”',
    backgroundImageUrl: './images/window.jpg',
    backgroundGradient:
      'radial-gradient(circle at 70% 25%, rgba(212, 175, 55, 0.16), transparent 45%), linear-gradient(180deg, #09090b 0%, #18181b 60%, #09090b 100%)',
    choices: [
      {
        id: 'c2_warm',
        label: '“Of course. Go close your deal—I’ll pour a glass of wine at home.”',
        hint: 'Alibi Risk -3',
        nextSceneId: 'ch1_dinner_restroom',
        effects: { alibiRisk: -3 },
      },
      {
        id: 'c2_distant',
        label: '“You’ve been at the loft three nights this week, David.”',
        hint: 'Alibi Risk +5',
        nextSceneId: 'ch1_dinner_restroom',
        effects: { alibiRisk: 5 },
      },
      {
        id: 'c2_excuse',
        label: '“I’m going to freshen up before we get the check.”',
        hint: 'Check Phone',
        nextSceneId: 'ch1_dinner_restroom',
        effects: { alibiRisk: 2 },
      },
    ],
  },

  ch1_dinner_restroom: {
    id: 'ch1_dinner_restroom',
    chapter: 1,
    title: 'A Glow in the Marble',
    location: 'Le Marais · Powder Room',
    timeLabel: '9:48 PM',
    speaker: 'elena',
    speakerMood: 'guarded',
    text: 'Inside the dark-veined marble powder room, the silence feels like oxygen. Your phone vibrates once against the vanity—two notifications stacked on the lock screen: a cryptic calendar ping from Soren, and a velvet-script VIP reminder from Marcus’s lounge.',
    backgroundGradient:
      'radial-gradient(circle at 50% 15%, rgba(212, 175, 55, 0.2), transparent 45%), radial-gradient(circle at 20% 80%, rgba(159, 18, 57, 0.2), transparent 50%), linear-gradient(150deg, #0c0a0e 0%, #18181b 100%)',
    choices: [
      {
        id: 'c3_soren',
        label: 'Preview Soren’s message—he never texts after nine without a reason',
        hint: 'Soren Tension +6',
        nextSceneId: 'ch1_dinner_exit',
        effects: { soren: { tension: 6 }, alibiRisk: 3 },
        unlockPhoneThread: 'soren',
      },
      {
        id: 'c3_marcus',
        label: 'Stare at Marcus’s Velvet Room invite a second too long',
        hint: 'Marcus Tension +6',
        nextSceneId: 'ch1_dinner_exit',
        effects: { marcus: { tension: 6 }, alibiRisk: 3 },
        unlockPhoneThread: 'marcus',
      },
      {
        id: 'c3_lock',
        label: 'Flip the phone face-down and smooth your lipstick',
        hint: 'Composed · Alibi Risk -2',
        nextSceneId: 'ch1_dinner_exit',
        effects: { alibiRisk: -2 },
      },
    ],
  },

  ch1_dinner_exit: {
    id: 'ch1_dinner_exit',
    chapter: 1,
    title: 'Under the Awning',
    location: 'Le Marais · Street Entrance',
    timeLabel: '10:10 PM',
    speaker: 'david',
    speakerMood: 'guarded',
    text: 'Outside, the valet pulls up a black town car. David kisses your cheek—cool, brief—and pauses as your screen lights up inside your clutch. “Everything okay at work?” he asks, his eyes lingering a beat longer than usual.',
    backgroundImageUrl: './images/window.jpg',
    backgroundGradient:
      'radial-gradient(circle at 80% 20%, rgba(159, 18, 57, 0.24), transparent 50%), linear-gradient(175deg, #09090b 0%, #111116 65%, #09090b 100%)',
    choices: [
      {
        id: 'c4_smooth',
        label: '“Just Soren panicking over tomorrow’s pitch deck. Nothing new.”',
        hint: 'Alibi Risk +2 · Soren +3',
        nextSceneId: 'ch1_cab_ride',
        effects: { alibiRisk: 2, soren: { tension: 3 } },
      },
      {
        id: 'c4_deflect',
        label: '“Just a building alert from The Mercer. Get some sleep, David.”',
        hint: 'Alibi Risk +6',
        nextSceneId: 'ch1_cab_ride',
        effects: { alibiRisk: 6 },
      },
    ],
  },

  ch1_cab_ride: {
    id: 'ch1_cab_ride',
    chapter: 1,
    title: 'Sodium Lights',
    location: 'Crosstown Cab · 5th Avenue',
    timeLabel: '10:34 PM',
    speaker: 'narrator',
    text: 'The cab slices through puddles, passing the discreet brass canopy of The Velvet Room two blocks before your street. Through the fogged window, you catch the silhouette of someone smoking under the awning—then the intersection turns green.',
    backgroundimageurl: './images/window.jpg',
    backgroundGradient:
      'radial-gradient(circle at 30% 35%, rgba(159, 18, 57, 0.28), transparent 45%), radial-gradient(circle at 75% 70%, rgba(212, 175, 55, 0.14), transparent 45%), linear-gradient(145deg, #09090b 0%, #161118 100%)',
    choices: [
      {
        id: 'c5_home',
        label: 'Lean your head against the glass and ride straight to The Mercer',
        hint: 'Head Home',
        nextSceneId: 'ch1_hallway_arrival',
      },
      {
        id: 'c5_glance',
        label: 'Look back through the rear window as the Velvet Room fades',
        hint: 'Marcus Tension +4',
        nextSceneId: 'ch1_hallway_arrival',
        effects: { marcus: { tension: 4 } },
      },
    ],
  },

  ch1_hallway_arrival: {
    id: 'ch1_hallway_arrival',
    chapter: 1,
    title: 'Fourth Floor Corridor',
    location: 'The Mercer · 4th Floor',
    timeLabel: '10:52 PM',
    speaker: 'narrator',
    text: 'The elevator opens onto the fourth floor with a soft chime. Amber sconces cast long shadows down the runner. Outside Apartment 4B—empty for six months—a stack of wooden architectural tubes and a brass desk lamp sit beside an open door.',
    backgroundGradient:
      'radial-gradient(circle at 50% 20%, rgba(212, 175, 55, 0.24), transparent 48%), linear-gradient(180deg, #0b090a 0%, #1c1614 55%, #09090b 100%)',
    choices: [
      {
        id: 'c6_slow',
        label: 'Slow your footsteps as you reach your door across the hall',
        hint: 'Meet 4B',
        nextSceneId: 'ch1_julian_encounter',
      },
    ],
  },

  ch1_julian_encounter: {
    id: 'ch1_julian_encounter',
    chapter: 1,
    title: 'The New Neighbor',
    location: 'The Mercer · Hallway outside 4A & 4B',
    timeLabel: '10:53 PM',
    speaker: 'julian',
    speakerMood: 'intense',
    text: 'A man steps out of 4B balancing a rolled blueprint under one arm and a rain-darkened wool coat over the other. He stops when he sees you—eyes dark, unhurried, taking in the silk of your dress. “Tell me you’re 4A,” he says softly. “And tell me you don’t play the drums at midnight.”',
    backgroundGradient:
      'radial-gradient(circle at 60% 25%, rgba(212, 175, 55, 0.25), transparent 45%), radial-gradient(circle at 20% 75%, rgba(159, 18, 57, 0.16), transparent 50%), linear-gradient(160deg, #09090b 0%, #191512 100%)',
    choices: [
      {
        id: 'c7_tease',
        label: '“Only when my neighbors move in at eleven at night.”',
        hint: 'Julian Tension +10',
        nextSceneId: 'ch1_julian_doorstep',
        effects: { julian: { tension: 10, trust: 4 } },
      },
      {
        id: 'c7_polite',
        label: '“I’m Elena, 4A. You’re safe—though the walls are thinner than they look.”',
        hint: 'Julian Trust +8',
        nextSceneId: 'ch1_julian_doorstep',
        effects: { julian: { trust: 8, tension: 4 } },
      },
      {
        id: 'c7_cool',
        label: '“Depends on how loud you unpack.”',
        hint: 'Julian Tension +6',
        nextSceneId: 'ch1_julian_doorstep',
        effects: { julian: { tension: 6 } },
      },
    ],
  },

  ch1_julian_doorstep: {
    id: 'ch1_julian_doorstep',
    chapter: 1,
    title: 'Cedar & Rain',
    location: 'The Mercer · Threshold of 4B',
    timeLabel: '10:57 PM',
    speaker: 'julian',
    speakerMood: 'warm',
    text: '“Julian,” he offers, shifting the heavy crate at his feet with the toe of his boot. The scent of rain and cedarwood drifts across the narrow corridor. “I restore old brownstones. Usually quieter than this, I promise. Though I seem to have locked my toolbox inside.”',
    backgroundGradient:
      'radial-gradient(circle at 45% 30%, rgba(212, 175, 55, 0.22), transparent 50%), linear-gradient(170deg, #09090b 0%, #1a1615 100%)',
    choices: [
      {
        id: 'c8_help',
        label: 'Hold his brass lamp while he props the door—let your fingers brush the base',
        hint: 'Julian Tension +10 · Trust +6',
        nextSceneId: 'ch1_julian_linger',
        effects: { julian: { tension: 10, trust: 6 }, alibiRisk: 3 },
      },
      {
        id: 'c8_talk',
        label: 'Lean against your doorframe and ask what brought him to The Mercer',
        hint: 'Julian Trust +8',
        nextSceneId: 'ch1_julian_linger',
        effects: { julian: { trust: 8, tension: 4 } },
      },
    ],
  },

  ch1_julian_linger: {
    id: 'ch1_julian_linger',
    chapter: 1,
    title: 'Between Two Doors',
    location: 'The Mercer · 4th Floor',
    timeLabel: '11:04 PM',
    speaker: 'julian',
    speakerMood: 'intense',
    text: 'He straightens up, closer now than the hallway requires. His gaze drops briefly to your keys, then back to your eyes. “You look like someone who had a very long dinner, Elena. Goodnight—unless you need a reason to stay up.”',
    backgroundGradient:
      'radial-gradient(circle at 65% 25%, rgba(159, 18, 57, 0.22), transparent 45%), radial-gradient(circle at 30% 70%, rgba(212, 175, 55, 0.18), transparent 50%), linear-gradient(155deg, #09090b 0%, #181416 100%)',
    choices: [
      {
        id: 'c9_linger',
        label: 'Hold his gaze a second longer before slipping inside 4A',
        hint: 'Julian Tension +8',
        nextSceneId: 'ch1_apartment_night',
        effects: { julian: { tension: 8 } },
        unlockPhoneThread: 'julian',
      },
      {
        id: 'c9_smile',
        label: '“Careful, Julian. You just moved in.”',
        hint: 'Julian Trust +5 · Tension +5',
        nextSceneId: 'ch1_apartment_night',
        effects: { julian: { trust: 5, tension: 5 } },
        unlockPhoneThread: 'julian',
      },
    ],
  },

  ch1_apartment_night: {
    id: 'ch1_apartment_night',
    chapter: 1,
    title: 'Midnight Unlocks',
    location: 'Apartment 4A · Living Room',
    timeLabel: '11:45 PM',
    speaker: 'narrator',
    text: 'The apartment is too quiet without David’s suitcase by the foyer. You kick off your heels, pour a glass of pinot noir, and watch the city glow through the rain. On the coffee table, your phone screen blooms with encrypted threads.',
    backgroundImageUrl: './images/apartment.jpg',
    backgroundGradient:
      'radial-gradient(circle at 25% 20%, rgba(159, 18, 57, 0.25), transparent 45%), radial-gradient(circle at 80% 30%, rgba(212, 175, 55, 0.16), transparent 45%), linear-gradient(180deg, #09090b 0%, #151218 100%)',
    ambientTag: 'Open Phone Mode to reply, or choose your night below',
    backgroundimageurl: './images/apartment.jpg',
    choices: [
      {
        id: 'c10_open_phone',
        label: 'Open Late-Night Texts (Phone Mode)',
        hint: 'Interactive Threads',
        nextSceneId: 'ch1_late_night_choice',
        triggerPhonePrompt: true,
      },
      {
        id: 'c10_skip_phone',
        label: 'Set the phone down and decide where the night takes you',
        hint: 'Continue Story',
        nextSceneId: 'ch1_late_night_choice',
      },
    ],
  },

  ch1_late_night_choice: {
    id: 'ch1_late_night_choice',
    chapter: 1,
    title: 'After Hours',
    location: 'Apartment 4A · Window Seat',
    timeLabel: '12:05 AM',
    speaker: 'elena',
    speakerMood: 'vulnerable',
    text: 'Midnight settles over the skyline. For the first time in months, nobody is managing your calendar. Three possibilities hum just beneath the surface—each one a crack in the alibi you’ve built.',
    backgroundGradient:
    'radial-gradient(circle at 50% 20%, rgba(159, 18, 57, 0.28), transparent 50%), linear-gradient(160deg, #09090b 0%, #171216 100%)',
    backgroundimageurl: './images/window.jpg',

      choices: [
      {
        id: 'c11_julian',
        label: 'Step onto the terrace with your wine—see if Julian is still awake',
        hint: 'Julian Route · Alibi Risk +6',
        nextSceneId: 'ch1_julian_wall_branch',
        effects: { julian: { tension: 8, trust: 5 }, alibiRisk: 6 },
      },
      {
        id: 'c11_marcus',
        label: 'Grab your trench coat and slip out to The Velvet Room',
        hint: 'Marcus Route · Alibi Risk +12',
        nextSceneId: 'ch1_velvet_room_branch',
        effects: { marcus: { tension: 10, trust: 5 }, alibiRisk: 12 },
      },
      {
        id: 'c11_soren',
        label: 'Call Soren back on the terrace—two minutes, strictly strategy',
        hint: 'Soren Route · Alibi Risk +5',
        nextSceneId: 'ch1_soren_balcony_branch',
        effects: { soren: { tension: 8, trust: 6 }, alibiRisk: 5 },
      },
    ],
  },

  ch1_julian_wall_branch: {
    id: 'ch1_julian_wall_branch',
    chapter: 1,
    title: 'Three Feet of Iron',
    location: '4A / 4B Shared Terrace',
    timeLabel: '12:18 AM',
    speaker: 'julian',
    speakerMood: 'warm',
    text: 'The wrought-iron divider separates your terrace from his by barely an arm’s reach. Julian is already there in a dark sweater, two glasses resting on the stone ledge. “I had a feeling you weren’t sleeping,” he murmurs, passing a glass across the gap. His knuckles graze yours—warm against the midnight chill.',
    backgroundImageUrl: './images/window.jpg',
    backgroundGradient:
      'radial-gradient(circle at 70% 25%, rgba(212, 175, 55, 0.26), transparent 45%), linear-gradient(165deg, #09090b 0%, #1b1713 100%)',
    choices: [
      {
        id: 'c12j_confide',
        label: '“My partner’s downtown tonight. The apartment felt too quiet.”',
        hint: 'Julian Trust +10 · Tension +6',
        nextSceneId: 'ch1_alibi_check',
        effects: { julian: { trust: 10, tension: 6 }, alibiRisk: 5 },
        setFlags: { revealedDavidToJulian: true },
      },
      {
        id: 'c12j_flirt',
        label: '“Good instincts, Julian. Careful what you wish for.”',
        hint: 'Julian Tension +12',
        nextSceneId: 'ch1_alibi_check',
        effects: { julian: { tension: 12 } },
      },
    ],
  },

  ch1_velvet_room_branch: {
    id: 'ch1_velvet_room_branch',
    chapter: 1,
    title: 'Booth Four',
    location: 'The Velvet Room · Back Alley Entrance',
    timeLabel: '12:22 AM',
    speaker: 'marcus',
    speakerMood: 'intense',
    text: 'Inside The Velvet Room, velvet banquettes swallow the sound of the rain. Marcus slides into booth four opposite you, setting down two crystal tumblers. “You walked past my door at ten,” he says, voice low enough to cut through the bassline. “What changed your mind at midnight, Elena?”',
    backgroundImageUrl: './images/lounge.jpg',
    backgroundGradient:
      'radial-gradient(circle at 35% 30%, rgba(159, 18, 57, 0.38), transparent 50%), radial-gradient(circle at 80% 80%, rgba(212, 175, 55, 0.16), transparent 45%), linear-gradient(160deg, #09090b 0%, #1c0d13 100%)',
    backgroundimageurl: './images/lounge.jpg',
      choices: [
      {
        id: 'c12m_honest',
        label: '“I needed somewhere nobody knows my name.”',
        hint: 'Marcus Trust +10 · Tension +8',
        nextSceneId: 'ch1_alibi_check',
        effects: { marcus: { trust: 10, tension: 8 }, alibiRisk: 6 },
      },
      {
        id: 'c12m_bold',
        label: '“You told me booth four was waiting.”',
        hint: 'Marcus Tension +12',
        nextSceneId: 'ch1_alibi_check',
        effects: { marcus: { tension: 12, trust: 4 }, alibiRisk: 8 },
      },
    ],
  },

  ch1_soren_balcony_branch: {
    id: 'ch1_soren_balcony_branch',
    chapter: 1,
    title: 'Static & Silk',
    location: 'Apartment 4A · Terrace Call',
    timeLabel: '12:20 AM',
    speaker: 'soren',
    speakerMood: 'intense',
    text: 'Soren’s voice comes through the speaker crisp and dangerously close. “Slide nine isn’t the only thing off, Elena. You’ve been distracted all week.” A pause—just the sound of his lighter clicking on the other end. “Tell me I’m wrong, and I’ll hang up.”',
    backgroundImageUrl: './images/window.jpg',
    backgroundGradient:
      'radial-gradient(circle at 75% 20%, rgba(225, 29, 72, 0.25), transparent 45%), linear-gradient(170deg, #09090b 0%, #15141b 100%)',
    choices: [
      {
        id: 'c12s_banter',
        label: '“You’re wrong. And you didn’t call at midnight to talk about slide nine.”',
        hint: 'Soren Tension +12 · Trust +5',
        nextSceneId: 'ch1_alibi_check',
        effects: { soren: { tension: 12, trust: 5 } },
      },
      {
        id: 'c12s_guarded',
        label: '“I’m sharper than you think, Soren. See you at eight.”',
        hint: 'Soren Trust +10',
        nextSceneId: 'ch1_alibi_check',
        effects: { soren: { trust: 10, tension: 4 } },
      },
    ],
  },

  ch1_alibi_check: {
    id: 'ch1_alibi_check',
    chapter: 1,
    title: 'The 12:40 AM Call',
    location: 'City Midnight',
    timeLabel: '12:40 AM',
    speaker: 'david',
    speakerMood: 'guarded',
    text: 'Your phone buzzes sharply—David’s name fills the dark screen. When you answer, his tone is clipped. “Just checking you got in okay. I thought I heard background noise—or wind. Are you still awake?”',
    backgroundGradient:
      'radial-gradient(circle at 50% 50%, rgba(159, 18, 57, 0.3), transparent 55%), linear-gradient(180deg, #09090b 0%, #140f12 100%)',
    choices: [
      {
        id: 'c13_smooth_alibi',
        label: '“Just stepped onto the terrace for air. Turning in now—goodnight, David.”',
        hint: 'Alibi Risk -4',
        nextSceneId: 'ch1_chapter_end',
        effects: { alibiRisk: -4 },
      },
      {
        id: 'c13_slip',
        label: '“TV’s on in the living room. Why are you still up?”',
        hint: 'Alibi Risk +8',
        nextSceneId: 'ch1_chapter_end',
        effects: { alibiRisk: 8 },
      },
    ],
  },

  ch1_chapter_end: {
    id: 'ch1_chapter_end',
    chapter: 1,
    title: 'End of Chapter I · Glass & Rain',
    location: 'The Mercer · 4th Floor',
    timeLabel: '1:02 AM',
    speaker: 'narrator',
    text: 'The city exhales beneath a canopy of rain. One door across the hall, one booth in Midtown, one rival waiting on the 34th floor—and an alibi already wearing thin. Chapter I is complete.',
    backgroundGradient:
      'radial-gradient(circle at 50% 25%, rgba(212, 175, 55, 0.24), transparent 50%), radial-gradient(circle at 50% 80%, rgba(159, 18, 57, 0.25), transparent 55%), linear-gradient(180deg, #09090b 0%, #18181b 100%)',
    backgroundImageUrl: './images/window.jpg',
    isChapterEnd: true,
    choices: [
      {
        id: 'c14_continue_ch2',
        label: 'Continue to Chapter II · Borrowed Time',
        hint: 'Next Chapter',
        nextSceneId: 'ch2_balcony_julian',
      },
      {
        id: 'c14_replay',
        label: 'Replay Chapter I from the Beginning',
        hint: 'New Choices',
        nextSceneId: 'ch1_dinner_start',
      },
    ],
  },

  ch2_balcony_julian: {
    id: 'ch2_balcony_julian',
    chapter: 2,
    title: 'Borrowed Time',
    location: '4A / 4B Shared Terrace',
    timeLabel: '11:50 PM',
    speaker: 'julian',
    speakerMood: 'intense',
    text: '“You’re up late again,” Julian murmurs from the other side of the iron divider, his sleeve rolled to the forearm. “Either you can’t sleep, or you’re avoiding someone inside.”',
    backgroundGradient:
      'radial-gradient(circle at 70% 25%, rgba(212, 175, 55, 0.26), transparent 45%), linear-gradient(165deg, #09090b 0%, #1b1713 100%)',
    backgroundImageUrl: './images/window.jpg',
    choices: [
      {
        id: 'c15_close',
        label: 'Step closer to the railing. “Maybe I was hoping you’d be out here.”',
        hint: 'Julian Tension +15 · Alibi Risk +10',
        nextSceneId: 'ch1_chapter_end',
        effects: { julian: { tension: 15, trust: 5 }, alibiRisk: 10 },
      },
      {
        id: 'c15_cool',
        label: 'Play it cool. “Just needed some air.”',
        hint: 'Julian Tension +5',
        nextSceneId: 'ch1_chapter_end',
        effects: { julian: { tension: 5 } },
      },
    ],
  },
};

export function createInitialGameState(): GameState {
  return {
    currentSceneId: 'ch1_dinner_start',
    visitedSceneIds: ['ch1_dinner_start'],
    alibiRisk: 15,
    stats: {
      julian: { tension: 0, trust: 0 },
      marcus: { tension: 0, trust: 0 },
      soren: { tension: 0, trust: 0 },
    },
    flags: {},
    phoneThreads: {
      julian: {
        currentNodeId: PHONE_THREADS.julian.initialNodeId,
        history: [],
        unread: false,
        completed: false,
        unlocked: false,
      },
      marcus: {
        currentNodeId: PHONE_THREADS.marcus.initialNodeId,
        history: [],
        unread: false,
        completed: false,
        unlocked: false,
      },
      soren: {
        currentNodeId: PHONE_THREADS.soren.initialNodeId,
        history: [],
        unread: false,
        completed: false,
        unlocked: false,
      },
    },
    lastUpdated: Date.now(),
  };
}
