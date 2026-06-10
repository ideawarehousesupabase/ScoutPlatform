export interface Match {
  id: string;
  title: string;
  team: string;
  opponent: string;
  date: string;
  status: "Analyzed" | "Processing";
  result: "W" | "L";
  score: string;
}

export const matches: Match[] = [
  {
    id: "m-001",
    title: "Regional Quarterfinal",
    team: "Thunder VC",
    opponent: "Coastal Spikes",
    date: "2025-05-12",
    status: "Analyzed",
    result: "W",
    score: "3-1",
  },
  {
    id: "m-002",
    title: "League Round 8",
    team: "Thunder VC",
    opponent: "Northside Eagles",
    date: "2025-05-05",
    status: "Analyzed",
    result: "L",
    score: "2-3",
  },
  {
    id: "m-003",
    title: "Friendly Match",
    team: "Thunder VC",
    opponent: "Harbor United",
    date: "2025-04-28",
    status: "Analyzed",
    result: "W",
    score: "3-0",
  },
  {
    id: "m-004",
    title: "League Round 7",
    team: "Thunder VC",
    opponent: "Westfield Aces",
    date: "2025-04-20",
    status: "Analyzed",
    result: "W",
    score: "3-2",
  },
];

export const analysis = {
  metrics: {
    attack: 64,
    serve: 58,
    block: 47,
    defense: 71,
  },
  setBreakdown: [
    { set: "Set 1", us: 25, them: 22 },
    { set: "Set 2", us: 23, them: 25 },
    { set: "Set 3", us: 25, them: 19 },
    { set: "Set 4", us: 25, them: 21 },
  ],
  zoneAttacks: [
    { zone: "Zone 2", success: 52 },
    { zone: "Zone 3", success: 41 },
    { zone: "Zone 4", success: 72 },
    { zone: "Zone 1", success: 38 },
    { zone: "Zone 6", success: 45 },
  ],
  rotationPerformance: [
    { rotation: "R1", efficiency: 68 },
    { rotation: "R2", efficiency: 72 },
    { rotation: "R3", efficiency: 51 },
    { rotation: "R4", efficiency: 64 },
    { rotation: "R5", efficiency: 70 },
    { rotation: "R6", efficiency: 66 },
  ],
  insights: [
    "Strong attacking presence from Zone 4 — 72% conversion rate.",
    "Serve accuracy decreases noticeably in Rotation 3.",
    "Opponent vulnerable to deep serves toward Zone 1.",
    "Block timing inconsistent against quick middle attacks.",
    "Transition defense covers 71% of attacks, above league average.",
  ],
  summary:
    "Team performed strongly in offensive transitions but struggled defending quick middle attacks. Serve placement created pressure in Zone 1 and should be used more frequently. Outside hitters maintained high efficiency across rotations, while back-row coverage needs adjustment in Rotation 3.",
};

export const videoMarkers = [
  { time: 52, label: "Great Attack — Zone 4", type: "positive" as const },
  { time: 195, label: "Missed Block — Middle Quick", type: "negative" as const },
  { time: 287, label: "Successful Serve — Zone 1", type: "positive" as const },
  { time: 464, label: "Defensive Dig — Back Row", type: "positive" as const },
  { time: 612, label: "Service Error", type: "negative" as const },
  { time: 798, label: "Tactical Timeout", type: "neutral" as const },
];

export const report = {
  strengths: [
    "Consistent outside attacking from Zone 4 (72% success).",
    "Strong serving pressure across the first two sets.",
    "Effective transition from defense to attack.",
    "Captain communication clear in late-set moments.",
  ],
  weaknesses: [
    "Back-row defense vulnerable to angled attacks.",
    "Slow transition coverage in Rotation 3.",
    "Block timing inconsistent against quick middle plays.",
    "Serve receive variability under heavy pressure.",
  ],
  recommendations: [
    "Target Zone 1 with deep serves to disrupt opponent reception.",
    "Improve defensive positioning in back row with reaction drills.",
    "Reinforce middle blocker timing against quick sets.",
    "Use Rotation 3 substitutions to stabilize serve receive.",
  ],
};

