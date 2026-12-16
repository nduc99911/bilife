import React, { useState } from 'react';
import {
  Baby,
  Briefcase,
  Building2,
  Car,
  Crown,
  Flame,
  Globe2,
  GraduationCap,
  Heart,
  HeartCrack,
  PawPrint,
  RefreshCw,
  ScrollText,
  Shield,
  ShieldAlert,
  Sparkles,
  Stethoscope,
  TrendingUp,
  X,
} from 'lucide-react';
import {
  BUSINESS_INDUSTRIES,
  COUNTRIES_CATALOG,
  MARTIAL_ARTS_BELTS,
  MILITARY_BRANCHES,
  PET_CATALOG,
  SCHOOL_CLUBS,
} from '../data/expansionData';
import {
  CAREER_TRACKS,
  formatVND,
  PART_TIME_GIGS,
  PROPERTY_CATALOG,
  UNIVERSITY_MAJORS,
  VEHICLE_CATALOG,
} from '../data/worldData';
import { calculateNetWorth, checkJobEligibility } from '../engine/lifeEngine';
import { soundFX } from '../engine/sound';
import {
  buyLuxuryCraft,
  changeDietOrTherapy,
  deepFamilyRomanceAction,
  earnLuxuryLicense,
  enrollGradSchool,
  interactBlackMarketOrMuseum,
  manageBankLoan,
  manageCultCommune,
  managePrivateZoo,
  manageSpyAgency,
  marryIntoRoyalty,
  performAthleteAction,
  performLandlordAction,
  performPoliticalAction,
  performRoyalAction,
  performSpecialCareerAction,
  practiceMasterySkill,
  runForPoliticalOffice,
  schoolInteractionAction,
  signProAthleteCareer,
  startSpecialStarCareer,
} from '../engine/universeEngine';
import {
  DeepFamilyPanel,
  EmpiresExpansionPanel,
  GradAndSchoolPanel,
  LuxuryCraftsSubPanel,
  MindDietLawsuitPanel,
  PoliticsRoyaltyPanel,
  SpecialCareersPanel,
} from './UniversePanels';
import { setPersonBondStatus } from '../engine/omegaEngine';
import { triggerCareerSituationNow } from '../engine/scenarioGenerator';
import {
  CasinoOwnerAndRacingPanel,
  HauntedRealEstatePanel,
  IslandsAndJewelryPanel,
  PeersRosterPanel,
  StreetHustlerAndLabPanel,
  VampireAndSalonPanel,
} from './OmegaPanels';
import {
  CrimeVarietyPanel,
  LifestyleVarietyPanel,
  SocialRomanceVarietyPanel,
} from './VarietyPanels';
import {
  CareerTrack,
  DegreeMajorId,
  InvestmentAssetId,
  LifeState,
  MilitaryBranchId,
  PricingStrategy,
  RelationRole,
  WillPlan,
} from '../types/game';

export type DrawerTab = 'career' | 'relations' | 'assets' | 'activities';

interface ActionDrawerProps {
  tab: DrawerTab;
  life: LifeState;
  onClose: () => void;

  // Career & School & Clubs
  onStudyHarder: () => void;
  onJoinClub: (clubId: string) => void;
  onEnrollUniversity: (major: DegreeMajorId) => void;
  onStartInterview: (track: CareerTrack) => void;
  onWorkHarder: () => void;
  onAskRaise: () => void;
  onRetireOrQuit: () => void;
  onPartTimeGig: (gigId: string) => void;

  // Business CEO
  onStartBusiness: (industryId: string, customName?: string) => void;
  onSetBusinessPricing: (pricing: PricingStrategy) => void;
  onCycleBusinessMarketing: () => void;
  onExpandBusiness: () => void;
  onLaunchProduct: () => void;
  onSellBusiness: () => void;

  // Military
  onEnlistMilitary: (branch: MilitaryBranchId) => void;
  onOpenMinesweeper: () => void;
  onDischargeMilitary: () => void;

  // Relationships & Pets
  onInteractPerson: (
    personId: string,
    action: 'chat' | 'compliment' | 'gift' | 'give_money' | 'ask_money' | 'argue',
  ) => void;
  onRefreshDates: () => void;
  onDateCandidate: (candidateId: string) => void;
  onProposeMarry: () => void;
  onTryBaby: () => void;
  onBreakUp: () => void;
  onAdoptPet: (catalogId: string) => void;
  onInteractPet: (petUid: string, act: 'feed' | 'walk' | 'vet' | 'release') => void;

  // Assets, Heirlooms & Wills
  onBuyProperty: (catalogId: string) => void;
  onToggleRent: (uid: string) => void;
  onSellProperty: (uid: string) => void;
  onBuyVehicle: (catalogId: string) => void;
  onSellVehicle: (uid: string) => void;
  onTradeInvestment: (assetId: InvestmentAssetId, action: 'buy' | 'sell_all', units?: number) => void;
  onSearchAttic: () => void;
  onRefurbishHeirloom: (uid: string) => void;
  onSellHeirloom: (uid: string) => void;
  onSetWillPlan: (plan: WillPlan) => void;

  // Activities, Health, Fame, Casino, Mafia & Prison
  onTreatIllness: (illnessId: string, method: 'west' | 'east') => void;
  onAttendRehab: () => void;
  onLifestyleActivity: (
    actId:
      | 'child_play'
      | 'gym'
      | 'meditate'
      | 'library'
      | 'vacation_dalat'
      | 'vacation_europe'
      | 'plastic_surgery'
      | 'social_media'
      | 'vietlott',
  ) => void;
  onTrainMartialArts: () => void;
  onOpenDriverTest: () => void;
  onEmigrate: (countryId: string) => void;
  onFameActivity: (perk: 'write_book' | 'photoshoot' | 'tv_show' | 'global_commercial') => void;
  onSocialBoost: (mode: 'viral_content' | 'buy_bots') => void;
  onOpenBlackjack: () => void;
  onBetHorse: (bet: number, horseIdx: number) => void;
  onVisitNightclub: () => void;
  onQuickCrime: (type: 'pickpocket' | 'street_race') => void;
  onOpenSafeCrack: () => void;
  onJoinMafia: () => void;
  onMafiaOp: (op: 'extort' | 'smuggle') => void;
  onPoliceInformant: () => void;
  onPrisonAction: (act: 'workout' | 'read' | 'appeal') => void;
  onPrisonJob: () => void;
  onPrisonRiot: () => void;
  onOpenPrisonEscape: () => void;
  onMutateLife: (updater: (prev: LifeState) => LifeState) => void;
}

function roleLabel(role: RelationRole, gender: 'male' | 'female'): string {
  switch (role) {
    case 'father':
      return 'Cha';
    case 'mother':
      return 'Mẹ';
    case 'sibling':
      return gender === 'male' ? 'Anh/Em trai' : 'Chị/Em gái';
    case 'partner':
      return 'Người yêu';
    case 'spouse':
      return gender === 'male' ? 'Chồng' : 'Vợ';
    case 'child':
      return gender === 'male' ? 'Con trai' : 'Con gái';
    case 'friend':
      return 'Bạn bè';
    case 'best_friend':
      return '🌟 Bạn thân tri kỷ';
    case 'enemy':
      return '⚔️ Kẻ thù';
  }
}

