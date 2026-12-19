import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  Briefcase,
  Compass,
  FileText,
  Heart,
  History,
  Landmark,
  Moon,
  Plus,
  RotateCcw,
  Save,
  Sparkles,
  Sun,
  Trophy,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import { ActionDrawer, DrawerTab } from './components/ActionDrawer';
import { AvatarPortrait } from './components/AvatarPortrait';
import {
  BlackjackModal,
  ChallengesModal,
  DriverTestModal,
  GodModeModal,
  HeirloomRevealModal,
  MinesweeperModal,
  ProfileShareModal,
} from './components/ExpansionModals';
import { PrisonEscapeModal, SafeCrackModal } from './components/MinigamesModal';
import {
  CemeteryModal,
  EventChoiceModal,
  InterviewModal,
  NewLifeModal,
  PoliceModal,
  TombstoneModal,
} from './components/OverlaysModal';
import { SaveSlotsModal, TimeMachineModal } from './components/TimeAndSlotsModal';
import { AuctionHouseModal, FamilyTreeModal } from './components/V62Modals';
import {
  resolveCustomFreeTextChoice,
  rewindTimeMachine,
} from './engine/omegaEngine';
import { getActiveMacroCycle } from './engine/v62Engine';
import { AppUpdateInfo, checkForAppUpdate } from './native/updateAndPoster';
import { triggerCareerSituationNow } from './engine/scenarioGenerator';
import { COUNTRIES_CATALOG, LIFE_CHALLENGES, MARTIAL_ARTS_BELTS } from './data/expansionData';
import {
  FAMILY_WEALTH_CATALOG,
  formatVND,
  TALENT_CATALOG,
  UNIVERSITY_MAJORS,
} from './data/worldData';
import {
  adoptPet,
  applyGodModeEdit,
  attendRehabCenter,
  becomePoliceInformant,
  betHorseRace,
  boostSocialMediaAction,
  completeDriverLicenseExam,
  completeMilitaryDeployment,
  cycleBusinessMarketing,
  dischargeMilitary,
  emigrateToCountry,
  enlistMilitary,
  expandBusinessBranch,
  interactWithPet,
  joinMafiaSyndicate,
  joinSchoolClub,
  launchBusinessProduct,
  normalizeLifeState,
  performFameActivity,
  performMafiaOperation,
  refurbishHeirloom,
  searchAtticHeirloom,
  sellHeirloom,
  sellPlayerBusiness,
  setBusinessPricing,
  setPlayerWillPlan,
  settleBlackjackHand,
  startPlayerBusiness,
  startPrisonRiot,
  trainMartialArtsBelt,
  visitNightclub,
  workPrisonCarpentry,
} from './engine/expansionEngine';
import {
  advanceOneYear,
  askForRaise,
  breakUpOrDivorce,
  buildTombstoneRecord,
  buyProperty,
  buyVehicle,
  calculateNetWorth,
  commitQuickCrime,
  completeJobInterview,
  continueAsChild,
  createNewLife,
  doPartTimeGig,
  enrollUniversity,
  getLifeStatusSubtitle,
  interactWithPerson,
  performActivity,
  performPrisonAction,
  proposeAndMarry,
  refreshDateCandidates,
  replaySameLifeFromBirth,
  resolveEventChoice,
  resolvePoliceEncounter,
  resolvePrisonEscape,
  resolveSafeCrackCrime,
  retireOrQuitJob,
  sellProperty,
  sellVehicle,
  startDatingCandidate,
  studyHarder,
  togglePropertyRent,
  tradeInvestment,
  treatIllness,
  tryForBaby,
  workHarder,
} from './engine/lifeEngine';
import { soundFX } from './engine/sound';
import { registerAndroidBackButton, syncNativeStatusBar } from './native/androidBridge';
import {
  CareerTrack,
  HeirloomItem,
  LifeState,
  LogEntry,
  NewLifeConfig,
  TombstoneRecord,
} from './types/game';

const STORAGE_LIFE_KEY = 'bilife_active_life_v1';
const STORAGE_CEMETERY_KEY = 'bilife_cemetery_v1';
const STORAGE_THEME_KEY = 'bilife_theme';

function loadSavedLife(): LifeState | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_LIFE_KEY);
    if (!raw) return null;
    return normalizeLifeState(JSON.parse(raw) as LifeState);
  } catch {
    return null;
  }
}

function loadSavedCemetery(): TombstoneRecord[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_CEMETERY_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as TombstoneRecord[];
  } catch {
    return [];
  }
}

