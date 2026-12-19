import { OmegaExpansionSlice } from './omega';
import { UniverseExpansionSlice } from './universe';
import { PendingStoryArc, V62LifeSlice } from './v62';

export type Gender = 'male' | 'female';

export type TalentId = 'scholar' | 'athlete' | 'artist' | 'street' | 'tycoon';

export type FamilyWealthId = 'poor' | 'working' | 'middle' | 'rich';

export type EducationLevel =
  | 'none'
  | 'preschool'
  | 'primary'
  | 'middle_school'
  | 'high_school'
  | 'university_enrolled'
  | 'university_grad';

export type DegreeMajorId = 'cs' | 'medicine' | 'finance' | 'law' | 'arts' | 'education';

export type LogCategory =
  | 'birth'
  | 'age'
  | 'school'
  | 'career'
  | 'love'
  | 'family'
  | 'money'
  | 'health'
  | 'crime'
  | 'fame'
  | 'death';

export interface LogEntry {
  id: string;
  age: number;
  text: string;
  category: LogCategory;
  badge?: string;
}

export type RelationRole =
  | 'father'
  | 'mother'
  | 'sibling'
  | 'partner'
  | 'spouse'
  | 'child'
  | 'friend'
  | 'best_friend'
  | 'enemy';

export interface Person {
  id: string;
  name: string;
  gender: Gender;
  role: RelationRole;
  age: number;
  alive: boolean;
  relationship: number; // 0-100
  looks: number; // 0-100
  smarts: number; // 0-100
  wealth: number; // 0-100
  craziness: number; // 0-100
  occupation: string;
  yearsKnown: number;
}

export interface DateCandidate {
  id: string;
  name: string;
  gender: Gender;
  age: number;
  occupation: string;
  looks: number;
  smarts: number;
  wealth: number;
  craziness: number;
  bio: string;
}

export interface CareerTier {
  title: string;
  baseSalary: number; // VND / year
  minYearsInTier: number;
}

export interface CareerTrack {
  id: string;
  category: 'tech' | 'medical' | 'business' | 'public' | 'creative' | 'service';
  name: string;
  emoji: string;
  requiredDegrees?: DegreeMajorId[];
  requiresHighSchool?: boolean;
  minSmarts?: number;
  minLooks?: number;
  minHealth?: number;
  cleanRecordRequired?: boolean;
  fameGainPerYear?: number;
  stressPerYear: number;
  tiers: CareerTier[];
  interviewQuestion: {
    prompt: string;
    options: string[];
    correctIndex: number;
  };
}

export interface ActiveJob {
  trackId: string;
  tierIndex: number;
  title: string;
  salary: number; // VND / year
  yearsInTrack: number;
  yearsInTier: number;
  performance: number; // 0-100
}

export interface PartTimeGig {
  id: string;
  name: string;
  emoji: string;
  pay: number;
  stressCost: number;
  healthCost: number;
  description: string;
}

export interface PropertyCatalogItem {
  id: string;
  name: string;
  type: 'apartment' | 'house' | 'villa' | 'land';
  basePrice: number;
  annualRentYield: number;
  maintenanceRate: number;
  volatility: number;
  emoji: string;
}

export interface OwnedProperty {
  uid: string;
  catalogId: string;
  name: string;
  emoji: string;
  purchasePrice: number;
  currentValue: number;
  annualRent: number;
  maintenanceCost: number;
  isRentedOut: boolean;
  condition: number; // 0-100
  renovatedCount?: number;
  tenantHappiness?: number;
}

export interface VehicleCatalogItem {
  id: string;
  name: string;
  price: number;
  looksBoost: number;
  happinessBoost: number;
  emoji: string;
}

export interface OwnedVehicle {
  uid: string;
  catalogId: string;
  name: string;
  emoji: string;
  purchasePrice: number;
  currentValue: number;
}

export type InvestmentAssetId = 'gold' | 'vn30' | 'crypto';

export interface InvestmentMarket {
  id: InvestmentAssetId;
  name: string;
  ticker: string;
  unitPrice: number;
  lastChangePct: number;
  riskLabel: string;
  emoji: string;
}

export interface InvestmentHolding {
  assetId: InvestmentAssetId;
  units: number;
  totalCost: number;
}

export interface Illness {
  id: string;
  name: string;
  severity: 'mild' | 'moderate' | 'severe';
  annualHealthDrain: number;
  treatCostWest: number;
  treatCostEast: number;
  cureChanceWest: number;
  cureChanceEast: number;
}

export interface StatsDelta {
  happiness?: number;
  health?: number;
  smarts?: number;
  looks?: number;
  karma?: number;
  fame?: number;
  stress?: number;
  cash?: number;
}