export const ActionDrawer: React.FC<ActionDrawerProps> = (props) => {
  const { tab, life, onClose } = props;
  const [expandedPersonId, setExpandedPersonId] = useState<string | null>(null);
  const [careerSubTab, setCareerSubTab] = useState<
    'jobs' | 'stars' | 'politics' | 'business' | 'military'
  >('jobs');
  const [relSubTab, setRelSubTab] = useState<'people' | 'pets'>('people');
  const [assetSubTab, setAssetSubTab] = useState<
    'realestate' | 'islands' | 'empires' | 'market' | 'vehicles' | 'legacy'
  >('realestate');
  const [actSubTab, setActSubTab] = useState<'life' | 'fame' | 'casino' | 'crime'>('life');
  const [companyInput, setCompanyInput] = useState<string>('');

  const drawerTitles: Record<DrawerTab, string> = {
    career: 'Học Vấn, Sự Nghiệp & Đế Chế',
    relations: 'Gia Đình, Tình Yêu & Thú Cưng',
    assets: 'Tài Sản, Gia Bảo & Di Chúc',
    activities: life.inPrison ? 'Sinh Hoạt Trong Trại Giam' : 'Hoạt Động, Danh Vọng & Sòng Bạc',
  };

  const livingChildren = life.relationships.filter((r) => r.role === 'child' && r.alive);

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <section
        className="drawer-sheet"
        onClick={(e) => e.stopPropagation()}
        aria-label={drawerTitles[tab]}
      >
        <header className="drawer-header">
          <div>
            <h3>{drawerTitles[tab]}</h3>
            <p className="muted-sm">
              Tiền mặt: <strong className="mono-num">{formatVND(life.cash)}</strong> • Tài sản ròng:{' '}
              <strong className="mono-num text-jade">{formatVND(calculateNetWorth(life))}</strong>
            </p>
          </div>
          <button type="button" className="icon-close-btn" onClick={onClose} aria-label="Đóng bảng">
            <X size={20} />
          </button>
        </header>

        <div className="drawer-content">
          {/* ======================== TAB 1: CAREER, BUSINESS & MILITARY ======================== */}
          {tab === 'career' && (
            <div className="drawer-sections">
              <div className="subtab-pill-strip">
                <button
                  type="button"
                  className={careerSubTab === 'jobs' ? 'seg-active' : ''}
                  onClick={() => setCareerSubTab('jobs')}
                >
                  Việc làm & ĐH
                </button>
                <button
                  type="button"
                  className={careerSubTab === 'stars' ? 'seg-active' : ''}
                  onClick={() => setCareerSubTab('stars')}
                >
                  🌟 Sao & Vũ trụ
                </button>
                <button
                  type="button"
                  className={careerSubTab === 'politics' ? 'seg-active' : ''}
                  onClick={() => setCareerSubTab('politics')}
                >
                  👑 Hoàng gia & Chính trị
                </button>
                <button
                  type="button"
                  className={careerSubTab === 'business' ? 'seg-active' : ''}
                  onClick={() => setCareerSubTab('business')}
                >
                  🏢 CEO Tập đoàn
                </button>
                <button
                  type="button"
                  className={careerSubTab === 'military' ? 'seg-active' : ''}
                  onClick={() => setCareerSubTab('military')}
                >
                  🪖 Quân ngũ
                </button>
              </div>

              {life.inPrison && (
                <div className="alert-banner alert-danger">
                  Bạn đang thụ án trong trại giam ({life.prisonYearsLeft} năm nữa) nên tạm thời bị đóng băng công việc ngoài xã hội.
                </div>
              )}

              {!life.inPrison && life.age >= 6 && (
                <button
                  type="button"
                  className="catalog-item-btn"
                  style={{
                    borderColor: '#dc2626',
                    background: 'rgba(220, 38, 38, 0.08)',
                  }}
                  onClick={() => {
                    soundFX.playSuccess();
                    props.onMutateLife((s) => triggerCareerSituationNow(s));
                    onClose();
                  }}
                >
                  <div>
                    <div className="item-title">
                      🎭 Xử lý Tình huống Nghề nghiệp / Thương trường Nóng
                    </div>
                    <div className="muted-sm">
                      Đối mặt quyết định thực tế của ngành đang làm để săn Thăng chức đặc cách, Thưởng nóng hoặc Định giá CEO!
                    </div>
                  </div>
                  <span className="pill-tag tag-danger">Mở ngay</span>
                </button>
              )}

              {careerSubTab === 'jobs' && (
                <>
                  {/* School / University active block + Clubs */}
                  {!life.inPrison &&
                    life.age >= 6 &&
                    (life.age < 18 || life.education === 'university_enrolled') && (
                      <div className="panel-box">
                        <div className="panel-box-head">
                          <GraduationCap size={18} className="text-jade" />
                          <strong>Trường lớp & CLB Ngoại khóa</strong>
                        </div>
                        <div className="progress-inline">
                          <span>Thành tích học tập</span>
                          <strong className="mono-num">{life.schoolPerformance}%</strong>
                        </div>
                        <div className="mini-bar-track">
                          <div
                            className="mini-bar-fill fill-cobalt"
                            style={{ width: `${life.schoolPerformance}%` }}
                          />
                        </div>
                        <button
                          type="button"
                          className="action-row-btn"
                          style={{ marginTop: 10 }}
                          onClick={() => {
                            soundFX.playPop();
                            props.onStudyHarder();
                          }}
                        >
                          <span>📖 Dồn sức cày đề ôn luyện (+Trí tuệ, +Học lực)</span>
                          <span className="pill-tag">Học ngay</span>
                        </button>

                        {life.age >= 11 && (
                          <div className="list-stack" style={{ marginTop: 10 }}>
                            <div className="muted-sm" style={{ fontWeight: 700 }}>
                              Câu lạc bộ trường học:
                            </div>
                            {SCHOOL_CLUBS.map((cl) => {
                              const joined = life.schoolClubId === cl.id;
                              return (
                                <button
                                  key={cl.id}
                                  type="button"
                                  className="catalog-item-btn"
                                  disabled={joined}
                                  onClick={() => {
                                    soundFX.playPop();
                                    props.onJoinClub(cl.id);
                                  }}
                                >
                                  <div>
                                    <div className="item-title">
                                      {cl.emoji} {cl.name}
                                    </div>
                                    <div className="muted-sm">{cl.desc}</div>
                                  </div>
                                  <span className={`pill-tag ${joined ? 'tag-done' : ''}`}>
                                    {joined ? 'Đang tham gia' : 'Đăng ký'}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    )}

                  {/* Current Full-time Job */}
                  {life.job && !life.inPrison && (
                    <div className="panel-box panel-highlight">
                      <div className="panel-box-head">
                        <Briefcase size={18} className="text-jade" />
                        <div>
                          <strong>{life.job.title}</strong>
                          <div className="muted-sm">
                            Lương gốc: <strong className="mono-num">{formatVND(life.job.salary)}/năm</strong> • Thâm niên:{' '}
                            {life.job.yearsInTrack} năm
                          </div>
                        </div>
                      </div>
                      <div className="progress-inline" style={{ marginTop: 8 }}>
                        <span>Hiệu suất công việc (KPI)</span>
                        <strong className="mono-num">{life.job.performance}%</strong>
                      </div>
                      <div className="mini-bar-track">
                        <div
                          className="mini-bar-fill fill-jade"
                          style={{ width: `${life.job.performance}%` }}
                        />
                      </div>
                      <div className="btn-row-three" style={{ marginTop: 10 }}>
                        <button
                          type="button"
                          className="small-solid-btn"
                          onClick={() => {
                            soundFX.playPop();
                            props.onWorkHarder();
                          }}
                        >
                          Cày KPI
                        </button>
                        <button
                          type="button"
                          className="small-solid-btn"
                          onClick={() => {
                            soundFX.playPop();
                            props.onAskRaise();
                          }}
                        >
                          Đòi tăng lương
                        </button>
                        <button
                          type="button"
                          className="small-danger-btn"
                          onClick={() => {
                            soundFX.playPop();
                            props.onRetireOrQuit();
                          }}
                        >
                          {life.age >= 55 && life.yearsWorkedTotal >= 10 ? 'Nghỉ hưu' : 'Nghỉ việc'}
                        </button>
                      </div>
                    </div>
                  )}

                  {life.age < 6 && (
                    <p className="empty-hint">
                      Bạn còn đang tuổi ăn tuổi ngủ! Lên 6 tuổi vào Tiểu học, 11 tuổi mở CLB, 15 tuổi làm thêm và 18 tuổi lập nghiệp.
                    </p>
                  )}

                  {/* University Enrollment */}
                  {!life.inPrison &&
                    life.age >= 18 &&
                    life.education !== 'university_enrolled' && (
                      <div className="panel-box">
                        <div className="panel-box-head">
                          <GraduationCap size={18} className="text-cobalt" />
                          <div>
                            <strong>Tuyển sinh Đại học Chính quy (4 năm)</strong>
                            <div className="muted-sm">
                              {life.smarts >= 84 && life.schoolPerformance >= 80
                                ? '🌟 Đủ chuẩn nhận Học bổng Toàn phần 100% học phí!'
                                : 'Bằng Đại học mở khóa Bác sĩ, Kỹ sư, Luật sư, Sĩ quan Quân đội'}
                            </div>
                          </div>
                        </div>
                        <div className="list-stack">
                          {(Object.keys(UNIVERSITY_MAJORS) as DegreeMajorId[]).map((mid) => {
                            const m = UNIVERSITY_MAJORS[mid];
                            const graduated = life.degrees.includes(mid);
                            return (
                              <button
                                key={mid}
                                type="button"
                                className="catalog-item-btn"
                                disabled={graduated}
                                onClick={() => {
                                  soundFX.playPop();
                                  props.onEnrollUniversity(mid);
                                }}
                              >
                                <div>
                                  <div className="item-title">
                                    {m.emoji} {m.name}
                                  </div>
                                  <div className="muted-sm">
                                    Học phí: {formatVND(m.annualTuition)}/năm • Chuẩn Trí tuệ {m.minSmarts}%
                                  </div>
                                </div>
                                <span className={`pill-tag ${graduated ? 'tag-done' : ''}`}>
                                  {graduated ? 'Đã có bằng' : 'Nhập học'}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                  {/* Full-Time Career Market */}
                  {!life.inPrison &&
                    life.age >= 18 &&
                    life.education !== 'university_enrolled' && (
                      <div className="panel-box">
                        <div className="panel-box-head">
                          <Briefcase size={18} className="text-jade" />
                          <strong>Sàn Tuyển dụng Toàn thời gian</strong>
                        </div>
                        <div className="list-stack">
                          {CAREER_TRACKS.map((track) => {
                            const check = checkJobEligibility(life, track);
                            const isCurrent = life.job?.trackId === track.id;
                            return (
                              <button
                                key={track.id}
                                type="button"
                                className="catalog-item-btn"
                                disabled={!check.eligible || isCurrent}
                                onClick={() => {
                                  soundFX.playPop();
                                  props.onStartInterview(track);
                                }}
                              >
                                <div>
                                  <div className="item-title">
                                    {track.emoji} {track.tiers[0].title} ({track.name})
                                  </div>
                                  <div className="muted-sm">
                                    Khởi điểm:{' '}
                                    <strong className="mono-num">
                                      {formatVND(track.tiers[0].baseSalary)}/năm
                                    </strong>{' '}
                                    → Đỉnh:{' '}
                                    <span className="mono-num">
                                      {formatVND(track.tiers[track.tiers.length - 1].baseSalary)}
                                    </span>
                                  </div>
                                  {!check.eligible && (
                                    <div className="req-warning">{check.reason}</div>
                                  )}
                                </div>
                                <span className="pill-tag">
                                  {isCurrent ? 'Đang làm' : check.eligible ? 'Ứng tuyển' : 'Khóa'}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                  {/* Part-time gigs */}
                  {!life.inPrison && life.age >= 15 && (
                    <div className="panel-box">
                      <div className="panel-box-head">
                        <Sparkles size={18} className="text-gold" />
                        <strong>Việc làm thêm kiếm tiền tươi</strong>
                      </div>
                      <div className="list-stack">
                        {PART_TIME_GIGS.map((gig) => (
                          <button
                            key={gig.id}
                            type="button"
                            className="catalog-item-btn"
                            onClick={() => {
                              soundFX.playCash();
                              props.onPartTimeGig(gig.id);
                            }}
                          >
                            <div>
                              <div className="item-title">
                                {gig.emoji} {gig.name}
                              </div>
                              <div className="muted-sm">{gig.description}</div>
                            </div>
                            <span className="pill-tag tag-money mono-num">+{formatVND(gig.pay)}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <GradAndSchoolPanel
                    life={life}
                    onSchoolInteraction={(act) =>
                      props.onMutateLife((s) => schoolInteractionAction(s, act))
                    }
                    onEnrollGrad={(gid) => props.onMutateLife((s) => enrollGradSchool(s, gid))}
                  />

                  <PeersRosterPanel life={life} onMutateLife={props.onMutateLife} />
                </>
              )}

              {careerSubTab === 'stars' && (
                <SpecialCareersPanel
                  life={life}
                  onPracticeSkill={(sk) => props.onMutateLife((s) => practiceMasterySkill(s, sk))}
                  onSignAthlete={(sp) => props.onMutateLife((s) => signProAthleteCareer(s, sp))}
                  onAthleteAction={(act) => props.onMutateLife((s) => performAthleteAction(s, act))}
                  onStartStarCareer={(r) => props.onMutateLife((s) => startSpecialStarCareer(s, r))}
                  onStarAction={(pl) => props.onMutateLife((s) => performSpecialCareerAction(s, pl))}
                />
              )}

              {careerSubTab === 'politics' && (
                <PoliticsRoyaltyPanel
                  life={life}
                  onMarryRoyal={() => props.onMutateLife((s) => marryIntoRoyalty(s))}
                  onRoyalAction={(act) => props.onMutateLife((s) => performRoyalAction(s, act))}
                  onRunPolitics={(tier, plat) =>
                    props.onMutateLife((s) => runForPoliticalOffice(s, tier, plat))
                  }
                  onPoliticalAction={(act) =>
                    props.onMutateLife((s) => performPoliticalAction(s, act))
                  }
                />
              )}

              {/* SUB-TAB: BUSINESS / CEO */}
              {careerSubTab === 'business' && (
                <>
                  {life.age < 18 ? (
                    <p className="empty-hint">Đủ 18 tuổi mới được Sở Kế hoạch & Đầu tư cấp phép thành lập Doanh nghiệp!</p>
                  ) : life.business ? (
                    <div className="panel-box panel-highlight">
                      <div className="panel-box-head">
                        <Crown size={18} className="text-gold" />
                        <div>
                          <strong>
                            {life.business.emoji} {life.business.companyName}
                          </strong>
                          <div className="muted-sm">
                            Quy mô: <strong>{life.business.branches} chi nhánh</strong> • Chất lượng SP:{' '}
                            <strong className="mono-num">{life.business.productQuality}%</strong>
                          </div>
                        </div>
                      </div>

                      <div className="tomb-stats-grid" style={{ marginBottom: 10 }}>
                        <div className="tomb-stat-box">
                          <span>Định giá M&A</span>
                          <strong className="mono-num text-jade">{formatVND(life.business.valuation)}</strong>
                        </div>
                        <div className="tomb-stat-box">
                          <span>Lợi nhuận năm qua</span>
                          <strong
                            className={`mono-num ${life.business.lastYearProfit >= 0 ? 'text-jade' : 'text-danger'}`}
                          >
                            {life.business.lastYearProfit >= 0
                              ? `+${formatVND(life.business.lastYearProfit)}`
                              : formatVND(life.business.lastYearProfit)}
                          </strong>
                        </div>
                      </div>

                      <div className="muted-sm" style={{ fontWeight: 700, marginBottom: 4 }}>
                        Chiến lược định giá sản phẩm:
                      </div>
                      <div className="segmented-three" style={{ marginBottom: 10 }}>
                        <button
                          type="button"
                          className={life.business.pricing === 'budget' ? 'seg-active' : ''}
                          onClick={() => props.onSetBusinessPricing('budget')}
                        >
                          Bình dân
                        </button>
                        <button
                          type="button"
                          className={life.business.pricing === 'balanced' ? 'seg-active' : ''}
                          onClick={() => props.onSetBusinessPricing('balanced')}
                        >
                          Cân bằng
                        </button>
                        <button
                          type="button"
                          className={life.business.pricing === 'premium' ? 'seg-active' : ''}
                          onClick={() => props.onSetBusinessPricing('premium')}
                        >
                          Cao cấp
                        </button>
                      </div>

                      <div className="list-stack">
                        <button
                          type="button"
                          className="catalog-item-btn"
                          onClick={() => {
                            soundFX.playPop();
                            props.onCycleBusinessMarketing();
                          }}
                        >
                          <span>📢 Ngân sách Marketing</span>
                          <span className="pill-tag">Cấp {life.business.marketingLevel}/3</span>
                        </button>

                        <button
                          type="button"
                          className="catalog-item-btn"
                          onClick={() => {
                            soundFX.playCash();
                            props.onExpandBusiness();
                          }}
                        >
                          <span>🏪 Mở thêm chi nhánh / nhà máy mới</span>
                          <span className="pill-tag tag-money mono-num">
                            {formatVND(
                              BUSINESS_INDUSTRIES.find((b) => b.id === life.business?.industryId)
                                ?.branchCost ?? 0,
                            )}
                          </span>
                        </button>

                        <button
                          type="button"
                          className="catalog-item-btn"
                          onClick={() => {
                            soundFX.playPop();
                            props.onLaunchProduct();
                          }}
                        >
                          <span>🚀 Nghiên cứu R&D tung dòng sản phẩm mới</span>
                          <span className="pill-tag">Tăng định giá</span>
                        </button>

                        <button
                          type="button"
                          className="catalog-item-btn"
                          onClick={() => {
                            soundFX.playCash();
                            props.onSellBusiness();
                          }}
                        >
                          <div>
                            <div className="item-title text-jade">💼 Bán Đứt Công Ty (M&A Exit)</div>
                            <div className="muted-sm">Thu hồi toàn bộ tiền mặt theo định giá hiện tại</div>
                          </div>
                          <span className="pill-tag tag-money mono-num">
                            +{formatVND(life.business.valuation)}
                          </span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="panel-box">
                      <div className="panel-box-head">
                        <Crown size={18} className="text-gold" />
                        <strong>Khởi Nghiệp Mở Tập Đoàn Riêng</strong>
                      </div>
                      <label className="form-field" style={{ marginBottom: 10 }}>
                        <span>Đặt tên thương hiệu công ty (tùy chọn)</span>
                        <input
                          type="text"
                          value={companyInput}
                          maxLength={32}
                          onChange={(e) => setCompanyInput(e.target.value)}
                          placeholder="VD: KazeTech Global..."
                        />
                      </label>
                      <div className="list-stack">
                        {BUSINESS_INDUSTRIES.map((ind) => (
                          <button
                            key={ind.id}
                            type="button"
                            className="catalog-item-btn"
                            disabled={life.cash < ind.startupCapital || life.inPrison}
                            onClick={() => {
                              soundFX.playCash();
                              props.onStartBusiness(ind.id, companyInput);
                            }}
                          >
                            <div>
                              <div className="item-title">
                                {ind.emoji} {ind.name}
                              </div>
                              <div className="muted-sm">
                                Doanh thu cơ sở ~{formatVND(ind.baseRevenuePerBranch)}/năm
                              </div>
                            </div>
                            <span className="pill-tag mono-num">{formatVND(ind.startupCapital)}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}

              {/* SUB-TAB: MILITARY */}
              {careerSubTab === 'military' && (
                <>
                  {life.age < 18 ? (
                    <p className="empty-hint">Đủ 18 tuổi công dân mới có thể đăng ký tòng quân nhập ngũ!</p>
                  ) : life.military ? (
                    <div className="panel-box panel-highlight">
                      <div className="panel-box-head">
                        <Shield size={18} className="text-jade" />
                        <div>
                          <strong>
                            {life.military.emoji} {life.military.rankTitle} — {life.military.branchName}
                          </strong>
                          <div className="muted-sm">
                            Lương quân hàm: <strong className="mono-num">{formatVND(life.military.salary)}/năm</strong> •
                            Quân령: {life.military.yearsServed} năm • 🎖️ {life.military.medals} Huân chương
                          </div>
                        </div>
                      </div>

                      <div className="list-stack" style={{ marginTop: 10 }}>
                        <button
                          type="button"
                          className="catalog-item-btn"
                          disabled={life.military.deployedThisYear}
                          onClick={() => {
                            soundFX.playPop();
                            props.onOpenMinesweeper();
                          }}
                        >
                          <div>
                            <div className="item-title text-danger">💣 Xung phong Chiến dịch Gỡ Mìn (Mini-game)</div>
                            <div className="muted-sm">
                              {life.military.deployedThisYear
                                ? 'Đã hoàn thành đợt điều động năm nay!'
                                : 'Thắng nhận Huân chương Chiến công, +85tr & thăng hàm vượt cấp!'}
                            </div>
                          </div>
                          <span className="pill-tag tag-danger">Ra trận</span>
                        </button>

                        <button
                          type="button"
                          className="catalog-item-btn"
                          onClick={() => {
                            soundFX.playPop();
                            props.onDischargeMilitary();
                          }}
                        >
                          <span>🎖️ Nộp đơn xin Xuất ngũ trở về đời thường</span>
                          <span className="pill-tag">Xuất ngũ</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="panel-box">
                      <div className="panel-box-head">
                        <Shield size={18} className="text-jade" />
                        <div>
                          <strong>Đăng Ký Tòng Quân Nhập Ngũ (18 – 36 tuổi)</strong>
                          <div className="muted-sm">
                            {life.degrees.length > 0
                              ? '🌟 Có bằng Đại học: Được phong thẳng Sĩ quan Thiếu úy!'
                              : 'Yêu cầu lý lịch trong sạch & Sức khỏe >= 60%'}
                          </div>
                        </div>
                      </div>
                      <div className="list-stack">
                        {(Object.keys(MILITARY_BRANCHES) as MilitaryBranchId[]).map((bid) => {
                          const b = MILITARY_BRANCHES[bid];
                          return (
                            <button
                              key={bid}
                              type="button"
                              className="catalog-item-btn"
                              disabled={life.inPrison}
                              onClick={() => {
                                soundFX.playPop();
                                props.onEnlistMilitary(bid);
                              }}
                            >
                              <div>
                                <div className="item-title">
                                  {b.emoji} {b.name}
                                </div>
                                <div className="muted-sm">
                                  Hệ số phụ cấp binh chủng: x{b.bonusPay}
                                </div>
                              </div>
                              <span className="pill-tag">Nhập ngũ</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          )}

          {/* ======================== TAB 2: RELATIONSHIPS & PETS ======================== */}
          {tab === 'relations' && (
            <div className="drawer-sections">
              <div className="segmented-two">
                <button
                  type="button"
                  className={relSubTab === 'people' ? 'seg-active' : ''}
                  onClick={() => setRelSubTab('people')}
                >
                  Gia đình & Tình yêu ({life.relationships.filter((r) => r.alive).length})
                </button>
                <button
                  type="button"
                  className={relSubTab === 'pets' ? 'seg-active' : ''}
                  onClick={() => setRelSubTab('pets')}
                >
                  🐾 Thú cưng ({life.pets.length})
                </button>
              </div>

              {relSubTab === 'people' ? (
                <>
                  {/* Partner / Spouse Spotlight */}
                  {(() => {
                    const partner = life.relationships.find(
                      (r) => (r.role === 'partner' || r.role === 'spouse') && r.alive,
                    );
                    if (!partner) return null;
                    return (
                      <div className="panel-box panel-rose">
                        <div className="panel-box-head">
                          <Heart size={18} className="text-rose" />
                          <div>
                            <strong>
                              {roleLabel(partner.role, partner.gender)}: {partner.name} ({partner.age}t)
                            </strong>
                            <div className="muted-sm">
                              {partner.occupation} • Nhan sắc {partner.looks}%
                            </div>
                          </div>
                        </div>
                        <div className="progress-inline" style={{ marginTop: 6 }}>
                          <span>Độ mặn nồng</span>
                          <strong className="mono-num">{partner.relationship}%</strong>
                        </div>
                        <div className="mini-bar-track">
                          <div
                            className="mini-bar-fill fill-rose"
                            style={{ width: `${partner.relationship}%` }}
                          />
                        </div>

                        <div className="btn-row-three" style={{ marginTop: 10 }}>
                          {partner.role === 'partner' && !life.inPrison && (
                            <button
                              type="button"
                              className="small-solid-btn"
                              onClick={() => {
                                soundFX.playPop();
                                props.onProposeMarry();
                              }}
                            >
                              💍 Cưới (45tr)
                            </button>
                          )}
                          {!life.inPrison && (
                            <button
                              type="button"
                              className="small-solid-btn"
                              onClick={() => {
                                soundFX.playPop();
                                props.onTryBaby();
                              }}
                            >
                              <Baby size={14} /> Sinh con
                            </button>
                          )}
                          <button
                            type="button"
                            className="small-danger-btn"
                            onClick={() => {
                              soundFX.playDanger();
                              props.onBreakUp();
                            }}
                          >
                            <HeartCrack size={14} />{' '}
                            {partner.role === 'spouse' ? 'Ly hôn' : 'Chia tay'}
                          </button>
                        </div>
                      </div>
                    );
                  })()}

                  {/* Dating App */}
                  {life.age >= 18 &&
                    !life.inPrison &&
                    !life.relationships.some(
                      (r) => (r.role === 'partner' || r.role === 'spouse') && r.alive,
                    ) && (
                      <div className="panel-box">
                        <div className="panel-box-head" style={{ justifyContent: 'space-between' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <Heart size={18} className="text-rose" />
                            <strong>Mai mối Hẹn hò Bốn phương</strong>
                          </div>
                          <button
                            type="button"
                            className="pill-outline-btn"
                            onClick={() => {
                              soundFX.playPop();
                              props.onRefreshDates();
                            }}
                          >
                            <RefreshCw size={13} /> Đổi hồ sơ
                          </button>
                        </div>

                        <div className="list-stack">
                          {life.dateCandidates.map((cand) => (
                            <div key={cand.id} className="date-card">
                              <div>
                                <div className="item-title">
                                  {cand.name} ({cand.age} tuổi) •{' '}
                                  <span className="muted-sm">{cand.occupation}</span>
                                </div>
                                <div className="muted-sm">"{cand.bio}"</div>
                                <div className="stat-chips-row">
                                  <span>Sắc: {cand.looks}%</span>
                                  <span>Trí: {cand.smarts}%</span>
                                  <span>Giàu: {cand.wealth}%</span>
                                </div>
                              </div>
                              <button
                                type="button"
                                className="pill-tag tag-rose"
                                onClick={() => {
                                  soundFX.playPop();
                                  props.onDateCandidate(cand.id);
                                }}
                              >
                                Tán tỉnh
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                  {/* Living Family & Friends */}
                  <div className="panel-box">
                    <div className="panel-box-head">
                      <strong>Người thân & Bạn bè ({life.relationships.filter((r) => r.alive).length})</strong>
                    </div>
                    <div className="list-stack">
                      {life.relationships
                        .filter((r) => r.alive)
                        .map((person) => {
                          const isOpen = expandedPersonId === person.id;
                          return (
                            <div key={person.id} className="person-card">
                              <button
                                type="button"
                                className="person-summary-btn"
                                onClick={() => setExpandedPersonId(isOpen ? null : person.id)}
                              >
                                <div style={{ textAlign: 'left' }}>
                                  <div className="item-title">
                                    {person.name}{' '}
                                    <span className="role-chip">
                                      {roleLabel(person.role, person.gender)}
                                    </span>
                                  </div>
                                  <div className="muted-sm">
                                    {person.age} tuổi • {person.occupation}
                                  </div>
                                </div>
                                <div className="person-rel-meter">
                                  <span className="mono-num">{person.relationship}%</span>
                                  <div className="tiny-meter">
                                    <div
                                      style={{
                                        width: `${person.relationship}%`,
                                        background:
                                          person.relationship >= 65
                                            ? '#0d8a6a'
                                            : person.relationship >= 35
                                              ? '#c88719'
                                              : '#c9382b',
                                      }}
                                    />
                                  </div>
                                </div>
                              </button>

                              {isOpen && (
                                <div className="person-actions-grid">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      soundFX.playPop();
                                      props.onInteractPerson(person.id, 'chat');
                                    }}
                                  >
                                    💬 Tâm sự
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      soundFX.playPop();
                                      props.onInteractPerson(person.id, 'compliment');
                                    }}
                                  >
                                    ✨ Khen ngợi
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      soundFX.playPop();
                                      props.onInteractPerson(person.id, 'gift');
                                    }}
                                  >
                                    🎁 Tặng quà (2tr)
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      soundFX.playCash();
                                      props.onInteractPerson(person.id, 'give_money');
                                    }}
                                  >
                                    💸 Biếu 20tr
                                  </button>
                                  {(person.role === 'father' ||
                                    person.role === 'mother' ||
                                    person.role === 'spouse') && (
                                    <button
                                      type="button"
                                      onClick={() => {
                                        soundFX.playPop();
                                        props.onInteractPerson(person.id, 'ask_money');
                                      }}
                                    >
                                      🤲 Xin tiền
                                    </button>
                                  )}
                                  <button
                                    type="button"
                                    className="danger-text"
                                    onClick={() => {
                                      soundFX.playDanger();
                                      props.onInteractPerson(person.id, 'argue');
                                    }}
                                  >
                                    ⚡ Cãi nhau
                                  </button>
                                  {person.role !== 'father' &&
                                    person.role !== 'mother' &&
                                    person.role !== 'child' &&
                                    person.role !== 'spouse' && (
                                      <>
                                        {person.role !== 'best_friend' && (
                                          <button
                                            type="button"
                                            onClick={() => {
                                              soundFX.playSuccess();
                                              props.onMutateLife((s) =>
                                                setPersonBondStatus(s, person.id, 'best_friend'),
                                              );
                                            }}
                                          >
                                            🌟 Kết Bạn Thân
                                          </button>
                                        )}
                                        {person.role !== 'enemy' && (
                                          <button
                                            type="button"
                                            className="danger-text"
                                            onClick={() => {
                                              soundFX.playDanger();
                                              props.onMutateLife((s) =>
                                                setPersonBondStatus(s, person.id, 'enemy'),
                                              );
                                            }}
                                          >
                                            ⚔️ Kết Thù
                                          </button>
                                        )}
                                      </>
                                    )}
                                </div>
                              )}
                            </div>
                          );
                        })}
                    </div>
                  </div>

                  <DeepFamilyPanel
                    life={life}
                    onFamilyAction={(act) =>
                      props.onMutateLife((s) => deepFamilyRomanceAction(s, act))
                    }
                  />

                  <SocialRomanceVarietyPanel life={life} onMutateLife={props.onMutateLife} />

                  <PeersRosterPanel life={life} onMutateLife={props.onMutateLife} />
                </>
              ) : (
                /* PETS SUB-TAB */
                <>
                  {life.age < 10 ? (
                    <p className="empty-hint">Khi đủ 10 tuổi bạn mới có thể tự tay nhận nuôi và chăm sóc thú cưng!</p>
                  ) : (
                    <>
                      {life.pets.length > 0 && (
                        <div className="panel-box panel-highlight">
                          <div className="panel-box-head">
                            <PawPrint size={18} className="text-jade" />
                            <strong>Thú cưng trong nhà ({life.pets.length}/5)</strong>
                          </div>
                          <div className="list-stack">
                            {life.pets.map((pet) => (
                              <div key={pet.uid} className="market-card">
                                <div className="market-top">
                                  <div>
                                    <div className="item-title">
                                      {pet.emoji} {pet.name} ({pet.age} năm tuổi)
                                    </div>
                                    <div className="muted-sm">
                                      {pet.species} • Sức khỏe {pet.health}% • Quấn chủ {pet.relationship}%
                                    </div>
                                  </div>
                                </div>
                                <div className="person-actions-grid" style={{ marginTop: 8, padding: 0, border: 'none', background: 'transparent' }}>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      soundFX.playPop();
                                      props.onInteractPet(pet.uid, 'feed');
                                    }}
                                  >
                                    🍖 Tắm & Pate
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      soundFX.playPop();
                                      props.onInteractPet(pet.uid, 'walk');
                                    }}
                                  >
                                    🦮 Dắt đi dạo
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      soundFX.playPop();
                                      props.onInteractPet(pet.uid, 'vet');
                                    }}
                                  >
                                    💉 Thú y (3,5tr)
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="panel-box">
                        <div className="panel-box-head">
                          <PawPrint size={18} className="text-cobalt" />
                          <strong>Trại Cứu Trợ • Trại Giống • Chợ Thú Quý Hiếm</strong>
                        </div>
                        <div className="list-stack">
                          {PET_CATALOG.map((p) => (
                            <button
                              key={p.id}
                              type="button"
                              className="catalog-item-btn"
                              disabled={life.cash < p.price || life.inPrison}
                              onClick={() => {
                                soundFX.playPop();
                                props.onAdoptPet(p.id);
                              }}
                            >
                              <div>
                                <div className="item-title">
                                  {p.emoji} {p.species}
                                </div>
                                <div className="muted-sm">
                                  {p.source === 'shelter'
                                    ? '💚 Trại cứu trợ (+Nghiệp lành)'
                                    : p.source === 'breeder'
                                      ? '🏠 Trại nhân giống thuần chủng'
                                      : '⚠️ Chợ thú lạ hoang dã (Rủi ro kiểm lâm!)'}{' '}
                                  • Phí nuôi {formatVND(p.annualUpkeep)}/năm
                                </div>
                              </div>
                              <span className="pill-tag mono-num">{formatVND(p.price)}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    </>
                  )}
                </>
              )}
            </div>
          )}

          {/* ======================== TAB 3: ASSETS, HEIRLOOMS & WILLS ======================== */}
          {tab === 'assets' && (
            <div className="drawer-sections">
              <div className="subtab-pill-strip">
                <button
                  type="button"
                  className={assetSubTab === 'realestate' ? 'seg-active' : ''}
                  onClick={() => setAssetSubTab('realestate')}
                >
                  🏠 Nhà đất
                </button>
                <button
                  type="button"
                  className={assetSubTab === 'islands' ? 'seg-active' : ''}
                  onClick={() => setAssetSubTab('islands')}
                >
                  💎 Đảo & Kim hoàn
                </button>
                <button
                  type="button"
                  className={assetSubTab === 'empires' ? 'seg-active' : ''}
                  onClick={() => setAssetSubTab('empires')}
                >
                  🦁 Sở thú & Ngầm
                </button>
                <button
                  type="button"
                  className={assetSubTab === 'market' ? 'seg-active' : ''}
                  onClick={() => setAssetSubTab('market')}
                >
                  📈 Đầu tư
                </button>
                <button
                  type="button"
                  className={assetSubTab === 'vehicles' ? 'seg-active' : ''}
                  onClick={() => setAssetSubTab('vehicles')}
                >
                  🛩️ Xe & Chuyên cơ
                </button>
                <button
                  type="button"
                  className={assetSubTab === 'legacy' ? 'seg-active' : ''}
                  onClick={() => setAssetSubTab('legacy')}
                >
                  🏺 Gia bảo
                </button>
              </div>

              {assetSubTab === 'empires' && (
                <EmpiresExpansionPanel
                  life={life}
                  onBankLoan={(m) => props.onMutateLife((s) => manageBankLoan(s, m))}
                  onSpyAction={(a) => props.onMutateLife((s) => manageSpyAgency(s, a))}
                  onCultAction={(a) => props.onMutateLife((s) => manageCultCommune(s, a))}
                  onZooAction={(a) => props.onMutateLife((s) => managePrivateZoo(s, a))}
                  onBlackMarketOrMuseum={(a) =>
                    props.onMutateLife((s) => interactBlackMarketOrMuseum(s, a))
                  }
                />
              )}

              {life.age >= 18 && assetSubTab === 'islands' && (
                <IslandsAndJewelryPanel life={life} onMutateLife={props.onMutateLife} />
              )}

              {assetSubTab === 'legacy' && (
                <>
                  {/* ATTIC HEIRLOOM HUNT */}
                  <div className="panel-box panel-highlight">
                    <div className="panel-box-head">
                      <Sparkles size={18} className="text-gold" />
                      <div>
                        <strong>Kho Gác Xép Bụi Bặm & Kỷ Vật Gia Bảo</strong>
                        <div className="muted-sm">
                          Mỗi năm được lục gác mái 1 lần tìm cổ vật truyền đời (tăng giá theo năm)!
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="primary-jade-cta"
                      style={{ marginTop: 6 }}
                      disabled={life.atticSearchedThisYear || life.inPrison}
                      onClick={() => {
                        soundFX.playSuccess();
                        props.onSearchAttic();
                      }}
                    >
                      {life.atticSearchedThisYear
                        ? 'Đã lục sạch Gác Xép năm nay (Chờ năm sau)'
                        : '🔦 Bật Đèn Pin Lục Gác Xép Tìm Kỷ Vật!'}
                    </button>

                    {life.heirlooms.length > 0 && (
                      <div className="list-stack" style={{ marginTop: 12 }}>
                        {life.heirlooms.map((hl) => (
                          <div key={hl.uid} className="owned-asset-card">
                            <div>
                              <div className="item-title">
                                {hl.emoji} {hl.name}
                              </div>
                              <div className="muted-sm">
                                Định giá: <strong className="mono-num text-jade">{formatVND(hl.currentValue)}</strong> •
                                Độ mới {hl.condition}% • Truyền {hl.generationsHeld} đời
                              </div>
                            </div>
                            <div className="asset-btn-col">
                              {hl.condition < 98 && (
                                <button
                                  type="button"
                                  className="pill-tag"
                                  onClick={() => props.onRefurbishHeirloom(hl.uid)}
                                >
                                  Phục chế
                                </button>
                              )}
                              <button
                                type="button"
                                className="small-outline-btn"
                                onClick={() => {
                                  soundFX.playCash();
                                  props.onSellHeirloom(hl.uid);
                                }}
                              >
                                Đấu giá bán
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* WILLS & TESTAMENT */}
                  {life.age >= 18 && (
                    <div className="panel-box">
                      <div className="panel-box-head">
                        <ScrollText size={18} className="text-cobalt" />
                        <div>
                          <strong>Di Chúc & Phân Chia Di Sản Thừa Kế</strong>
                          <div className="muted-sm">
                            Quyết định ai sẽ nhận Khối Tài sản & Kho Gia Bảo khi bạn nhắm mắt xuôi tay
                          </div>
                        </div>
                      </div>
                      <div className="list-stack">
                        <button
                          type="button"
                          className="catalog-item-btn"
                          onClick={() => props.onSetWillPlan({ type: 'equal_children' })}
                        >
                          <span>👨‍👩‍👧‍👦 Chia đều tài sản cho tất cả các con</span>
                          <span
                            className={`pill-tag ${life.willPlan.type === 'equal_children' ? 'tag-done' : ''}`}
                          >
                            {life.willPlan.type === 'equal_children' ? 'Đang chọn' : 'Chọn'}
                          </span>
                        </button>

                        {livingChildren.map((ch) => {
                          const picked =
                            life.willPlan.type === 'specific_child' &&
                            life.willPlan.childId === ch.id;
                          return (
                            <button
                              key={ch.id}
                              type="button"
                              className="catalog-item-btn"
                              onClick={() =>
                                props.onSetWillPlan({ type: 'specific_child', childId: ch.id })
                              }
                            >
                              <span>👑 Truyền 100% gia sản & gia bảo cho riêng {ch.name}</span>
                              <span className={`pill-tag ${picked ? 'tag-done' : ''}`}>
                                {picked ? 'Đang chọn' : 'Chỉ định'}
                              </span>
                            </button>
                          );
                        })}

                        <button
                          type="button"
                          className="catalog-item-btn"
                          onClick={() => props.onSetWillPlan({ type: 'spouse' })}
                        >
                          <span>💍 Để lại phần lớn tài sản cho Vợ / Chồng</span>
                          <span
                            className={`pill-tag ${life.willPlan.type === 'spouse' ? 'tag-done' : ''}`}
                          >
                            {life.willPlan.type === 'spouse' ? 'Đang chọn' : 'Chọn'}
                          </span>
                        </button>

                        <button
                          type="button"
                          className="catalog-item-btn"
                          onClick={() => props.onSetWillPlan({ type: 'charity' })}
                        >
                          <span>🕊️ Hiến tặng 100% Quỹ Từ thiện (+15 Nghiệp lành)</span>
                          <span
                            className={`pill-tag ${life.willPlan.type === 'charity' ? 'tag-done' : ''}`}
                          >
                            {life.willPlan.type === 'charity' ? 'Đang chọn' : 'Chọn'}
                          </span>
                        </button>
                      </div>
                    </div>
                  )}
                </>
              )}

              {assetSubTab !== 'legacy' && life.age < 18 && (
                <p className="empty-hint">
                  Đủ 18 tuổi công dân mới được đứng tên Sổ đỏ, mở tài khoản Đầu tư và mua Xe (riêng mục Gia bảo Gác xép mở mọi độ tuổi)!
                </p>
              )}

              {life.age >= 18 && assetSubTab === 'realestate' && (
                <>
                  {life.properties.length > 0 && (
                    <div className="panel-box panel-highlight">
                      <div className="panel-box-head">
                        <Building2 size={18} className="text-jade" />
                        <strong>Sổ đỏ đang sở hữu ({life.properties.length})</strong>
                      </div>
                      <div className="list-stack">
                        {life.properties.map((p) => {
                          const profit = p.currentValue - p.purchasePrice;
                          return (
                            <div key={p.uid} className="market-card">
                              <div className="owned-asset-card" style={{ padding: 0, border: 'none', background: 'transparent' }}>
                                <div>
                                  <div className="item-title">
                                    {p.emoji} {p.name}
                                  </div>
                                  <div className="muted-sm">
                                    Định giá: <strong className="mono-num">{formatVND(p.currentValue)}</strong>{' '}
                                    ({profit >= 0 ? `+${formatVND(profit)}` : formatVND(profit)}) • Mới {p.condition}%
                                  </div>
                                  <div className="muted-sm">
                                    Tiền thuê: <span className="mono-num">+{formatVND(p.annualRent)}/năm</span>
                                  </div>
                                </div>
                                <div className="asset-btn-col">
                                  <button
                                    type="button"
                                    className={`pill-tag ${p.isRentedOut ? 'tag-money' : ''}`}
                                    onClick={() => props.onToggleRent(p.uid)}
                                  >
                                    {p.isRentedOut ? 'Đang cho thuê' : 'Bật cho thuê'}
                                  </button>
                                  <button
                                    type="button"
                                    className="small-outline-btn"
                                    onClick={() => {
                                      soundFX.playCash();
                                      props.onSellProperty(p.uid);
                                    }}
                                  >
                                    Bán chốt lời
                                  </button>
                                </div>
                              </div>
                              <div className="btn-row-three" style={{ marginTop: 8 }}>
                                <button
                                  type="button"
                                  className="small-outline-btn"
                                  onClick={() => {
                                    soundFX.playCash();
                                    props.onMutateLife((s) =>
                                      performLandlordAction(s, p.uid, 'renovate'),
                                    );
                                  }}
                                >
                                  🛠️ Cải tạo
                                </button>
                                <button
                                  type="button"
                                  className="small-outline-btn"
                                  onClick={() => {
                                    soundFX.playPop();
                                    props.onMutateLife((s) =>
                                      performLandlordAction(s, p.uid, 'hike_rent'),
                                    );
                                  }}
                                >
                                  📈 Tăng thuê
                                </button>
                                <button
                                  type="button"
                                  className="small-outline-btn"
                                  onClick={() => {
                                    soundFX.playPop();
                                    props.onMutateLife((s) =>
                                      performLandlordAction(s, p.uid, 'evict_refresh'),
                                    );
                                  }}
                                >
                                  🔑 Đổi khách
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  <div className="panel-box">
                    <div className="panel-box-head">
                      <Building2 size={18} className="text-cobalt" />
                      <strong>Sàn Giao dịch Bất động sản</strong>
                    </div>
                    <div className="list-stack">
                      {PROPERTY_CATALOG.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          className="catalog-item-btn"
                          disabled={life.cash < item.basePrice || life.inPrison}
                          onClick={() => {
                            soundFX.playCash();
                            props.onBuyProperty(item.id);
                          }}
                        >
                          <div>
                            <div className="item-title">
                              {item.emoji} {item.name}
                            </div>
                            <div className="muted-sm">
                              Dòng tiền thuê ~{(item.annualRentYield * 100).toFixed(1)}%/năm
                            </div>
                          </div>
                          <span className="pill-tag mono-num">{formatVND(item.basePrice)}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <HauntedRealEstatePanel life={life} onMutateLife={props.onMutateLife} />
                </>
              )}

              {life.age >= 18 && assetSubTab === 'market' && (
                <div className="panel-box">
                  <div className="panel-box-head">
                    <TrendingUp size={18} className="text-jade" />
                    <strong>Bảng Điện Tử Vàng • VN30 • Tài sản số</strong>
                  </div>
                  <div className="list-stack">
                    {life.markets.map((m) => {
                      const hold = life.holdings.find((h) => h.assetId === m.id);
                      const holdValue = hold ? hold.units * m.unitPrice : 0;
                      const pnl = hold ? holdValue - hold.totalCost : 0;
                      return (
                        <div key={m.id} className="market-card">
                          <div className="market-top">
                            <div>
                              <div className="item-title">
                                {m.emoji} {m.name}
                              </div>
                              <div className="muted-sm">{m.riskLabel}</div>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                              <div className="mono-num" style={{ fontWeight: 700 }}>
                                {formatVND(m.unitPrice)}
                              </div>
                              <span
                                className={`pct-badge mono-num ${
                                  m.lastChangePct > 0
                                    ? 'pct-up'
                                    : m.lastChangePct < 0
                                      ? 'pct-down'
                                      : ''
                                }`}
                              >
                                {m.lastChangePct > 0 ? `+${m.lastChangePct}%` : `${m.lastChangePct}%`}/năm
                              </span>
                            </div>
                          </div>

                          {hold && (
                            <div className="holding-strip">
                              <span>
                                Đang giữ: <strong className="mono-num">{hold.units}</strong> đơn vị (
                                <strong className="mono-num">{formatVND(holdValue)}</strong>)
                              </span>
                              <span className={pnl >= 0 ? 'text-jade mono-num' : 'text-danger mono-num'}>
                                {pnl >= 0 ? `+${formatVND(pnl)}` : formatVND(pnl)}
                              </span>
                            </div>
                          )}

                          <div className="btn-row-three" style={{ marginTop: 8 }}>
                            <button
                              type="button"
                              className="small-solid-btn"
                              disabled={life.cash < m.unitPrice || life.inPrison}
                              onClick={() => {
                                soundFX.playCash();
                                props.onTradeInvestment(m.id, 'buy', 1);
                              }}
                            >
                              Mua 1
                            </button>
                            <button
                              type="button"
                              className="small-solid-btn"
                              disabled={life.cash < m.unitPrice * 5 || life.inPrison}
                              onClick={() => {
                                soundFX.playCash();
                                props.onTradeInvestment(m.id, 'buy', 5);
                              }}
                            >
                              Mua 5
                            </button>
                            <button
                              type="button"
                              className="small-outline-btn"
                              disabled={!hold || life.inPrison}
                              onClick={() => {
                                soundFX.playCash();
                                props.onTradeInvestment(m.id, 'sell_all');
                              }}
                            >
                              Bán tất toán
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {life.age >= 18 && assetSubTab === 'vehicles' && (
                <>
                  {!life.hasDriverLicense && (
                    <div className="alert-banner alert-danger">
                      Bạn chưa có Bằng Lái Xe (bắt buộc khi mua Ô tô & Siêu xe). Hãy qua tab Hoạt động để thi lấy Bằng ngay!
                    </div>
                  )}
                  {life.vehicles.length > 0 && (
                    <div className="panel-box panel-highlight">
                      <div className="panel-box-head">
                        <Car size={18} className="text-jade" />
                        <strong>Garage của bạn ({life.vehicles.length})</strong>
                      </div>
                      <div className="list-stack">
                        {life.vehicles.map((v) => (
                          <div key={v.uid} className="owned-asset-card">
                            <div>
                              <div className="item-title">
                                {v.emoji} {v.name}
                              </div>
                              <div className="muted-sm">
                                Giá thanh lý: <strong className="mono-num">{formatVND(v.currentValue)}</strong>
                              </div>
                            </div>
                            <button
                              type="button"
                              className="small-outline-btn"
                              onClick={() => {
                                soundFX.playCash();
                                props.onSellVehicle(v.uid);
                              }}
                            >
                              Bán xe
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="panel-box">
                    <div className="panel-box-head">
                      <Car size={18} className="text-cobalt" />
                      <strong>Showroom Xe máy & Siêu xe</strong>
                    </div>
                    <div className="list-stack">
                      {VEHICLE_CATALOG.map((v) => (
                        <button
                          key={v.id}
                          type="button"
                          className="catalog-item-btn"
                          disabled={life.cash < v.price || life.inPrison}
                          onClick={() => {
                            soundFX.playCash();
                            props.onBuyVehicle(v.id);
                          }}
                        >
                          <div>
                            <div className="item-title">
                              {v.emoji} {v.name}
                            </div>
                            <div className="muted-sm">
                              Nhan sắc +{v.looksBoost} • Hạnh phúc +{v.happinessBoost}
                              {v.price >= 500_000_000 && !life.hasDriverLicense ? ' • Yêu cầu Bằng lái' : ''}
                            </div>
                          </div>
                          <span className="pill-tag mono-num">{formatVND(v.price)}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <LuxuryCraftsSubPanel
                    life={life}
                    onEarnLicense={(k) => props.onMutateLife((s) => earnLuxuryLicense(s, k))}
                    onBuyCraft={(cid) => props.onMutateLife((s) => buyLuxuryCraft(s, cid))}
                  />
                </>
              )}
            </div>
          )}

          {/* ======================== TAB 4: ACTIVITIES, FAME, CASINO & MAFIA ======================== */}
          {tab === 'activities' && (
            <div className="drawer-sections">
              {life.inPrison ? (
                <div className="panel-box">
                  <div className="panel-box-head">
                    <ShieldAlert size={18} className="text-danger" />
                    <div>
                      <strong>Đang cải tạo ({life.prisonYearsLeft} năm còn lại)</strong>
                      <div className="muted-sm">Tội danh: {life.prisonReason}</div>
                    </div>
                  </div>
                  <div className="list-stack" style={{ marginTop: 8 }}>
                    <button
                      type="button"
                      className="catalog-item-btn"
                      onClick={() => {
                        soundFX.playPop();
                        props.onPrisonAction('workout');
                      }}
                    >
                      <span>💪 Tập xà đơn rèn thể lực trong sân trại</span>
                      <span className="pill-tag">+Sức khỏe</span>
                    </button>
                    <button
                      type="button"
                      className="catalog-item-btn"
                      onClick={() => {
                        soundFX.playPop();
                        props.onPrisonAction('read');
                      }}
                    >
                      <span>📘 Đọc sách thư viện hướng thiện</span>
                      <span className="pill-tag">+Trí tuệ</span>
                    </button>
                    <button
                      type="button"
                      className="catalog-item-btn"
                      onClick={() => {
                        soundFX.playCash();
                        props.onPrisonJob();
                      }}
                    >
                      <span>🪚 Đóng bàn ghế Xưởng mộc trại giam</span>
                      <span className="pill-tag tag-money mono-num">+5,5 tr ₫</span>
                    </button>
                    <button
                      type="button"
                      className="catalog-item-btn"
                      onClick={() => {
                        soundFX.playPop();
                        props.onPrisonAction('appeal');
                      }}
                    >
                      <span>⚖️ Nộp đơn kháng cáo / xin giảm án (25tr)</span>
                      <span className="pill-tag mono-num">25 tr ₫</span>
                    </button>
                    <button
                      type="button"
                      className="catalog-item-btn"
                      onClick={() => {
                        soundFX.playDanger();
                        props.onPrisonRiot();
                      }}
                    >
                      <div>
                        <div className="item-title text-danger">🔥 Cầm đầu Bạo động Trại giam</div>
                        <div className="muted-sm">Võ công cao có cơ hội phá cổng đào tẩu giữa hỗn loạn!</div>
                      </div>
                      <span className="pill-tag tag-danger">Náo loạn</span>
                    </button>
                    <button
                      type="button"
                      className="catalog-item-btn"
                      disabled={life.escapeAttemptedThisYear}
                      onClick={() => {
                        soundFX.playDanger();
                        props.onOpenPrisonEscape();
                      }}
                    >
                      <div>
                        <div className="item-title text-danger">🏃‍♂️ Vượt ngục trong đêm (Mini-game 5×5)</div>
                        <div className="muted-sm">
                          {life.escapeAttemptedThisYear
                            ? 'Đã thử vượt ngục năm nay, canh gác đang thắt chặt!'
                            : 'Đánh lừa quản giáo trên sơ đồ 5×5 để trốn thoát!'}
                        </div>
                      </div>
                      <span className="pill-tag tag-danger">Vượt ngục</span>
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="segmented-four">
                    <button
                      type="button"
                      className={actSubTab === 'life' ? 'seg-active' : ''}
                      onClick={() => setActSubTab('life')}
                    >
                      Đời sống
                    </button>
                    <button
                      type="button"
                      className={actSubTab === 'fame' ? 'seg-active' : ''}
                      onClick={() => setActSubTab('fame')}
                    >
                      Danh vọng
                    </button>
                    <button
                      type="button"
                      className={actSubTab === 'casino' ? 'seg-active' : ''}
                      onClick={() => setActSubTab('casino')}
                    >
                      Sòng bạc
                    </button>
                    <button
                      type="button"
                      className={actSubTab === 'crime' ? 'seg-active' : ''}
                      onClick={() => setActSubTab('crime')}
                    >
                      Giang hồ
                    </button>
                  </div>

                  {/* SUB-TAB 1: LIFESTYLE, HEALTH, MARTIAL ARTS, LICENSE & EMIGRATION */}
                  {actSubTab === 'life' && (
                    <>
                      <LifestyleVarietyPanel life={life} onMutateLife={props.onMutateLife} />

                      {life.illnesses.length > 0 && (
                        <div className="panel-box panel-danger">
                          <div className="panel-box-head">
                            <Stethoscope size={18} className="text-danger" />
                            <strong>Bệnh viện — Đang mắc {life.illnesses.length} bệnh!</strong>
                          </div>
                          <div className="list-stack">
                            {life.illnesses.map((ill) => (
                              <div key={ill.id} className="illness-card">
                                <div className="item-title">{ill.name}</div>
                                <div className="muted-sm">
                                  Bào mòn Sức khỏe -{ill.annualHealthDrain}% mỗi năm!
                                </div>
                                <div className="btn-row-two" style={{ marginTop: 8 }}>
                                  <button
                                    type="button"
                                    className="small-solid-btn"
                                    onClick={() => {
                                      soundFX.playPop();
                                      props.onTreatIllness(ill.id, 'west');
                                    }}
                                  >
                                    Tây y ({life.age < 18 ? 'Cha mẹ lo' : formatVND(ill.treatCostWest)})
                                  </button>
                                  <button
                                    type="button"
                                    className="small-outline-btn"
                                    onClick={() => {
                                      soundFX.playPop();
                                      props.onTreatIllness(ill.id, 'east');
                                    }}
                                  >
                                    Đông y ({life.age < 18 ? 'Cha mẹ lo' : formatVND(ill.treatCostEast)})
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {life.addictions.length > 0 && (
                        <div className="panel-box panel-danger">
                          <div className="panel-box-head">
                            <Flame size={18} className="text-danger" />
                            <strong>
                              Đang mắc chứng nghiện:{' '}
                              {life.addictions
                                .map((a) => (a === 'gambling' ? 'Cờ bạc' : 'Rượu bia'))
                                .join(', ')}
                            </strong>
                          </div>
                          <button
                            type="button"
                            className="small-solid-btn"
                            style={{ width: '100%' }}
                            onClick={() => {
                              soundFX.playPop();
                              props.onAttendRehab();
                            }}
                          >
                            🏥 Đăng ký Trại Cai Nghiện & Phục hồi (18 tr ₫)
                          </button>
                        </div>
                      )}

                      <div className="panel-box">
                        <div className="panel-box-head">
                          <Sparkles size={18} className="text-jade" />
                          <strong>Tu dưỡng, Võ thuật, Bằng lái & Du lịch</strong>
                        </div>
                        <div className="list-stack">
                          {life.age < 12 && (
                            <button
                              type="button"
                              className="catalog-item-btn"
                              onClick={() => {
                                soundFX.playPop();
                                props.onLifestyleActivity('child_play');
                              }}
                            >
                              <div>
                                <div className="item-title">🧸 Xếp hình sáng tạo & Vẽ tranh màu</div>
                                <div className="muted-sm">Tăng Hạnh phúc, Trí tuệ & Sức khỏe tuổi thơ</div>
                              </div>
                              <span className="pill-tag">Vui chơi</span>
                            </button>
                          )}

                          {life.age >= 8 && (
                            <>
                              <button
                                type="button"
                                className="catalog-item-btn"
                                onClick={() => {
                                  soundFX.playPop();
                                  props.onLifestyleActivity('library');
                                }}
                              >
                                <div>
                                  <div className="item-title">📚 Đọc sách tại Thư viện</div>
                                  <div className="muted-sm">Tăng Trí tuệ & Điểm số học tập</div>
                                </div>
                                <span className="pill-tag">Miễn phí</span>
                              </button>

                              <button
                                type="button"
                                className="catalog-item-btn"
                                disabled={life.martialArtsBeltIndex >= MARTIAL_ARTS_BELTS.length}
                                onClick={() => {
                                  soundFX.playPop();
                                  props.onTrainMartialArts();
                                }}
                              >
                                <div>
                                  <div className="item-title">🥋 Luyện Võ Vovinam Thăng Đai</div>
                                  <div className="muted-sm">
                                    {life.martialArtsBeltIndex >= MARTIAL_ARTS_BELTS.length
                                      ? 'Đã đạt Bạch Đai Chưởng Môn tối thượng!'
                                      : `Thi lên: ${MARTIAL_ARTS_BELTS[life.martialArtsBeltIndex].name}`}
                                  </div>
                                </div>
                                <span className="pill-tag mono-num">
                                  {life.martialArtsBeltIndex >= MARTIAL_ARTS_BELTS.length
                                    ? 'Tối đa'
                                    : life.age < 18
                                      ? 'Cha mẹ tài trợ'
                                      : formatVND(MARTIAL_ARTS_BELTS[life.martialArtsBeltIndex].cost)}
                                </span>
                              </button>
                            </>
                          )}

                          {life.age >= 12 && (
                            <>
                              <button
                                type="button"
                                className="catalog-item-btn"
                                onClick={() => {
                                  soundFX.playPop();
                                  props.onLifestyleActivity('gym');
                                }}
                              >
                                <div>
                                  <div className="item-title">🏋️ Tập Gym độ dáng</div>
                                  <div className="muted-sm">+6 Sức khỏe, +4 Nhan sắc, giảm Stress</div>
                                </div>
                                <span className="pill-tag mono-num">
                                  {life.age >= 18 ? '3,6 tr ₫' : 'Miễn phí'}
                                </span>
                              </button>

                              <button
                                type="button"
                                className="catalog-item-btn"
                                onClick={() => {
                                  soundFX.playPop();
                                  props.onLifestyleActivity('meditate');
                                }}
                              >
                                <div>
                                  <div className="item-title">🧘 Thiền định tĩnh tâm</div>
                                  <div className="muted-sm">Giảm sâu Áp lực -14</div>
                                </div>
                                <span className="pill-tag">Miễn phí</span>
                              </button>
                            </>
                          )}

                          {life.age >= 18 && (
                            <>
                              {!life.hasDriverLicense && (
                                <button
                                  type="button"
                                  className="catalog-item-btn"
                                  onClick={() => {
                                    soundFX.playPop();
                                    props.onOpenDriverTest();
                                  }}
                                >
                                  <div>
                                    <div className="item-title">🚗 Thi Sát Hạch Bằng Lái Xe</div>
                                    <div className="muted-sm">Trả lời 1 câu hỏi luật mở khóa mua Ô tô & Siêu xe</div>
                                  </div>
                                  <span className="pill-tag mono-num">1,5 tr ₫</span>
                                </button>
                              )}

                              <button
                                type="button"
                                className="catalog-item-btn"
                                onClick={() => {
                                  soundFX.playPop();
                                  props.onLifestyleActivity('vacation_dalat');
                                }}
                              >
                                <div>
                                  <div className="item-title">🌲 Du lịch Đà Lạt săn mây</div>
                                  <div className="muted-sm">+16 Hạnh phúc, xả Stress</div>
                                </div>
                                <span className="pill-tag mono-num">9,5 tr ₫</span>
                              </button>

                              <button
                                type="button"
                                className="catalog-item-btn"
                                onClick={() => {
                                  soundFX.playPop();
                                  props.onLifestyleActivity('vacation_europe');
                                }}
                              >
                                <div>
                                  <div className="item-title">✈️ Nghỉ dưỡng 5 nước Châu Âu</div>
                                  <div className="muted-sm">+28 Hạnh phúc, Áp lực về 0%</div>
                                </div>
                                <span className="pill-tag mono-num">95 tr ₫</span>
                              </button>

                              <button
                                type="button"
                                className="catalog-item-btn"
                                onClick={() => {
                                  soundFX.playPop();
                                  props.onLifestyleActivity('plastic_surgery');
                                }}
                              >
                                <div>
                                  <div className="item-title">✨ Phẫu thuật Thẩm mỹ Toàn diện</div>
                                  <div className="muted-sm">+22 Nhan sắc (14% rủi ro lỗi!)</div>
                                </div>
                                <span className="pill-tag mono-num">45 tr ₫</span>
                              </button>
                            </>
                          )}
                        </div>
                      </div>

                      <MindDietLawsuitPanel
                        life={life}
                        onAction={(act) =>
                          props.onMutateLife((s) => changeDietOrTherapy(s, act))
                        }
                      />

                      {/* INTERNATIONAL EMIGRATION */}
                      {life.age >= 18 && (
                        <div className="panel-box">
                          <div className="panel-box-head">
                            <Globe2 size={18} className="text-cobalt" />
                            <div>
                              <strong>Di Cư & Định Cư Quốc Tế</strong>
                              <div className="muted-sm">Nhân hệ số thu nhập toàn cầu (cần Visa & lý lịch sạch)</div>
                            </div>
                          </div>
                          <div className="list-stack">
                            {COUNTRIES_CATALOG.map((c) => {
                              const current = life.currentCountryId === c.id;
                              return (
                                <button
                                  key={c.id}
                                  type="button"
                                  className="catalog-item-btn"
                                  disabled={current}
                                  onClick={() => {
                                    soundFX.playPop();
                                    props.onEmigrate(c.id);
                                  }}
                                >
                                  <div>
                                    <div className="item-title">
                                      {c.flag} {c.name}
                                    </div>
                                    <div className="muted-sm">
                                      Hệ số lương: <strong>x{c.salaryMultiplier}</strong> • Sinh hoạt phí{' '}
                                      {formatVND(c.livingCostAnnual)}/năm
                                    </div>
                                  </div>
                                  <span className={`pill-tag mono-num ${current ? 'tag-done' : ''}`}>
                                    {current ? 'Đang ở' : formatVND(c.visaFee)}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      <VampireAndSalonPanel life={life} onMutateLife={props.onMutateLife} />
                    </>
                  )}

                  {/* SUB-TAB 2: FAME & SOCIAL MEDIA */}
                  {actSubTab === 'fame' && (
                    <>
                      <div className="panel-box panel-highlight">
                        <div className="panel-box-head">
                          <Sparkles size={18} className="text-gold" />
                          <div>
                            <strong>Kênh Mạng Xã Hội Cá Nhân</strong>
                            <div className="muted-sm">
                              Người theo dõi:{' '}
                              <strong className="mono-num text-jade">
                                {life.socialFollowers.toLocaleString('vi-VN')} Follow
                              </strong>{' '}
                              • Danh tiếng: <strong className="mono-num">{life.fame}%</strong>
                            </div>
                          </div>
                        </div>
                        {life.age < 13 ? (
                          <p className="muted-sm">Đủ 13 tuổi mới được tạo tài khoản Mạng xã hội!</p>
                        ) : (
                          <div className="list-stack">
                            <button
                              type="button"
                              className="catalog-item-btn"
                              onClick={() => {
                                soundFX.playPop();
                                props.onSocialBoost('viral_content');
                              }}
                            >
                              <div>
                                <div className="item-title">🎬 Sản xuất chuỗi Video bắt Trend</div>
                                <div className="muted-sm">Tăng mạnh Follow tự nhiên, Danh tiếng & tiền quảng cáo</div>
                              </div>
                              <span className="pill-tag tag-money">Đăng ngay</span>
                            </button>

                            <button
                              type="button"
                              className="catalog-item-btn"
                              onClick={() => {
                                soundFX.playPop();
                                props.onSocialBoost('buy_bots');
                              }}
                            >
                              <div>
                                <div className="item-title">🤖 Bơm tiền mua +120.000 Follow nhanh</div>
                                <div className="muted-sm">Rủi ro 28% bị nền tảng quét sạch Sub ảo!</div>
                              </div>
                              <span className="pill-tag mono-num">12 tr ₫</span>
                            </button>
                          </div>
                        )}
                      </div>

                      <div className="panel-box">
                        <div className="panel-box-head">
                          <Crown size={18} className="text-gold" />
                          <div>
                            <strong>Đặc Quyền Ngôi Sao Hạng A (Yêu cầu Danh tiếng &gt;= 35%)</strong>
                            <div className="muted-sm">Đã xuất bản: {life.booksWritten} cuốn sách</div>
                          </div>
                        </div>
                        <div className="list-stack">
                          <button
                            type="button"
                            className="catalog-item-btn"
                            disabled={life.fame < 35}
                            onClick={() => {
                              soundFX.playCash();
                              props.onFameActivity('write_book');
                            }}
                          >
                            <span>📚 Viết & Xuất bản Sách Hồi ký đời mình</span>
                            <span className="pill-tag tag-money">Nhuận bút</span>
                          </button>
                          <button
                            type="button"
                            className="catalog-item-btn"
                            disabled={life.fame < 35}
                            onClick={() => {
                              soundFX.playCash();
                              props.onFameActivity('photoshoot');
                            }}
                          >
                            <span>📸 Chụp Trang bìa Tạp chí Thời trang</span>
                            <span className="pill-tag tag-money">+55k Sub</span>
                          </button>
                          <button
                            type="button"
                            className="catalog-item-btn"
                            disabled={life.fame < 35}
                            onClick={() => {
                              soundFX.playCash();
                              props.onFameActivity('tv_show');
                            }}
                          >
                            <span>📺 Khách mời Talkshow Giờ vàng Truyền hình</span>
                            <span className="pill-tag tag-money">+12% Fame</span>
                          </button>
                          <button
                            type="button"
                            className="catalog-item-btn"
                            disabled={life.fame < 35}
                            onClick={() => {
                              soundFX.playCash();
                              props.onFameActivity('global_commercial');
                            }}
                          >
                            <span>💎 Đóng Quảng cáo Thương hiệu Quốc tế</span>
                            <span className="pill-tag tag-money">Cát-xê khủng</span>
                          </button>
                        </div>
                      </div>
                    </>
                  )}

                  {/* SUB-TAB 3: CASINO, HORSE RACING & NIGHTLIFE */}
                  {actSubTab === 'casino' && (
                    <>
                      {life.age < 18 ? (
                        <p className="empty-hint">Sòng bạc Hoàng gia, Trường đua & Phố đêm chỉ mở cửa cho khách từ 18 tuổi trở lên!</p>
                      ) : (
                        <>
                          <div className="panel-box panel-highlight">
                            <div className="panel-box-head">
                              <Sparkles size={18} className="text-gold" />
                              <strong>Sòng Bạc, Vé Số & Giải Trí Phố Đêm</strong>
                            </div>
                            <div className="list-stack">
                              <button
                                type="button"
                                className="catalog-item-btn"
                                onClick={() => {
                                  soundFX.playPop();
                                  props.onOpenBlackjack();
                                }}
                              >
                                <div>
                                  <div className="item-title">🃏 Bàn Xì Dách Blackjack 21 (Mini-game)</div>
                                  <div className="muted-sm">Đấu trí trực tiếp với Nhà cái — Xì Dách ăn x1.5!</div>
                                </div>
                                <span className="pill-tag tag-money">Vào sòng</span>
                              </button>

                              <button
                                type="button"
                                className="catalog-item-btn"
                                onClick={() => {
                                  soundFX.playCash();
                                  props.onLifestyleActivity('vietlott');
                                }}
                              >
                                <div>
                                  <div className="item-title">🎟️ Mua bao 10 tờ vé số Vietlott</div>
                                  <div className="muted-sm">Cơ hội nổ Jackpot Độc đắc 12 Tỷ Đồng!</div>
                                </div>
                                <span className="pill-tag mono-num">100k ₫</span>
                              </button>

                              <button
                                type="button"
                                className="catalog-item-btn"
                                onClick={() => {
                                  soundFX.playPop();
                                  props.onVisitNightclub();
                                }}
                              >
                                <div>
                                  <div className="item-title">🥂 Quẩy Bar / Lounge Nhạc Sống Phố Đêm</div>
                                  <div className="muted-sm">Xả Stress, cơ hội kết giao bạn mới sành điệu</div>
                                </div>
                                <span className="pill-tag mono-num">2,5 tr ₫</span>
                              </button>
                            </div>
                          </div>

                          <div className="panel-box">
                            <div className="panel-box-head">
                              <strong>🐎 Trường Đua Ngựa Quốc Tế (Vé cược 5 tr ₫)</strong>
                            </div>
                            <div className="list-stack">
                              {[
                                { idx: 0, name: 'Xích Thố Tia Chớp', odds: 'Ăn x2 (Tỉ lệ thắng cao)' },
                                { idx: 1, name: 'Phi Vân Chiến Mã', odds: 'Ăn x3 (Phong độ ổn định)' },
                                { idx: 2, name: 'Bão Đêm Thảo Nguyên', odds: 'Ăn x5 (Bứt tốc bất ngờ)' },
                                { idx: 3, name: 'Chú Ngựa Ô Kỳ Diệu', odds: 'Ăn x10 (Nổ kèo đại gia!)' },
                              ].map((h) => (
                                <button
                                  key={h.idx}
                                  type="button"
                                  className="catalog-item-btn"
                                  disabled={life.cash < 5_000_000}
                                  onClick={() => {
                                    soundFX.playPop();
                                    props.onBetHorse(5_000_000, h.idx);
                                  }}
                                >
                                  <div>
                                    <div className="item-title">🐎 {h.name}</div>
                                    <div className="muted-sm">{h.odds}</div>
                                  </div>
                                  <span className="pill-tag mono-num">Cược 5 tr</span>
                                </button>
                              ))}
                            </div>
                          </div>

                          <CasinoOwnerAndRacingPanel life={life} onMutateLife={props.onMutateLife} />
                        </>
                      )}
                    </>
                  )}

                  {/* SUB-TAB 4: CRIME & MAFIA SYNDICATE */}
                  {actSubTab === 'crime' && (
                    <>
                      {life.age < 14 ? (
                        <p className="empty-hint">Còn nhỏ tuổi hãy lo học hành ngoan ngoãn, đừng dây vào giang hồ!</p>
                      ) : (
                        <>
                          <div className="panel-box">
                            <div className="panel-box-head">
                              <ShieldAlert size={18} className="text-danger" />
                              <strong>Phi Vụ Đường Phố Độc Lập</strong>
                            </div>
                            <div className="list-stack">
                              <button
                                type="button"
                                className="catalog-item-btn"
                                onClick={() => {
                                  soundFX.playPop();
                                  props.onQuickCrime('pickpocket');
                                }}
                              >
                                <div>
                                  <div className="item-title">🕶️ Móc túi bến xe đông người</div>
                                  <div className="muted-sm">Kiếm nhanh 1,5 – 12 triệu</div>
                                </div>
                                <span className="pill-tag tag-danger">Liều nhẹ</span>
                              </button>

                              <button
                                type="button"
                                className="catalog-item-btn"
                                onClick={() => {
                                  soundFX.playPop();
                                  props.onQuickCrime('street_race');
                                }}
                              >
                                <div>
                                  <div className="item-title">🏍️ Đua xe ăn tiền đại lộ đêm (Cược 15tr)</div>
                                  <div className="muted-sm">Về nhất lãi ròng +30 triệu</div>
                                </div>
                                <span className="pill-tag tag-danger">15 tr ₫</span>
                              </button>

                              {life.age >= 18 && (
                                <button
                                  type="button"
                                  className="catalog-item-btn"
                                  onClick={() => {
                                    soundFX.playPop();
                                    props.onOpenSafeCrack();
                                  }}
                                >
                                  <div>
                                    <div className="item-title">🔐 Đột nhập Phá két sắt Biệt thự (Mini-game)</div>
                                    <div className="muted-sm">Giải mã khóa 3 số — ẵm 120 đến 380 triệu!</div>
                                  </div>
                                  <span className="pill-tag tag-danger">Phi vụ lớn</span>
                                </button>
                              )}

                              {life.age >= 18 && (
                                <button
                                  type="button"
                                  className="catalog-item-btn"
                                  onClick={() => {
                                    soundFX.playDanger();
                                    props.onMutateLife((s) =>
                                      changeDietOrTherapy(s, 'hire_hitman'),
                                    );
                                  }}
                                >
                                  <div>
                                    <div className="item-title text-danger">🗡️ Đặt Hợp đồng Sát thủ Web Ngầm</div>
                                    <div className="muted-sm">
                                      Thanh trừng đối thủ đoạt két mật tiền tỷ (38% đụng Cảnh sát chìm bóc lịch 12 năm!)
                                    </div>
                                  </div>
                                  <span className="pill-tag tag-danger mono-num">120 tr ₫</span>
                                </button>
                              )}
                            </div>
                          </div>

                          {/* MAFIA SYNDICATE */}
                          {life.age >= 18 && (
                            <div className="panel-box panel-danger">
                              <div className="panel-box-head">
                                <Flame size={18} className="text-danger" />
                                <div>
                                  <strong>🐉 Tổ Chức Ngầm: Băng Hắc Long</strong>
                                  <div className="muted-sm">
                                    {life.mafia
                                      ? `Cấp bậc: ${life.mafia.rankTitle} • Uy danh bang: ${life.mafia.standing}/100`
                                      : 'Thống lĩnh thế giới ngầm từ Đàn em lên ghế Bố Già!'}
                                  </div>
                                </div>
                              </div>

                              {!life.mafia ? (
                                <button
                                  type="button"
                                  className="catalog-item-btn"
                                  onClick={() => {
                                    soundFX.playPop();
                                    props.onJoinMafia();
                                  }}
                                >
                                  <span>🐉 Xin dâng rượu gia nhập Băng Hắc Long</span>
                                  <span className="pill-tag tag-danger">Gia nhập</span>
                                </button>
                              ) : (
                                <div className="list-stack">
                                  <button
                                    type="button"
                                    className="catalog-item-btn"
                                    onClick={() => {
                                      soundFX.playCash();
                                      props.onMafiaOp('extort');
                                    }}
                                  >
                                    <div>
                                      <div className="item-title">💼 Đi thu tiền bảo kê địa bàn</div>
                                      <div className="muted-sm">Chia phần trăm theo cấp bậc, tăng Uy danh bang</div>
                                    </div>
                                    <span className="pill-tag tag-danger">Thu họ</span>
                                  </button>

                                  <button
                                    type="button"
                                    className="catalog-item-btn"
                                    onClick={() => {
                                      soundFX.playCash();
                                      props.onMafiaOp('smuggle');
                                    }}
                                  >
                                    <div>
                                      <div className="item-title">🚢 Đánh chuyến hàng lậu cảng đêm</div>
                                      <div className="muted-sm">Lợi nhuận bạc tỷ, điểm thăng chức Ông Trùm cực cao</div>
                                    </div>
                                    <span className="pill-tag tag-danger">Phi vụ khủng</span>
                                  </button>

                                  <button
                                    type="button"
                                    className="catalog-item-btn"
                                    onClick={() => {
                                      soundFX.playDanger();
                                      props.onPoliceInformant();
                                    }}
                                  >
                                    <div>
                                      <div className="item-title">🕵️ Làm Mật thám chỉ điểm cho Cảnh sát</div>
                                      <div className="muted-sm">
                                        Thành công xóa trắng toàn bộ Án tích + thưởng 150tr (Lộ là bị thanh trừng!)
                                      </div>
                                    </div>
                                    <span className="pill-tag">Phản bang</span>
                                  </button>
                                </div>
                              )}
                            </div>
                          )}

                          <CrimeVarietyPanel life={life} onMutateLife={props.onMutateLife} />

                          <StreetHustlerAndLabPanel life={life} onMutateLife={props.onMutateLife} />
                        </>
                      )}
                    </>
                  )}
                </>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