export interface Drill {
  id: string;
  name: string;
  duration: string;
  players: string;
  focus: string;
  description: string;
  linkedWeakness: string;
}

export const drills: Drill[] = [
  {
    id: "d-001",
    name: "Defensive Transition Drill",
    duration: "20 minutes",
    players: "8-12",
    focus: "Transition Defense",
    description:
      "Players rotate through defensive positions, reading attacks and converting to counter offense within 3 contacts.",
    linkedWeakness: "Slow transition coverage in Rotation 3",
  },
  {
    id: "d-002",
    name: "Serve Accuracy Drill",
    duration: "15 minutes",
    players: "6-10",
    focus: "Serve Consistency",
    description:
      "Target-based serving session focused on deep Zone 1 placement under fatigue conditions.",
    linkedWeakness: "Serve variability under pressure",
  },
  {
    id: "d-003",
    name: "Middle Block Timing",
    duration: "25 minutes",
    players: "4-8",
    focus: "Blocking",
    description:
      "Read-and-react blocking drill against simulated quick middle attacks with tempo variation.",
    linkedWeakness: "Block timing against quick middle",
  },
  {
    id: "d-004",
    name: "Back-Row Coverage",
    duration: "20 minutes",
    players: "6-9",
    focus: "Defense",
    description:
      "Six-person defensive rotation with coach-controlled attack angles to improve back-row reads.",
    linkedWeakness: "Back-row vulnerability to angles",
  },
];

export interface Player {
  id: string;
  name: string;
  position: string;
  number: number;
  attack: number;
  serve: number;
  defense: number;
  strengths: string[];
  improvements: string[];
}

export const players: Player[] = [
  {
    id: "p-01",
    name: "Marco Reyes",
    position: "Outside Hitter",
    number: 7,
    attack: 78,
    serve: 64,
    defense: 61,
    strengths: ["High attacking conversion", "Strong arm swing", "Reliable in transition"],
    improvements: ["Serve consistency", "Block footwork"],
  },
  {
    id: "p-02",
    name: "Liam Carter",
    position: "Middle Blocker",
    number: 11,
    attack: 65,
    serve: 52,
    defense: 74,
    strengths: ["Net presence", "Quick lateral movement"],
    improvements: ["Timing against tempo attacks", "First-tempo offense"],
  },
  {
    id: "p-03",
    name: "Diego Alvarez",
    position: "Setter",
    number: 2,
    attack: 41,
    serve: 70,
    defense: 68,
    strengths: ["Decision making", "Tempo variation", "Court awareness"],
    improvements: ["Pipe set timing", "Back-set accuracy"],
  },
  {
    id: "p-04",
    name: "Noah Bennett",
    position: "Opposite",
    number: 9,
    attack: 72,
    serve: 67,
    defense: 58,
    strengths: ["Powerful right-side attack", "Aggressive serving"],
    improvements: ["Defensive positioning", "Block reads"],
  },
  {
    id: "p-05",
    name: "Ethan Walsh",
    position: "Libero",
    number: 4,
    attack: 0,
    serve: 0,
    defense: 82,
    strengths: ["Exceptional digging", "Serve receive accuracy", "Court vision"],
    improvements: ["Communication volume", "Pursuit angles"],
  },
  {
    id: "p-06",
    name: "Sebastian Cole",
    position: "Outside Hitter",
    number: 14,
    attack: 69,
    serve: 60,
    defense: 65,
    strengths: ["Reliable serve receive", "Smart shot selection"],
    improvements: ["Vertical reach", "Cross-court attack"],
  },
];

export const dashboardStats = {
  matchesAnalyzed: 12,
  winRate: 67,
  trainingRecommendations: 8,
  recentUploads: 3,
};