export interface EventChoiceOutcome {
  weight?: number;
  minSmarts?: number;
  minLooks?: number;
  minHealth?: number;
  text: string;
  delta?: StatsDelta;
  addIllnessId?: string;
  prisonYears?: number;
  prisonReason?: string;
  deathReason?: string;
  addFriend?: {
    name?: string;
    occupation?: string;
  };
  jobPerformanceDelta?: number;
  promoteJob?: boolean;
  fireJob?: boolean;
  salaryRaisePct?: number;
  businessValuationDeltaPct?: number;
  targetPersonId?: string;
  enrollMajorId?: DegreeMajorId;
  grantStarterJobTrackId?: string;
  relationshipTarget?: 'parents' | 'partner' | 'all';
  relationshipDelta?: number;
  scheduleStoryArc?: PendingStoryArc;
}

export interface EventChoice {
  id: string;
  label: string;
  subtitle?: string;
  costCash?: number;
  outcomes: EventChoiceOutcome[];
}

export interface LifeEvent {
  id: string;
  title: string;
  category: LogCategory;
  contextBadge?: string;
  queueStepLabel?: string;
  minAge: number;
  maxAge: number;
  prompt: string;
  requiresInPrison?: boolean;
  requiresJob?: boolean;
  requiresMarried?: boolean;
  requiresPartner?: boolean;
  requiresChild?: boolean;
  requiresMinCash?: number;
  requiresMaxCash?: number;
  requiresMinFame?: number;
  uniquePerLife?: boolean;
  choices: EventChoice[];
}

export interface PendingPoliceEncounter {
  crimeName: string;
  potentialYears: number;
  bribeAmount: number;
}

export type RibbonId =
  | 'model_citizen'
  | 'tycoon'
  | 'scholar'
  | 'godfather'
  | 'superstar'
  | 'romantic'
  | 'unlucky'
  | 'centenarian'
  | 'gambler'
  | 'workaholic'
  | 'spendthrift'
  | 'peaceful';

export interface RibbonInfo {
  id: RibbonId;
  name: string;
  emoji: string;
  description: string;
  color: string;
}

export interface TombstoneRecord {
  id: string;
  fullName: string;
  gender: Gender;
  hometown: string;
  generation: number;
  ageAtDeath: number;
  causeOfDeath: string;
  netWorth: number;
  highestTitle: string;
  childrenCount: number;
  crimesCommitted: number;
  ribbonId: RibbonId;
  timestamp: number;
}

export interface NewLifeConfig {
  fullName: string;
  gender: Gender;
  hometown: string;
  talent: TalentId;
  familyWealth: FamilyWealthId;
  isBornRoyal?: boolean;
}

// ======================== BITLIFE V2 EXPANSION TYPES ========================

export type PetSource = 'shelter' | 'breeder' | 'exotic';

export interface PetCatalogItem {
  id: string;
  species: string;
  emoji: string;
  source: PetSource;
  price: number;
  annualUpkeep: number;
  maxLifespan: number;
  crazinessRange: [number, number];
  illegalRisk?: number;
}

export interface PetItem {
  uid: string;
  catalogId: string;
  name: string;
  species: string;
  emoji: string;
  source: PetSource;
  age: number;
  maxLifespan: number;
  health: number; // 0-100
  happiness: number; // 0-100
  relationship: number; // 0-100
  craziness: number; // 0-100
  annualUpkeep: number;
  alive: boolean;
}

export type PricingStrategy = 'budget' | 'balanced' | 'premium';

export interface BusinessIndustryItem {
  id: string;
  name: string;
  emoji: string;
  startupCapital: number;
  branchCost: number;
  baseRevenuePerBranch: number;
  operatingCostPerBranch: number;
  volatility: number;
}

export type SupplierTier = 'cheap' | 'standard' | 'imported';
export type ProductionMode = 'conservative' | 'normal' | 'overdrive';

export interface PlayerBusiness {
  uid: string;
  industryId: string;
  companyName: string;
  emoji: string;
  branches: number;
  pricing: PricingStrategy;
  marketingLevel: number; // 1-3
  productQuality: number; // 0-100
  brandReputation: number; // 0-100
  yearsActive: number;
  lastYearRevenue: number;
  lastYearProfit: number;
  valuation: number;
  totalInvested: number;
  // v5.5 Real-World CEO Executive Fields (optional for 100% save compatibility)
  supplierTier?: SupplierTier;
  productionMode?: ProductionMode;
  automationLevel?: number; // 0-5 AI & Robot factory automation
  employeeMorale?: number; // 0-100 workforce morale
  isPublicIPO?: boolean; // Listed on Stock Exchange
  globalExportOpen?: boolean; // Exporting internationally
  big4Audited?: boolean; // Tax & governance optimized
}