export const App: React.FC = () => {
  const [life, setLife] = useState<LifeState>(() => loadSavedLife() ?? createNewLife());
  const [cemetery, setCemetery] = useState<TombstoneRecord[]>(() => loadSavedCemetery());
  const [activeTab, setActiveTab] = useState<DrawerTab | null>(null);
  const [interviewTrack, setInterviewTrack] = useState<CareerTrack | null>(null);
  const [showNewLifeCreator, setShowNewLifeCreator] = useState<boolean>(false);
  const [showCemetery, setShowCemetery] = useState<boolean>(false);
  const [showSafeCrack, setShowSafeCrack] = useState<boolean>(false);
  const [showPrisonEscape, setShowPrisonEscape] = useState<boolean>(false);
  const [showBlackjack, setShowBlackjack] = useState<boolean>(false);
  const [showMinesweeper, setShowMinesweeper] = useState<boolean>(false);
  const [showDriverTest, setShowDriverTest] = useState<boolean>(false);
  const [revealedHeirloom, setRevealedHeirloom] = useState<HeirloomItem | null>(null);
  const [showGodMode, setShowGodMode] = useState<boolean>(false);
  const [showChallenges, setShowChallenges] = useState<boolean>(false);
  const [showProfile, setShowProfile] = useState<boolean>(false);
  const [showTimeMachine, setShowTimeMachine] = useState<boolean>(false);
  const [showSaveSlots, setShowSaveSlots] = useState<boolean>(false);
  const [showAuctionHouse, setShowAuctionHouse] = useState<boolean>(false);
  const [showFamilyTree, setShowFamilyTree] = useState<boolean>(false);
  const [updateInfo, setUpdateInfo] = useState<AppUpdateInfo | null>(null);
  const [updateDismissed, setUpdateDismissed] = useState<boolean>(false);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      return window.localStorage.getItem(STORAGE_THEME_KEY) === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });
  const [muted, setMuted] = useState<boolean>(() => soundFX.isMuted());
  const [exitBackHint, setExitBackHint] = useState<boolean>(false);
  const exitHintTimerRef = useRef<number | null>(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    void syncNativeStatusBar(theme);
    try {
      window.localStorage.setItem(STORAGE_THEME_KEY, theme);
    } catch {
      // Ignore
    }
  }, [theme]);

  useEffect(() => {
    void checkForAppUpdate().then((info) => {
      if (info) setUpdateInfo(info);
    });
  }, []);

  const diaryEndRef = useRef<HTMLDivElement | null>(null);
  const recordedDeathIdRef = useRef<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_LIFE_KEY, JSON.stringify(life));
    } catch {
      // Ignore storage quota issues
    }
  }, [life]);

  useEffect(() => {
    if (!life.alive && recordedDeathIdRef.current !== life.id) {
      recordedDeathIdRef.current = life.id;
      soundFX.playDeath();
      setActiveTab(null);
      const rec = buildTombstoneRecord(life);
      setCemetery((prev) => {
        if (prev.some((p) => p.id === rec.id)) return prev;
        const next = [rec, ...prev].slice(0, 30);
        try {
          window.localStorage.setItem(STORAGE_CEMETERY_KEY, JSON.stringify(next));
        } catch {
          // Ignore
        }
        return next;
      });
    }
  }, [life]);

  useEffect(() => {
    diaryEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [life.age, life.logs.length]);

  const handleAgeUp = useCallback(() => {
    if (!life.alive || life.activeEvent || life.pendingPolice) return;
    soundFX.playAgeUp();
    setActiveTab(null);
    setLife((prev) => advanceOneYear(prev));
  }, [life.activeEvent, life.alive, life.pendingPolice]);

  const anyOverlayOpen =
    !!activeTab ||
    showNewLifeCreator ||
    showCemetery ||
    showSafeCrack ||
    showPrisonEscape ||
    showBlackjack ||
    showMinesweeper ||
    showDriverTest ||
    !!revealedHeirloom ||
    showGodMode ||
    showChallenges ||
    showProfile ||
    showTimeMachine ||
    showSaveSlots ||
    showAuctionHouse ||
    showFamilyTree ||
    !!interviewTrack ||
    !!life.activeEvent ||
    !!life.pendingPolice;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;

      if (e.key === 'Escape') {
        if (activeTab) setActiveTab(null);
        else if (showCemetery) setShowCemetery(false);
        else if (showNewLifeCreator) setShowNewLifeCreator(false);
        else if (showGodMode) setShowGodMode(false);
        else if (showChallenges) setShowChallenges(false);
        else if (showProfile) setShowProfile(false);
        else if (showTimeMachine) setShowTimeMachine(false);
        else if (showSaveSlots) setShowSaveSlots(false);
        else if (showAuctionHouse) setShowAuctionHouse(false);
        else if (showFamilyTree) setShowFamilyTree(false);
      } else if ((e.key === ' ' || e.code === 'Space') && !anyOverlayOpen && life.alive) {
        e.preventDefault();
        handleAgeUp();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    activeTab,
    anyOverlayOpen,
    handleAgeUp,
    life.alive,
    showCemetery,
    showChallenges,
    showGodMode,
    showNewLifeCreator,
    showProfile,
    showSaveSlots,
    showTimeMachine,
    showAuctionHouse,
    showFamilyTree,
  ]);

  useEffect(() => {
    const closeTopmostOverlay = (): boolean => {
      if (activeTab) {
        setActiveTab(null);
        return true;
      }
      if (interviewTrack) {
        setInterviewTrack(null);
        return true;
      }
      if (showSafeCrack) {
        setShowSafeCrack(false);
        return true;
      }
      if (showBlackjack) {
        setShowBlackjack(false);
        return true;
      }
      if (showDriverTest) {
        setShowDriverTest(false);
        return true;
      }
      if (revealedHeirloom) {
        setRevealedHeirloom(null);
        return true;
      }
      if (showCemetery) {
        setShowCemetery(false);
        return true;
      }
      if (showNewLifeCreator) {
        setShowNewLifeCreator(false);
        return true;
      }
      if (showGodMode) {
        setShowGodMode(false);
        return true;
      }
      if (showChallenges) {
        setShowChallenges(false);
        return true;
      }
      if (showProfile) {
        setShowProfile(false);
        return true;
      }
      if (showTimeMachine) {
        setShowTimeMachine(false);
        return true;
      }
      if (showSaveSlots) {
        setShowSaveSlots(false);
        return true;
      }
      if (showAuctionHouse) {
        setShowAuctionHouse(false);
        return true;
      }
      if (showFamilyTree) {
        setShowFamilyTree(false);
        return true;
      }
      // Giữ nguyên khi đang kẹt ở popup sự kiện bắt buộc / công an / vượt ngục / rà mìn
      if (life.activeEvent || life.pendingPolice || showPrisonEscape || showMinesweeper) {
        return true;
      }
      return false;
    };

    const unregister = registerAndroidBackButton(closeTopmostOverlay, () => {
      setExitBackHint(true);
      if (exitHintTimerRef.current) {
        window.clearTimeout(exitHintTimerRef.current);
      }
      exitHintTimerRef.current = window.setTimeout(() => {
        setExitBackHint(false);
      }, 2000);
    });

    return () => {
      unregister();
      if (exitHintTimerRef.current) {
        window.clearTimeout(exitHintTimerRef.current);
      }
    };
  }, [
    activeTab,
    interviewTrack,
    life.activeEvent,
    life.pendingPolice,
    revealedHeirloom,
    showBlackjack,
    showCemetery,
    showChallenges,
    showDriverTest,
    showGodMode,
    showMinesweeper,
    showNewLifeCreator,
    showPrisonEscape,
    showProfile,
    showSafeCrack,
    showSaveSlots,
    showTimeMachine,
    showAuctionHouse,
    showFamilyTree,
  ]);

  const groupedLogs = useMemo(() => {
    const map = new Map<number, LogEntry[]>();
    for (const entry of life.logs) {
      const list = map.get(entry.age);
      if (list) list.push(entry);
      else map.set(entry.age, [entry]);
    }
    return Array.from(map.entries()).sort((a, b) => a[0] - b[0]);
  }, [life.logs]);

  const netWorth = useMemo(() => calculateNetWorth(life), [life]);
  const subtitle = useMemo(() => getLifeStatusSubtitle(life), [life]);
  const currentTombstone = useMemo(
    () => (!life.alive ? buildTombstoneRecord(life) : null),
    [life],
  );
  const currentCountry = useMemo(
    () =>
      COUNTRIES_CATALOG.find((c) => c.id === life.currentCountryId) ?? COUNTRIES_CATALOG[0],
    [life.currentCountryId],
  );

  const toggleTab = (tab: DrawerTab) => {
    soundFX.playPop();
    setActiveTab((prev) => (prev === tab ? null : tab));
  };

  const handleStartFreshLife = (cfg: NewLifeConfig) => {
    const fresh = createNewLife(cfg);
    setLife(fresh);
    setShowNewLifeCreator(false);
    setActiveTab(null);
  };

  const handleReplaySameLife = () => {
    recordedDeathIdRef.current = null;
    setLife((prev) => replaySameLifeFromBirth(prev));
    setActiveTab(null);
    setShowNewLifeCreator(false);
  };

  const activeMacro = useMemo(() => getActiveMacroCycle(life), [life]);

  const handleSearchAttic = () => {
    const { nextState, found } = searchAtticHeirloom(life);
    setLife(nextState);
    if (found) {
      setActiveTab(null);
      setRevealedHeirloom(found);
    }
  };

  const statColorClass = (v: number) =>
    v > 50 ? 'bar-good' : v >= 25 ? 'bar-warn' : 'bar-low';

  const careerNeedsAttention =
    life.alive &&
    !life.inPrison &&
    life.age >= 18 &&
    !life.job &&
    !life.business &&
    !life.military &&
    !life.royalty &&
    !life.politics &&
    !life.proAthlete &&
    !life.specialCareer &&
    !life.isRetired &&
    life.education !== 'university_enrolled';

  return (
    <div className="app-shell">
      {/* ======================== MAIN MOBILE-FIRST STAGE ======================== */}
      <main className="device-stage">
        {/* ICONIC BITLIFE GLOSSY CRIMSON BRAND BANNER */}
        <div className="bitlife-brand-bar">
          <div className="bitlife-logo-group">
            <span className="bitlife-wordmark">BILIFE</span>
            <span className="bitlife-vn-pill">VN</span>
          </div>

          <div className="bitlife-top-pills">
            <button
              type="button"
              className="bl-top-pill bl-pill-vip"
              title="Cỗ Máy Thời Gian (Tua ngược tuổi)"
              onClick={() => {
                soundFX.playPop();
                setShowTimeMachine(true);
              }}
            >
              <History size={13} />
              <span>Tua{(life.historySnapshots?.length ?? 0) > 0 ? ` (${life.historySnapshots.length})` : ''}</span>
            </button>

            {life.alive && (
              <button
                type="button"
                className="bl-top-pill bl-pill-vip"
                title="Chế Độ Thần Thánh (God Mode)"
                onClick={() => {
                  soundFX.playPop();
                  setShowGodMode(true);
                }}
              >
                <Zap size={13} />
                <span>GOD</span>
              </button>
            )}

            <button
              type="button"
              className="bl-top-pill"
              title="Lưu / Tải 5 Kiếp Người Song Song"
              onClick={() => {
                soundFX.playPop();
                setShowSaveSlots(true);
              }}
            >
              <Save size={13} />
              <span>Lưu</span>
            </button>

            <button
              type="button"
              className="bl-top-pill bl-pill-icon"
              title={theme === 'dark' ? 'Chuyển Giao diện Sáng' : 'Chuyển Giao diện Đêm'}
              aria-label="Đổi giao diện Sáng / Tối"
              onClick={() => {
                soundFX.playPop();
                setTheme((t) => (t === 'dark' ? 'light' : 'dark'));
              }}
            >
              {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
            </button>

            <button
              type="button"
              className="bl-top-pill bl-pill-icon"
              title="Bảng Vàng Thử Thách"
              aria-label="Bảng Vàng Thử Thách"
              onClick={() => {
                soundFX.playPop();
                setShowChallenges(true);
              }}
            >
              <Trophy size={14} />
            </button>

            <button
              type="button"
              className="bl-top-pill bl-pill-icon"
              title="Gia phả & Nghĩa trang"
              aria-label="Gia phả & Nghĩa trang"
              onClick={() => {
                soundFX.playPop();
                setShowCemetery(true);
              }}
            >
              <Award size={14} />
            </button>

            <button
              type="button"
              className="bl-top-pill bl-pill-icon"
              title={muted ? 'Bật âm thanh' : 'Tắt âm thanh'}
              aria-label={muted ? 'Bật âm thanh' : 'Tắt âm thanh'}
              onClick={() => setMuted(soundFX.toggleMute())}
            >
              {muted ? <VolumeX size={14} /> : <Volume2 size={14} />}
            </button>

            <button
              type="button"
              className="bl-top-pill bl-pill-icon"
              title="Đầu thai cuộc đời mới"
              aria-label="Đầu thai cuộc đời mới"
              onClick={() => {
                soundFX.playPop();
                setShowNewLifeCreator(true);
              }}
            >
              <RotateCcw size={14} />
            </button>
          </div>
        </div>

        {/* IN-APP APK AUTO-UPDATE BANNER (ONLY WHEN NEWER GITHUB RELEASE EXISTS) */}
        {updateInfo && !updateDismissed && (
          <div className="update-apk-banner">
            <a
              href={updateInfo.apkDownloadUrl}
              target="_blank"
              rel="noreferrer"
              className="update-apk-link"
            >
              🚀 Đã có BiLife VN v{updateInfo.latestVersion} mới! Bấm tải APK cập nhật ngay →
            </a>
            <button
              type="button"
              className="update-apk-close"
              onClick={() => setUpdateDismissed(true)}
              aria-label="Ẩn thông báo cập nhật"
            >
              ×
            </button>
          </div>
        )}

        {/* CHARACTER PROFILE STRIP BELOW RED BANNER */}
        <header className="identity-header">
          <div className="header-top-row">
            <div className="identity-left">
              <button
                type="button"
                className="avatar-tap-btn"
                title="Xem Sổ Hộ Khẩu & Chia sẻ bạn bè"
                onClick={() => {
                  soundFX.playPop();
                  setShowProfile(true);
                }}
              >
                <AvatarPortrait
                  age={life.age}
                  gender={life.gender}
                  happiness={life.happiness}
                  health={life.health}
                  inPrison={life.inPrison}
                  fame={life.fame}
                  alive={life.alive}
                  size={50}
                />
              </button>
              <div className="identity-meta">
                <div className="name-row">
                  <span className="flag-inline">{currentCountry.flag}</span>
                  <h1 className="char-name">{life.fullName}</h1>
                  {life.vampire?.isVampire && <span className="vamp-mini-badge">🦇 Bất tử</span>}
                </div>
                <div className="char-subtitle">{subtitle}</div>
                <div className="char-origin">
                  {life.currentCountryId === 'vn' ? life.hometown : currentCountry.name} • Đời{' '}
                  {life.generation}
                  {life.fame > 0 && ` • 🌟 ${life.fame}%`}
                </div>
              </div>
            </div>

            <div className="identity-right">
              <div className={`cash-readout mono-num ${life.cash < 0 ? 'cash-debt' : ''}`}>
                {formatVND(life.cash)}
              </div>
              <div className="cash-caption">Số dư Ngân hàng</div>
            </div>
          </div>

          <div className="profile-quick-actions">
            {life.alive && life.age >= 6 && (
              <button
                type="button"
                className="mini-profile-pill mini-pill-crimson"
                title="Mở ngay một Tình huống Nghề nghiệp / Thương trường"
                onClick={() => {
                  soundFX.playSuccess();
                  setActiveTab(null);
                  setLife((s) => triggerCareerSituationNow(s));
                }}
              >
                <span>🎭 Tình huống Nghề</span>
              </button>
            )}
            <span
              className={`macro-ticker-pill macro-${activeMacro.tone}`}
              title={`${activeMacro.name}: ${activeMacro.description}`}
            >
              {activeMacro.emoji} {activeMacro.shortTag} ({activeMacro.yearsLeft}n)
            </span>
            {(life.pendingStoryArcs?.length ?? 0) > 0 && (
              <span
                className="macro-ticker-pill macro-butterfly"
                title="Số chuỗi Hiệu ứng Cánh Bướm đang ấp ủ sẽ kích hoạt sau vài năm nữa"
              >
                🦋 {life.pendingStoryArcs?.length} mầm nhân quả
              </span>
            )}
            {life.alive && life.age >= 18 && !life.inPrison && (
              <button
                type="button"
                className="mini-profile-pill mini-pill-gold"
                onClick={() => {
                  soundFX.playPop();
                  setActiveTab(null);
                  setShowAuctionHouse(true);
                }}
              >
                <span>🔨 Đấu Giá</span>
              </button>
            )}
            <button
              type="button"
              className="mini-profile-pill mini-pill-blue"
              onClick={() => {
                soundFX.playPop();
                setActiveTab(null);
                setShowFamilyTree(true);
              }}
            >
              <span>🌳 Gia Phả</span>
            </button>
            <button
              type="button"
              className="mini-profile-pill mini-pill-blue"
              onClick={() => {
                soundFX.playPop();
                setShowProfile(true);
              }}
            >
              <FileText size={11} />
              <span>Hồ sơ & Khoe</span>
            </button>
            {!life.atticSearchedThisYear && !life.inPrison && life.alive && (
              <button
                type="button"
                className="mini-profile-pill mini-pill-gold"
                onClick={() => {
                  soundFX.playSuccess();
                  handleSearchAttic();
                }}
              >
                <Sparkles size={11} />
                <span>Lục Gác xép</span>
              </button>
            )}
          </div>
        </header>

        {/* LIFE DIARY TIMELINE */}
        <section className="diary-scroller" aria-label="Nhật ký cuộc đời">
          {groupedLogs.map(([ageNum, entries]) => {
            const isCurrentAge = ageNum === life.age;
            return (
              <article
                key={ageNum}
                className={`age-chapter ${isCurrentAge ? 'chapter-latest' : ''}`}
              >
                <div className="age-divider">
                  <span className="age-marker mono-num">Tuổi: {ageNum} năm</span>
                  <span className="age-rule" />
                </div>
                <ul className="chapter-entries">
                  {entries.map((entry) => (
                    <li key={entry.id} className={`log-line cat-${entry.category}`}>
                      {entry.badge && <span className="log-badge">{entry.badge}</span>}
                      <span>{entry.text}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
          <div ref={diaryEndRef} style={{ height: 8 }} />
        </section>

        {/* OUTCOME FEEDBACK STRIP */}
        {life.lastOutcomeToast && (
          <div className={`outcome-toast toast-${life.lastOutcomeToast.tone}`}>
            <div className="toast-text">
              <strong>{life.lastOutcomeToast.title}:</strong> {life.lastOutcomeToast.text}
            </div>
            <button
              type="button"
              className="toast-dismiss"
              onClick={() => setLife({ ...life, lastOutcomeToast: null })}
              aria-label="Ẩn thông báo"
            >
              ×
            </button>
          </div>
        )}

        {/* BITLIFE ICONIC 4 HORIZONTAL ATTRIBUTE BARS */}
        <section className="vitals-deck" aria-label="Chỉ số bản thân">
          {(life.illnesses.length > 0 ||
            life.addictions.length > 0 ||
            life.stress >= 75 ||
            life.inPrison ||
            (life.vampire?.isVampire && life.vampire.bloodThirst >= 70)) && (
            <div className="warning-pills-row">
              {life.inPrison && (
                <span className="status-pill pill-danger">
                  🔒 Bóc lịch ({life.prisonYearsLeft} năm)
                </span>
              )}
              {life.vampire?.isVampire && life.vampire.bloodThirst >= 70 && (
                <span className="status-pill pill-danger">
                  🦇 Khát máu ({life.vampire.bloodThirst}%)
                </span>
              )}
              {life.illnesses.map((ill) => (
                <span key={ill.id} className="status-pill pill-danger">
                  🩺 {ill.name}
                </span>
              ))}
              {life.addictions.map((ad) => (
                <span key={ad} className="status-pill pill-danger">
                  ⚠️ Nghiện {ad === 'gambling' ? 'Cờ bạc' : 'Rượu bia'}
                </span>
              ))}
              {life.stress >= 75 && (
                <span className="status-pill pill-warn">
                  🔥 Áp lực cao ({life.stress}%)
                </span>
              )}
            </div>
          )}

          <div className="bitlife-bars-stack">
            <div className="bl-stat-row">
              <span className="bl-stat-name">Hạnh phúc 😀</span>
              <div className="bl-stat-track">
                <div
                  className={`bl-stat-fill ${statColorClass(life.happiness)}`}
                  style={{ width: `${life.happiness}%` }}
                />
              </div>
              <strong className="bl-stat-pct mono-num">{life.happiness}%</strong>
            </div>

            <div className="bl-stat-row">
              <span className="bl-stat-name">Sức khỏe ❤️</span>
              <div className="bl-stat-track">
                <div
                  className={`bl-stat-fill ${statColorClass(life.health)}`}
                  style={{ width: `${life.health}%` }}
                />
              </div>
              <strong className="bl-stat-pct mono-num">{life.health}%</strong>
            </div>

            <div className="bl-stat-row">
              <span className="bl-stat-name">Trí tuệ 💡</span>
              <div className="bl-stat-track">
                <div
                  className={`bl-stat-fill ${statColorClass(life.smarts)}`}
                  style={{ width: `${life.smarts}%` }}
                />
              </div>
              <strong className="bl-stat-pct mono-num">{life.smarts}%</strong>
            </div>

            <div className="bl-stat-row">
              <span className="bl-stat-name">Nhan sắc ⭐</span>
              <div className="bl-stat-track">
                <div
                  className={`bl-stat-fill ${statColorClass(life.looks)}`}
                  style={{ width: `${life.looks}%` }}
                />
              </div>
              <strong className="bl-stat-pct mono-num">{life.looks}%</strong>
            </div>
          </div>
        </section>

        {/* BITLIFE DEEP NAVY DOCK WITH GIANT PROTRUDING CIRCULAR GREEN + TUỔI ORB */}
        <nav className="bottom-dock bitlife-navy-dock" aria-label="Thanh điều khiển chính">
          <button
            type="button"
            className={`dock-tab ${activeTab === 'career' ? 'tab-active' : ''}`}
            onClick={() => toggleTab('career')}
            disabled={!life.alive}
          >
            <div className="dock-icon-wrap">
              <Briefcase size={20} />
              {careerNeedsAttention && <span className="notif-dot" />}
            </div>
            <span>Sự nghiệp</span>
          </button>

          <button
            type="button"
            className={`dock-tab ${activeTab === 'assets' ? 'tab-active' : ''}`}
            onClick={() => toggleTab('assets')}
            disabled={!life.alive}
          >
            <div className="dock-icon-wrap">
              <Landmark size={20} />
              {!life.atticSearchedThisYear && !life.inPrison && (
                <span className="notif-dot" />
              )}
            </div>
            <span>Tài sản</span>
          </button>

          <div className="age-orb-slot">
            <button
              type="button"
              className="bitlife-age-orb"
              onClick={handleAgeUp}
              disabled={!life.alive || !!life.activeEvent || !!life.pendingPolice}
              aria-label="Tăng thêm 1 tuổi"
            >
              <Plus size={28} strokeWidth={3.4} />
              <span className="orb-label">Tuổi</span>
            </button>
          </div>

          <button
            type="button"
            className={`dock-tab ${activeTab === 'relations' ? 'tab-active' : ''}`}
            onClick={() => toggleTab('relations')}
            disabled={!life.alive}
          >
            <div className="dock-icon-wrap">
              <Heart size={20} />
            </div>
            <span>Quan hệ</span>
          </button>

          <button
            type="button"
            className={`dock-tab ${activeTab === 'activities' ? 'tab-active' : ''}`}
            onClick={() => toggleTab('activities')}
            disabled={!life.alive}
          >
            <div className="dock-icon-wrap">
              <Compass size={20} />
              {(life.illnesses.length > 0 || life.addictions.length > 0) && (
                <span className="notif-dot dot-danger" />
              )}
            </div>
            <span>Hoạt động</span>
          </button>
        </nav>

        {/* SLIDE-UP ACTION DRAWER */}
        {activeTab && life.alive && (
          <ActionDrawer
            tab={activeTab}
            life={life}
            onClose={() => setActiveTab(null)}
            onStudyHarder={() => setLife((s) => studyHarder(s))}
            onJoinClub={(cid) => setLife((s) => joinSchoolClub(s, cid))}
            onEnrollUniversity={(maj) => {
              setLife((s) => enrollUniversity(s, maj));
              setActiveTab(null);
            }}
            onStartInterview={(track) => {
              setActiveTab(null);
              setInterviewTrack(track);
            }}
            onWorkHarder={() => setLife((s) => workHarder(s))}
            onAskRaise={() => setLife((s) => askForRaise(s))}
            onRetireOrQuit={() => setLife((s) => retireOrQuitJob(s))}
            onPartTimeGig={(gid) => setLife((s) => doPartTimeGig(s, gid))}
            onStartBusiness={(indId, name) =>
              setLife((s) => startPlayerBusiness(s, indId, name))
            }
            onSetBusinessPricing={(pr) => setLife((s) => setBusinessPricing(s, pr))}
            onCycleBusinessMarketing={() => setLife((s) => cycleBusinessMarketing(s))}
            onExpandBusiness={() => setLife((s) => expandBusinessBranch(s))}
            onLaunchProduct={() => setLife((s) => launchBusinessProduct(s))}
            onSellBusiness={() => setLife((s) => sellPlayerBusiness(s))}
            onEnlistMilitary={(br) => setLife((s) => enlistMilitary(s, br))}
            onOpenMinesweeper={() => {
              setActiveTab(null);
              setShowMinesweeper(true);
            }}
            onDischargeMilitary={() => setLife((s) => dischargeMilitary(s))}
            onInteractPerson={(pid, act) => setLife((s) => interactWithPerson(s, pid, act))}
            onRefreshDates={() => setLife((s) => refreshDateCandidates(s))}
            onDateCandidate={(cid) => setLife((s) => startDatingCandidate(s, cid))}
            onProposeMarry={() => setLife((s) => proposeAndMarry(s))}
            onTryBaby={() => setLife((s) => tryForBaby(s))}
            onBreakUp={() => setLife((s) => breakUpOrDivorce(s))}
            onAdoptPet={(cid) => setLife((s) => adoptPet(s, cid))}
            onInteractPet={(uid, act) => setLife((s) => interactWithPet(s, uid, act))}
            onBuyProperty={(cid) => setLife((s) => buyProperty(s, cid))}
            onToggleRent={(uid) => setLife((s) => togglePropertyRent(s, uid))}
            onSellProperty={(uid) => setLife((s) => sellProperty(s, uid))}
            onBuyVehicle={(cid) => setLife((s) => buyVehicle(s, cid))}
            onSellVehicle={(uid) => setLife((s) => sellVehicle(s, uid))}
            onTradeInvestment={(aid, act, u) => setLife((s) => tradeInvestment(s, aid, act, u))}
            onSearchAttic={handleSearchAttic}
            onRefurbishHeirloom={(uid) => setLife((s) => refurbishHeirloom(s, uid))}
            onSellHeirloom={(uid) => setLife((s) => sellHeirloom(s, uid))}
            onSetWillPlan={(plan) => setLife((s) => setPlayerWillPlan(s, plan))}
            onTreatIllness={(iid, m) => setLife((s) => treatIllness(s, iid, m))}
            onAttendRehab={() => setLife((s) => attendRehabCenter(s))}
            onLifestyleActivity={(act) => setLife((s) => performActivity(s, act))}
            onTrainMartialArts={() => setLife((s) => trainMartialArtsBelt(s))}
            onOpenDriverTest={() => {
              setActiveTab(null);
              setShowDriverTest(true);
            }}
            onEmigrate={(cid) => setLife((s) => emigrateToCountry(s, cid))}
            onFameActivity={(perk) => setLife((s) => performFameActivity(s, perk))}
            onSocialBoost={(mode) => setLife((s) => boostSocialMediaAction(s, mode))}
            onOpenBlackjack={() => {
              setActiveTab(null);
              setShowBlackjack(true);
            }}
            onBetHorse={(bet, hIdx) => setLife((s) => betHorseRace(s, bet, hIdx))}
            onVisitNightclub={() => setLife((s) => visitNightclub(s))}
            onQuickCrime={(type) => setLife((s) => commitQuickCrime(s, type))}
            onOpenSafeCrack={() => {
              setActiveTab(null);
              setShowSafeCrack(true);
            }}
            onJoinMafia={() => setLife((s) => joinMafiaSyndicate(s))}
            onMafiaOp={(op) => setLife((s) => performMafiaOperation(s, op))}
            onPoliceInformant={() => setLife((s) => becomePoliceInformant(s))}
            onPrisonAction={(act) => setLife((s) => performPrisonAction(s, act))}
            onPrisonJob={() => setLife((s) => workPrisonCarpentry(s))}
            onPrisonRiot={() => setLife((s) => startPrisonRiot(s))}
            onOpenPrisonEscape={() => {
              setActiveTab(null);
              setShowPrisonEscape(true);
            }}
            onOpenAuctionHouse={() => {
              setActiveTab(null);
              setShowAuctionHouse(true);
            }}
            onOpenFamilyTree={() => {
              setActiveTab(null);
              setShowFamilyTree(true);
            }}
            onMutateLife={(updater) => setLife((prev) => updater(prev))}
          />
        )}
        {/* ANDROID NATIVE BACK-TO-EXIT FLOATING TOAST */}
        {exitBackHint && (
          <div className="android-exit-toast" role="status" aria-live="polite">
            Nhấn nút Quay lại lần nữa để thoát BiLife VN
          </div>
        )}
      </main>

      {/* ======================== DESKTOP DYNASTY LEDGER SIDEBAR ======================== */}
      <aside className="desktop-ledger" aria-label="Hồ sơ gia tộc">
        <div className="ledger-brand">
          <span className="brand-seal bitlife-seal-red">B</span>
          <div>
            <h2>BiLife VN v6.2 APK</h2>
            <p className="muted-sm">Mô Phỏng Trọn Vẹn Kiếp Người Việt Nam</p>
          </div>
        </div>

        <div className="ledger-card">
          <h3>{life.dynastyName}</h3>
          <div className="ledger-kv">
            <span>Thế hệ • Quốc gia</span>
            <strong>
              Đời {life.generation} • {currentCountry.flag} {currentCountry.name}
            </strong>
          </div>
          <div className="ledger-kv">
            <span>Xuất thân</span>
            <strong>{FAMILY_WEALTH_CATALOG[life.familyWealth].name}</strong>
          </div>
          <div className="ledger-kv">
            <span>Thiên phú</span>
            <strong>
              {TALENT_CATALOG[life.talent].emoji} {TALENT_CATALOG[life.talent].name}
            </strong>
          </div>
          <div className="ledger-kv">
            <span>Tổng tài sản ròng</span>
            <strong className="mono-num text-jade">{formatVND(netWorth)}</strong>
          </div>
          <div className="ledger-kv">
            <span>Sổ đỏ • Kỷ vật Gia bảo</span>
            <strong className="mono-num">
              {life.properties.length} BĐS • {life.heirlooms.length} Cổ vật
            </strong>
          </div>
          <div className="ledger-kv">
            <span>Thú cưng • Followers</span>
            <strong className="mono-num">
              {life.pets.length} bé • {life.socialFollowers.toLocaleString('vi-VN')}
            </strong>
          </div>
          <div className="ledger-kv">
            <span>Võ thuật • Bằng lái</span>
            <strong>
              {life.martialArtsBeltIndex > 0
                ? MARTIAL_ARTS_BELTS[life.martialArtsBeltIndex - 1].name.split(' ').slice(0, 3).join(' ')
                : 'Chưa học võ'}{' '}
              • {life.hasDriverLicense ? '🚗 Có bằng' : 'Chưa có'}
            </strong>
          </div>
          <div className="ledger-kv">
            <span>Bằng Đại học</span>
            <strong>
              {life.degrees.length > 0
                ? life.degrees.map((d) => UNIVERSITY_MAJORS[d].name).join(', ')
                : 'Chưa có'}
            </strong>
          </div>
          <div className="ledger-kv">
            <span>Cúp Thử Thách</span>
            <strong className="mono-num text-cobalt">
              🏆 {life.completedChallengeIds.length}/{LIFE_CHALLENGES.length} Cúp
            </strong>
          </div>
        </div>

        {!life.atticSearchedThisYear && !life.inPrison && life.alive && (
          <button
            type="button"
            className="attic-quick-banner"
            onClick={() => {
              soundFX.playSuccess();
              handleSearchAttic();
            }}
          >
            <span>🔦 Gác Xép năm nay có đồ cổ chưa lục!</span>
            <strong>Mở ngay</strong>
          </button>
        )}

        <div className="ledger-card">
          <h3>Phím tắt thao tác nhanh</h3>
          <ul className="shortcut-list">
            <li>
              <kbd>Space</kbd> <span>Qua năm mới (+1 Tuổi)</span>
            </li>
            <li>
              <kbd>1</kbd> – <kbd>3</kbd> <span>Chọn nhanh quyết định sự kiện</span>
            </li>
            <li>
              <kbd>↑ ↓ ← →</kbd> <span>Di chuyển khi Vượt ngục</span>
            </li>
            <li>
              <kbd>Esc</kbd> <span>Đóng bảng / ngăn kéo</span>
            </li>
          </ul>
        </div>
      </aside>

      {/* ======================== MODAL OVERLAYS ======================== */}
      {life.activeEvent && life.alive && (
        <EventChoiceModal
          age={life.age}
          event={life.activeEvent}
          cash={life.cash}
          onChoose={(cid) => setLife((s) => resolveEventChoice(s, cid))}
          onCustomChoice={(txt) => setLife((s) => resolveCustomFreeTextChoice(s, txt))}
        />
      )}

      {showTimeMachine && (
        <TimeMachineModal
          life={life}
          onRewind={(yrs) => {
            recordedDeathIdRef.current = null;
            setLife((s) => rewindTimeMachine(s, yrs));
          }}
          onClose={() => setShowTimeMachine(false)}
        />
      )}

      {showSaveSlots && (
        <SaveSlotsModal
          life={life}
          onLoadLife={(loaded) => {
            recordedDeathIdRef.current = null;
            setLife(loaded);
          }}
          onClose={() => setShowSaveSlots(false)}
        />
      )}

      {life.pendingPolice && life.alive && (
        <PoliceModal
          encounter={life.pendingPolice}
          cash={life.cash}
          onResolve={(strat) => setLife((s) => resolvePoliceEncounter(s, strat))}
        />
      )}

      {interviewTrack && (
        <InterviewModal
          track={interviewTrack}
          onClose={() => setInterviewTrack(null)}
          onAnswer={(passed) => {
            const picked = interviewTrack;
            setInterviewTrack(null);
            setLife((s) => completeJobInterview(s, picked.id, passed));
          }}
        />
      )}

      {showSafeCrack && (
        <SafeCrackModal
          onCancel={() => setShowSafeCrack(false)}
          onComplete={(cracked) => {
            setShowSafeCrack(false);
            setLife((s) => resolveSafeCrackCrime(s, cracked));
          }}
        />
      )}

      {showPrisonEscape && (
        <PrisonEscapeModal
          onComplete={(escaped) => {
            setShowPrisonEscape(false);
            setLife((s) => resolvePrisonEscape(s, escaped));
          }}
        />
      )}

      {showBlackjack && (
        <BlackjackModal
          cash={life.cash}
          onClose={() => setShowBlackjack(false)}
          onSettleHand={(bet, netDelta, summary) =>
            setLife((s) => settleBlackjackHand(s, bet, netDelta, summary))
          }
        />
      )}

      {showMinesweeper && life.military && (
        <MinesweeperModal
          branchName={life.military.branchName}
          onComplete={(succeeded) => {
            setShowMinesweeper(false);
            setLife((s) => completeMilitaryDeployment(s, succeeded));
          }}
        />
      )}

      {showDriverTest && (
        <DriverTestModal
          onClose={() => setShowDriverTest(false)}
          onResult={(passed) => {
            setShowDriverTest(false);
            setLife((s) => completeDriverLicenseExam(s, passed));
          }}
        />
      )}

      {revealedHeirloom && (
        <HeirloomRevealModal
          heirloom={revealedHeirloom}
          onKeep={() => setRevealedHeirloom(null)}
          onSellNow={(uid) => {
            setRevealedHeirloom(null);
            setLife((s) => sellHeirloom(s, uid));
          }}
        />
      )}

      {showGodMode && (
        <GodModeModal
          life={life}
          onClose={() => setShowGodMode(false)}
          onApply={(patch) => {
            setShowGodMode(false);
            setLife((s) => applyGodModeEdit(s, patch));
          }}
        />
      )}

      {showChallenges && (
        <ChallengesModal
          life={life}
          completedIds={life.completedChallengeIds}
          onClose={() => setShowChallenges(false)}
        />
      )}

      {showAuctionHouse && (
        <AuctionHouseModal
          life={life}
          onMutateLife={(updater) => setLife((prev) => updater(prev))}
          onClose={() => setShowAuctionHouse(false)}
        />
      )}

      {showFamilyTree && (
        <FamilyTreeModal
          life={life}
          onMutateLife={(updater) => setLife((prev) => updater(prev))}
          onClose={() => setShowFamilyTree(false)}
        />
      )}

      {showProfile && (
        <ProfileShareModal
          life={life}
          subtitle={subtitle}
          onSearchAttic={handleSearchAttic}
          onReplaySameLife={handleReplaySameLife}
          onClose={() => setShowProfile(false)}
        />
      )}

      {showNewLifeCreator && (
        <NewLifeModal
          onStartLife={handleStartFreshLife}
          onCancel={() => setShowNewLifeCreator(false)}
        />
      )}

      {showCemetery && (
        <CemeteryModal cemetery={cemetery} onClose={() => setShowCemetery(false)} />
      )}

      {!life.alive && currentTombstone && !showNewLifeCreator && (
        <TombstoneModal
          life={life}
          record={currentTombstone}
          cemetery={cemetery}
          onContinueChild={(childId) => {
            recordedDeathIdRef.current = null;
            const nextGen = continueAsChild(life, childId);
            if (nextGen) setLife(nextGen);
          }}
          onStartFresh={() => setShowNewLifeCreator(true)}
          onReplaySameLife={handleReplaySameLife}
          onRewindFromDeath={() => {
            recordedDeathIdRef.current = null;
            setLife((s) => rewindTimeMachine(s, 1));
          }}
        />
      )}
    </div>
  );
};
