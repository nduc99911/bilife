import { FamilyWealthId, Gender, TalentId } from './game';

export type MacroCycleId =
  | 'steady_growth'
  | 'boom_ai'
  | 'real_estate_fever'
  | 'financial_crash'
  | 'high_inflation'
  | 'gold_rush'
  | 'vietnam_export_boom'
  | 'pandemic_lockdown';

export interface MacroEconomyCycle {
  id: MacroCycleId;
  name: string;
  emoji: string;
  shortTag: string;
  description: string;
  yearsLeft: number;
  realEstateBonusPct: number;
  stockBonusPct: number;
  goldBonusPct: number;
  cryptoBonusPct: number;
  businessRevMult: number;
  tone: 'boom' | 'neutral' | 'crisis';
}

export interface PendingStoryArc {
  id: string;
  arcKey:
    | 'friend_startup_loan'
    | 'elderly_rain_rescue'
    | 'forgive_rookie_mistake'
    | 'mystery_flea_trunk'
    | 'sponsor_orphan_singer'
    | 'plant_agarwood_forest'
    | 'tip_off_rival_shop'
    | 'adopt_stray_hound';
  triggerAge: number;
  seededAge: number;
  actorName: string;
  branchKey: 'kind' | 'harsh' | 'risky';
  seedAmount?: number;
}

export interface DynastyTreeNode {
  id: string;
  generation: number;
  fullName: string;
  gender: Gender;
  age: number;
  alive: boolean;
  highestTitle: string;
  netWorth: number;
  spouseName?: string;
  childrenNames: string[];
  hometown: string;
}

export interface AuctionCatalogItem {
  id: string;
  name: string;
  emoji: string;
  era: string;
  startingBid: number;
  trueValue: number;
  rarity: 'Quý hiếm' | 'Cực phẩm' | 'Quốc bảo';
  description: string;
}

export interface OwnedAuctionCollectible {
  uid: string;
  itemId: string;
  name: string;
  emoji: string;
  era: string;
  rarity: 'Quý hiếm' | 'Cực phẩm' | 'Quốc bảo';
  purchasePrice: number;
  currentValue: number;
  acquiredAge: number;
}

export interface OriginLifeBlueprint {
  fullName: string;
  gender: Gender;
  hometown: string;
  familyWealth: FamilyWealthId;
  talent: TalentId;
  isBornRoyal: boolean;
}

export interface V62LifeSlice {
  macroCycle: MacroEconomyCycle;
  survivedCrashCount: number;
  pendingStoryArcs: PendingStoryArc[];
  completedStoryArcKeys: string[];
  dynastyHistory: DynastyTreeNode[];
  auctionVault: OwnedAuctionCollectible[];
  auctionsWonCount: number;
  originBlueprint?: OriginLifeBlueprint;
  completedQuestIds: string[];
  dnaDramaTestedThisYear?: boolean;
}