export type HeirloomRarity = 'common' | 'rare' | 'epic' | 'mythic';

export interface HeirloomCatalogItem {
  id: string;
  name: string;
  emoji: string;
  rarity: HeirloomRarity;
  baseValue: number;
  appreciationRate: number;
  lore: string;
}

export interface HeirloomItem {
  uid: string;
  catalogId: string;
  name: string;
  emoji: string;
  rarity: HeirloomRarity;
  currentValue: number;
  condition: number; // 0-100
  acquiredAge: number;
  generationsHeld: number;
  lore: string;
}

export type MilitaryBranchId = 'army' | 'navy' | 'airforce' | 'special_forces';

export interface MilitaryService {
  branchId: MilitaryBranchId;
  branchName: string;
  emoji: string;
  rankIndex: number;
  rankTitle: string;
  salary: number;
  yearsServed: number;
  medals: number;
  deploymentsCompleted: number;
  deployedThisYear: boolean;
}

export interface MafiaMembership {
  syndicateName: string;
  rankIndex: number; // 0-3
  rankTitle: string;
  notoriety: number; // 0-100
  standing: number; // 0-100
  yearsInSyndicate: number;
  tributeContributed: number;
}

export type AddictionId = 'gambling' | 'alcohol';

export type WillPlan =
  | { type: 'equal_children' }
  | { type: 'specific_child'; childId: string }
  | { type: 'spouse' }
  | { type: 'charity' };

export interface CountryCatalogItem {
  id: string;
  name: string;
  flag: string;
  salaryMultiplier: number;
  livingCostAnnual: number;
  visaFee: number;
  minNetWorth: number;
  cleanRecordRequired: boolean;
}

export interface ChallengeDef {
  id: string;
  title: string;
  emoji: string;
  description: string;
  steps: string[];
}

export interface LifeState extends UniverseExpansionSlice, OmegaExpansionSlice, Partial<V62LifeSlice> {
  id: string;
  generation: number;
  dynastyName: string;
  fullName: string;
  gender: Gender;
  hometown: string;
  currentCountryId: string;
  talent: TalentId;
  familyWealth: FamilyWealthId;
  age: number;
  alive: boolean;
  causeOfDeath?: string;

  // Core stats (0 - 100)
  happiness: number;
  health: number;
  smarts: number;
  looks: number;
  karma: number;
  fame: number;
  stress: number;

  // Money (VND)
  cash: number;
  totalEarned: number;
  totalGambled: number;

  // Education & Career
  education: EducationLevel;
  schoolPerformance: number; // 0-100
  schoolClubId?: string;
  enrolledMajor?: DegreeMajorId;
  universityYearsCompleted: number;
  degrees: DegreeMajorId[];
  hasDriverLicense: boolean;
  martialArtsBeltIndex: number; // 0 = none, 1..4 belts
  job: ActiveJob | null;
  isRetired: boolean;
  pensionAnnual: number;
  highestTitle: string;
  yearsWorkedTotal: number;

  // Expansion: Business, Military, Mafia, Social Media, Pets, Heirlooms, Wills, Addictions
  business: PlayerBusiness | null;
  maxBusinessSaleProceeds: number;
  military: MilitaryService | null;
  isVeteran: boolean;
  mafia: MafiaMembership | null;
  escapedPrisonCount: number;
  socialFollowers: number;
  booksWritten: number;
  pets: PetItem[];
  heirlooms: HeirloomItem[];
  atticSearchedThisYear: boolean;
  willPlan: WillPlan;
  addictions: AddictionId[];
  completedChallengeIds: string[];

  // Legal / Prison
  criminalRecord: number;
  prisonYearsServed: number;
  inPrison: boolean;
  prisonYearsLeft: number;
  prisonReason?: string;
  escapeAttemptedThisYear: boolean;

  // Health & Actions per year cooldowns
  illnesses: Illness[];
  actionsTakenThisYear: string[];

  // Relationships & Assets
  relationships: Person[];
  dateCandidates: DateCandidate[];
  properties: OwnedProperty[];
  vehicles: OwnedVehicle[];
  markets: InvestmentMarket[];
  holdings: InvestmentHolding[];

  // Events & logs
  seenEventIds: string[];
  activeEvent: LifeEvent | null;
  pendingPolice: PendingPoliceEncounter | null;
  lastOutcomeToast: {
    title: string;
    text: string;
    tone: 'good' | 'bad' | 'neutral';
  } | null;
  logs: LogEntry[];
}
