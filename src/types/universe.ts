export type RoyalTierIndex = 0 | 1 | 2 | 3; // Bá tước -> Quận vương -> Hoàng thái tử -> Quốc Vương

export interface RoyaltyState {
  tierIndex: RoyalTierIndex;
  title: string;
  respect: number; // 0-100
  annualStipend: number;
  reignYears: number;
}

export interface PoliticalOffice {
  tierIndex: number; // 0: Chủ tịch Phường/Thị trưởng, 1: Chủ tịch Tỉnh/Thống đốc, 2: Nghị sĩ, 3: Tổng Thống
  title: string;
  salary: number;
  approval: number; // 0-100
  termYearsLeft: number;
  termsServed: number;
  platform: 'economy' | 'education' | 'security' | 'welfare';
}

export type ProSportId = 'football' | 'basketball' | 'mma' | 'tennis';

export interface ProAthleteState {
  sportId: ProSportId;
  sportName: string;
  emoji: string;
  clubName: string;
  annualSalary: number;
  contractYearsLeft: number;
  skill: number; // 0-100
  fitness: number; // 0-100
  championships: number;
  mvpAwards: number;
  usedSteroidsThisYear: boolean;
}

export type SpecialStarRole = 'musician' | 'actor' | 'astronaut' | 'model';

export interface AlbumOrFilmRelease {
  uid: string;
  title: string;
  kind: 'album' | 'film' | 'mission';
  genre: string;
  certification: string;
  annualRoyalty: number;
  yearReleased: number;
}

export interface SpecialCareerState {
  role: SpecialStarRole;
  title: string;
  agencyOrOrgName: string;
  emoji: string;
  baseSalary: number;
  reputation: number; // 0-100
  awardsWon: number;
  releases: AlbumOrFilmRelease[];
  missionsCompleted: number;
}

export interface SpyAgencyState {
  agencyName: string;
  operativesCount: number;
  techLevel: number; // 1-5
  securityRating: number; // 0-100
  intelStolen: number;
  annualUpkeep: number;
}

export interface CultCommuneState {
  cultName: string;
  doctrine: string;
  followersCount: number;
  devotion: number; // 0-100
  compoundLevel: number; // 1-5
  tithePerFollower: number;
}

export interface ZooAnimalExhibit {
  id: string;
  name: string;
  emoji: string;
  rarityBoost: number;
  health: number;
}

export interface PrivateZooState {
  zooName: string;
  ticketPrice: number;
  exhibits: ZooAnimalExhibit[];
  facilityLevel: number; // 1-5
  lastYearProfit: number;
}

export interface PrivateMuseumState {
  museumName: string;
  ticketPrice: number;
  prestige: number; // 0-100
  lastYearProfit: number;
}

export interface LuxuryCraftItem {
  uid: string;
  catalogId: string;
  name: string;
  kind: 'yacht' | 'aircraft';
  emoji: string;
  purchasePrice: number;
  currentValue: number;
  annualMaintenance: number;
}

export type GradDegreeId = 'mba' | 'med_school' | 'law_school';

export type DietId = 'none' | 'mediterranean' | 'keto' | 'vegan' | 'fast_food';

export interface SkillMastery {
  music: number; // 0-100
  acting: number; // 0-100
  athletics: number; // 0-100
  spaceTech: number; // 0-100
}

export interface LawsuitCase {
  available: boolean;
  reason: string;
  claimAmount: number;
}

export interface UniverseExpansionSlice {
  isBornRoyal?: boolean;
  royalty: RoyaltyState | null;
  politics: PoliticalOffice | null;
  proAthlete: ProAthleteState | null;
  specialCareer: SpecialCareerState | null;

  spyAgency: SpyAgencyState | null;
  cult: CultCommuneState | null;
  zoo: PrivateZooState | null;
  museum: PrivateMuseumState | null;

  luxuryCrafts: LuxuryCraftItem[];
  hasPilotLicense: boolean;
  hasBoatingLicense: boolean;

  gradDegrees: GradDegreeId[];
  skills: SkillMastery;
  diet: DietId;
  hasPrenup: boolean;
  bankLoanBalance: number;
  pendingLawsuit: LawsuitCase | null;
}
