export interface VampireState {
  isVampire: boolean;
  bloodThirst: number; // 0-100 (high thirst drains health unless feeding!)
  familiarsCount: number;
  vampireRank: string;
  centuriesLived: number;
}

export interface HauntedPropertyItem {
  uid: string;
  catalogId: string;
  name: string;
  emoji: string;
  ghostName: string;
  hauntLevel: number; // 0-100 (0 = exorcised clean!)
  purchasePrice: number;
  currentValue: number;
}

export interface OwnedCasinoState {
  casinoName: string;
  tablesLevel: number; // 1-5
  houseEdge: 'fair' | 'high' | 'rigged';
  securityLevel: number; // 1-5
  vipLoungeOpen: boolean;
  lastYearProfit: number;
}

export interface RacingGarageState {
  carName: string;
  tuningLevel: number; // 1-5
  trophiesWon: number;
  careerEarnings: number;
  racedThisYear: boolean;
}

export interface JewelryItem {
  uid: string;
  catalogId: string;
  name: string;
  emoji: string;
  isFake: boolean;
  purchasePrice: number;
  trueValue: number;
  carats: number;
}

export interface PrivateIslandItem {
  uid: string;
  catalogId: string;
  name: string;
  emoji: string;
  purchasePrice: number;
  currentValue: number;
  hasResortBuilt: boolean;
  annualResortIncome: number;
}

export interface WorkplacePeer {
  id: string;
  name: string;
  role: 'boss' | 'coworker' | 'classmate';
  title: string;
  relationship: number; // 0-100
  strictness: number; // 0-100
}

export interface UndergroundLabState {
  labName: string;
  purityLevel: number; // 1-5
  territoryCount: number;
  heatLevel: number; // 0-100 police heat
}

export interface OmegaExpansionSlice {
  vampire: VampireState | null;
  hauntedProperties: HauntedPropertyItem[];
  ownedCasino: OwnedCasinoState | null;
  racingGarage: RacingGarageState | null;
  jewelry: JewelryItem[];
  privateIslands: PrivateIslandItem[];
  peers: WorkplacePeer[];
  undergroundLab: UndergroundLabState | null;
  tattoosCount: number;
  historySnapshots: string[]; // Serialized compact snapshots of last 8 years for Time Machine!
  queuedEvents?: import('./game').LifeEvent[];
}
