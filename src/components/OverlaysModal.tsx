import React, { useEffect, useState } from 'react';
import {
  Award,
  Dices,
  Gavel,
  RefreshCw,
  Share2,
  Skull,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { shareLifeSummary } from './ExpansionModals';
import {
  FAMILY_WEALTH_CATALOG,
  formatVND,
  generateVietnameseName,
  RIBBON_CATALOG,
  TALENT_CATALOG,
  VIETNAM_CITIES,
} from '../data/worldData';
import { generateRandomNewLifeConfig } from '../engine/lifeEngine';
import { soundFX } from '../engine/sound';
import { exportLifePosterPng } from '../native/updateAndPoster';
import {
  CareerTrack,
  FamilyWealthId,
  Gender,
  LifeEvent,
  LifeState,
  LogCategory,
  NewLifeConfig,
  PendingPoliceEncounter,
  Person,
  TalentId,
  TombstoneRecord,
} from '../types/game';

function categoryStampMeta(cat: LogCategory): { label: string; cls: string } {
  switch (cat) {
    case 'career':
    case 'money':
      return { label: 'Sự nghiệp & Tiền bạc', cls: 'stamp-jade' };
    case 'love':
    case 'family':
    case 'birth':
      return { label: 'Gia đình & Tình cảm', cls: 'stamp-rose' };
    case 'crime':
    case 'health':
    case 'death':
      return { label: 'Biến cố & Rủi ro', cls: 'stamp-crime' };
    case 'fame':
      return { label: 'Hào quang Danh vọng', cls: 'stamp-gold' };
    default:
      return { label: 'Bước ngoặt cuộc đời', cls: 'stamp-cobalt' };
  }
}

// ======================== 1. YEARLY EVENT CHOICE MODAL ========================

interface EventChoiceModalProps {
  age: number;
  event: LifeEvent;
  cash: number;
  onChoose: (choiceId: string) => void;
  onCustomChoice?: (customText: string) => void;
}

export const EventChoiceModal: React.FC<EventChoiceModalProps> = ({
  age,
  event,
  cash,
  onChoose,
  onCustomChoice,
}) => {
  const stamp = categoryStampMeta(event.category);
  const [showCustomInput, setShowCustomInput] = useState(false);
  const [customText, setCustomText] = useState('');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (document.activeElement?.tagName === 'INPUT') return;
      const num = Number(e.key);
      if (num >= 1 && num <= event.choices.length) {
        const picked = event.choices[num - 1];
        if (!picked.costCash || cash >= picked.costCash) {
          e.preventDefault();
          onChoose(picked.id);
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [cash, event.choices, onChoose]);

  const handleSubmitCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customText.trim() || !onCustomChoice) return;
    soundFX.playSuccess();
    onCustomChoice(customText.trim());
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="ev-title">
      <div className="modal-card bitlife-event-card">
        <div
          className={`modal-stamp bitlife-event-ribbon ${stamp.cls}`}
          style={{ justifyContent: 'space-between' }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
            <span className="stamp-dot" />
            <span>
              {age} tuổi • {event.contextBadge ?? stamp.label}
            </span>
          </span>
          {event.queueStepLabel && (
            <span
              style={{
                fontSize: '0.68rem',
                padding: '2px 8px',
                borderRadius: 999,
                background: 'rgba(0,0,0,0.25)',
              }}
            >
              {event.queueStepLabel}
            </span>
          )}
        </div>

        <div className="modal-body">
          <h2 id="ev-title" className="event-modal-title">
            {event.title}
          </h2>
          <p className="event-modal-prompt">{event.prompt}</p>

          <div className="choice-stack">
            {event.choices.map((ch, idx) => {
              const cantAfford = ch.costCash !== undefined && cash < ch.costCash;
              return (
                <button
                  key={ch.id}
                  type="button"
                  className="choice-btn"
                  disabled={cantAfford}
                  onClick={() => {
                    soundFX.playPop();
                    onChoose(ch.id);
                  }}
                >
                  <span className="choice-index mono-num">{idx + 1}</span>
                  <span className="choice-label-wrap">
                    <span className="choice-label">{ch.label}</span>
                    {ch.costCash !== undefined && (
                      <span className={`choice-cost mono-num ${cantAfford ? 'cost-short' : ''}`}>
                        {cantAfford
                          ? `Thiếu tiền (${formatVND(ch.costCash)})`
                          : `Chi phí: ${formatVND(ch.costCash)}`}
                      </span>
                    )}
                  </span>
                </button>
              );
            })}

            {onCustomChoice && (
              <div className="custom-choice-box">
                {!showCustomInput ? (
                  <button
                    type="button"
                    className="choice-btn choice-btn-custom"
                    onClick={() => {
                      soundFX.playPop();
                      setShowCustomInput(true);
                    }}
                  >
                    <span className="choice-index">✍️</span>
                    <span className="choice-label-wrap">
                      <span className="choice-label">Tự biên kịch hành động theo ý bạn...</span>
                      <span className="choice-cost">Đặc quyền Omega v4.0 • Vượt giới hạn lựa chọn</span>
                    </span>
                  </button>
                ) : (
                  <form className="custom-choice-form" onSubmit={handleSubmitCustom}>
                    <input
                      type="text"
                      className="text-input"
                      placeholder="VD: Đàm phán chia đôi lợi nhuận, hoặc báo công an..."
                      value={customText}
                      onChange={(e) => setCustomText(e.target.value)}
                      maxLength={120}
                      autoFocus
                    />
                    <div className="btn-row-two" style={{ marginTop: 8 }}>
                      <button
                        type="button"
                        className="small-outline-btn"
                        onClick={() => setShowCustomInput(false)}
                      >
                        Hủy
                      </button>
                      <button
                        type="submit"
                        className="small-solid-btn"
                        disabled={!customText.trim()}
                      >
                        ✍️ Thực hiện ngay
                      </button>
                    </div>
                  </form>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// ======================== 2. JOB INTERVIEW MODAL ========================

interface InterviewModalProps {
  track: CareerTrack;
  onAnswer: (passed: boolean) => void;
  onClose: () => void;
}

export const InterviewModal: React.FC<InterviewModalProps> = ({
  track,
  onAnswer,
  onClose,
}) => {
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-card">
        <div className="modal-stamp stamp-jade">
          <span className="stamp-dot" />
          <span>Phỏng vấn tuyển dụng • {track.name}</span>
          <button type="button" className="icon-close-btn" onClick={onClose} aria-label="Đóng">
            <X size={18} />
          </button>
        </div>
        <div className="modal-body">
          <h2 className="event-modal-title">
            {track.emoji} Ứng tuyển {track.tiers[0].title}
          </h2>
          <p className="muted-sm" style={{ marginBottom: 12 }}>
            Mức lương khởi điểm: <strong className="mono-num">{formatVND(track.tiers[0].baseSalary)}/năm</strong>
          </p>
          <p className="event-modal-prompt">
            <strong>Hội đồng tuyển dụng hỏi:</strong> "{track.interviewQuestion.prompt}"
          </p>

          <div className="choice-stack">
            {track.interviewQuestion.options.map((opt, idx) => (
              <button
                key={idx}
                type="button"
                className="choice-btn"
                onClick={() => {
                  const ok = idx === track.interviewQuestion.correctIndex;
                  if (ok) soundFX.playSuccess();
                  else soundFX.playDanger();
                  onAnswer(ok);
                }}
              >
                <span className="choice-index mono-num">{idx + 1}</span>
                <span className="choice-label">{opt}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// ======================== 3. POLICE ARREST & COURT MODAL ========================

interface PoliceModalProps {
  encounter: PendingPoliceEncounter;
  cash: number;
  onResolve: (strategy: 'public_defender' | 'elite_lawyer' | 'bribe' | 'plead_guilty') => void;
}

export const PoliceModal: React.FC<PoliceModalProps> = ({
  encounter,
  cash,
  onResolve,
}) => {
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-card">
        <div className="modal-stamp stamp-crime">
          <span className="stamp-dot" />
          <span>Lệnh bắt khẩn cấp • Đối diện pháp luật</span>
        </div>
        <div className="modal-body">
          <div className="minigame-header">
            <Gavel size={24} className="text-danger" />
            <div>
              <h2 className="event-modal-title" style={{ margin: 0 }}>
                Bị bắt quả tang!
              </h2>
              <p className="muted-sm">
                Tội danh: <strong>{encounter.crimeName}</strong> (Khung hình phạt dự kiến:{' '}
                <strong>{encounter.potentialYears} năm tù</strong>)
              </p>
            </div>
          </div>

          <div className="choice-stack" style={{ marginTop: 14 }}>
            <button
              type="button"
              className="choice-btn"
              disabled={cash < 60_000_000}
              onClick={() => onResolve('elite_lawyer')}
            >
              <span className="choice-index">⚖️</span>
              <span className="choice-label-wrap">
                <span className="choice-label">Thuê Đoàn Luật sư Danh tiếng bào chữa (72% trắng án)</span>
                <span className="choice-cost mono-num">Phí: {formatVND(60_000_000)}</span>
              </span>
            </button>

            <button
              type="button"
              className="choice-btn"
              onClick={() => onResolve('public_defender')}
            >
              <span className="choice-index">📄</span>
              <span className="choice-label-wrap">
                <span className="choice-label">Nhờ Luật sư chỉ định miễn phí (22% trắng án)</span>
                <span className="choice-cost mono-num">Miễn phí</span>
              </span>
            </button>

            <button
              type="button"
              className="choice-btn"
              disabled={cash < encounter.bribeAmount}
              onClick={() => onResolve('bribe')}
            >
              <span className="choice-index">💼</span>
              <span className="choice-label-wrap">
                <span className="choice-label">Liều lĩnh chạy chọt lo lót (Lộ là cộng thêm 2 năm tù!)</span>
                <span className="choice-cost mono-num">Chi: {formatVND(encounter.bribeAmount)}</span>
              </span>
            </button>

            <button
              type="button"
              className="choice-btn"
              onClick={() => onResolve('plead_guilty')}
            >
              <span className="choice-index">🙏</span>
              <span className="choice-label-wrap">
                <span className="choice-label">Thành khẩn khai báo xin hưởng khoan hồng (-1 năm án)</span>
                <span className="choice-cost">Nhận án {Math.max(1, encounter.potentialYears - 1)} năm</span>
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ======================== 4. NEW LIFE CREATOR MODAL ========================

interface NewLifeModalProps {
  onStartLife: (config: NewLifeConfig) => void;
  onCancel?: () => void;
}

export const NewLifeModal: React.FC<NewLifeModalProps> = ({ onStartLife, onCancel }) => {
  const [config, setConfig] = useState<NewLifeConfig>(() => generateRandomNewLifeConfig());

  const handleRandomize = () => {
    soundFX.playPop();
    setConfig(generateRandomNewLifeConfig());
  };

  const handleGenderChange = (g: Gender) => {
    soundFX.playPop();
    setConfig((prev) => ({
      ...prev,
      gender: g,
      fullName: generateVietnameseName(g),
    }));
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-card modal-wide">
        <div className="modal-stamp stamp-jade">
          <span className="stamp-dot" />
          <span>Sổ Khai Sinh • Khởi Tạo Kiếp Người Mới</span>
          {onCancel && (
            <button type="button" className="icon-close-btn" onClick={onCancel} aria-label="Đóng">
              <X size={18} />
            </button>
          )}
        </div>

        <div className="modal-body">
          <div className="creator-top-row">
            <h2 className="event-modal-title" style={{ margin: 0 }}>
              Chọn Xuất Thân Đầu Đời
            </h2>
            <button type="button" className="pill-outline-btn" onClick={handleRandomize}>
              <Dices size={16} />
              <span>Ngẫu nhiên</span>
            </button>
          </div>

          <div className="form-grid">
            <label className="form-field">
              <span>Họ và tên khai sinh</span>
              <div className="input-with-btn">
                <input
                  type="text"
                  value={config.fullName}
                  maxLength={36}
                  onChange={(e) => setConfig({ ...config, fullName: e.target.value })}
                  placeholder="Nhập họ tên..."
                />
                <button
                  type="button"
                  className="mini-icon-btn"
                  title="Đổi tên ngẫu nhiên"
                  onClick={() =>
                    setConfig({
                      ...config,
                      fullName: generateVietnameseName(config.gender),
                    })
                  }
                >
                  <RefreshCw size={15} />
                </button>
              </div>
            </label>

            <div className="form-field">
              <span>Giới tính</span>
              <div className="segmented-two">
                <button
                  type="button"
                  className={config.gender === 'male' ? 'seg-active' : ''}
                  onClick={() => handleGenderChange('male')}
                >
                  Nam
                </button>
                <button
                  type="button"
                  className={config.gender === 'female' ? 'seg-active' : ''}
                  onClick={() => handleGenderChange('female')}
                >
                  Nữ
                </button>
              </div>
            </div>

            <label className="form-field">
              <span>Nơi chôn nhau cắt rốn</span>
              <select
                value={config.hometown}
                onChange={(e) => setConfig({ ...config, hometown: e.target.value })}
              >
                {VIETNAM_CITIES.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </label>

            <label className="form-field">
              <span>Gia cảnh xuất thân</span>
              <select
                value={config.familyWealth}
                onChange={(e) =>
                  setConfig({ ...config, familyWealth: e.target.value as FamilyWealthId })
                }
              >
                {(Object.keys(FAMILY_WEALTH_CATALOG) as FamilyWealthId[]).map((k) => (
                  <option key={k} value={k}>
                    {FAMILY_WEALTH_CATALOG[k].name}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="form-field" style={{ marginTop: 12 }}>
            <span>Thiên phú bẩm sinh</span>
            <div className="talent-grid">
              {(Object.keys(TALENT_CATALOG) as TalentId[]).map((tid) => {
                const t = TALENT_CATALOG[tid];
                const active = config.talent === tid;
                return (
                  <button
                    key={tid}
                    type="button"
                    className={`talent-card ${active ? 'talent-active' : ''}`}
                    onClick={() => {
                      soundFX.playPop();
                      setConfig({ ...config, talent: tid });
                    }}
                  >
                    <span className="talent-emoji">{t.emoji}</span>
                    <div>
                      <div className="talent-name">{t.name}</div>
                      <div className="talent-desc">{t.desc}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <label className="god-checkbox-row" style={{ marginTop: 12 }}>
            <input
              type="checkbox"
              checked={Boolean(config.isBornRoyal)}
              onChange={(e) => setConfig({ ...config, isBornRoyal: e.target.checked })}
            />
            <span>👑 Đản sinh trong Hoàng Cung (Khởi đầu làm Hoàng Thái Tử / Hoàng Thái Nữ!)</span>
          </label>

          <button
            type="button"
            className="primary-jade-cta"
            onClick={() => {
              soundFX.playSuccess();
              onStartLife(config);
            }}
          >
            <Sparkles size={18} />
            <span>Cất Tiếng Khóc Chào Đời</span>
          </button>
        </div>
      </div>
    </div>
  );
};

// ======================== 5. TOMBSTONE, RIBBON & DYNASTY SUCCESSION MODAL ========================

interface TombstoneModalProps {
  life: LifeState;
  record: TombstoneRecord;
  cemetery: TombstoneRecord[];
  onContinueChild: (childId: string) => void;
  onStartFresh: () => void;
  onReplaySameLife?: () => void;
  onRewindFromDeath?: () => void;
}

export const TombstoneModal: React.FC<TombstoneModalProps> = ({
  life,
  record,
  cemetery,
  onContinueChild,
  onStartFresh,
  onReplaySameLife,
  onRewindFromDeath,
}) => {
  const ribbon = RIBBON_CATALOG[record.ribbonId];
  const survivingChildren: Person[] = life.relationships.filter(
    (r) => r.role === 'child' && r.alive,
  );
  const canRewind = (life.historySnapshots?.length ?? 0) > 0 && Boolean(onRewindFromDeath);
  const [shareMsg, setShareMsg] = useState<string>('');

  const handleShareTomb = async () => {
    soundFX.playSuccess();
    const text = `🪦 [BiLife Việt Nam] Tổng kết kiếp người ${record.fullName} (Hưởng thọ ${record.ageAtDeath} tuổi) — Danh hiệu: ${ribbon.emoji} ${ribbon.name} • Đỉnh cao: ${record.highestTitle} • Di sản để lại: ${formatVND(record.netWorth)}!`;
    const res = await shareLifeSummary('BiLife Việt Nam — Bia Mộ Tổng Kết', text);
    setShareMsg(
      res === 'shared'
        ? 'Đã mở bảng chia sẻ!'
        : 'Đã sao chép Bia mộ + Link game! Dán gửi thách đấu bạn bè ngay!',
    );
  };

  return (
    <div className="modal-backdrop graveyard-backdrop" role="dialog" aria-modal="true">
      <div className="modal-card modal-wide graveyard-modal-card">
        <div className="modal-stamp stamp-stone">
          <Skull size={15} />
          <span>Nghĩa Trang Vĩnh Hằng • {life.dynastyName} (Đời thứ {life.generation})</span>
        </div>

        <div className="modal-body">
          <div className="tombstone-3d-stage">
            <div className="tombstone-3d-stone">
              <div
                className="tombstone-diagonal-ribbon"
                style={{ backgroundColor: ribbon.color }}
              >
                <span>
                  {ribbon.emoji} {ribbon.name}
                </span>
              </div>
              <div className="tomb-rip-engraving">R.I.P.</div>
              <h2 className="tomb-name">{record.fullName}</h2>
              <p className="tomb-lifespan">
                Hưởng thọ <strong className="mono-num">{record.ageAtDeath}</strong> tuổi •{' '}
                {record.hometown}
              </p>
              <div className="tomb-divider" />
              <p className="tomb-cause">"{record.causeOfDeath}"</p>
              <p className="tomb-epitaph">{ribbon.description}</p>
            </div>
            <div className="tombstone-plinth" />
          </div>

          {canRewind && (
            <button
              type="button"
              className="time-resurrect-btn"
              onClick={() => {
                soundFX.playSuccess();
                onRewindFromDeath?.();
              }}
            >
              ⏳ Dùng Cỗ Máy Thời Gian Hồi Sinh (-1 Năm Trước Khi Mất)
            </button>
          )}

          <div className="tomb-stats-grid">
            <div className="tomb-stat-box">
              <span>Tổng di sản</span>
              <strong className="mono-num">{formatVND(record.netWorth)}</strong>
            </div>
            <div className="tomb-stat-box">
              <span>Đỉnh cao sự nghiệp</span>
              <strong>{record.highestTitle}</strong>
            </div>
            <div className="tomb-stat-box">
              <span>Con cái</span>
              <strong className="mono-num">{record.childrenCount} người</strong>
            </div>
            <div className="tomb-stat-box">
              <span>Án tích</span>
              <strong className="mono-num">{record.crimesCommitted} lần</strong>
            </div>
          </div>

          {survivingChildren.length > 0 && (
            <div className="heirs-section">
              <div className="section-heading-row">
                <Users size={16} />
                <span>Truyền Đời Gia Tộc — Chọn Con Kế Vị (Đời thứ {life.generation + 1})</span>
              </div>
              <div className="heirs-list">
                {survivingChildren.map((child) => (
                  <button
                    key={child.id}
                    type="button"
                    className="heir-btn"
                    onClick={() => {
                      soundFX.playSuccess();
                      onContinueChild(child.id);
                    }}
                  >
                    <div>
                      <strong>{child.name}</strong> ({child.age} tuổi)
                      <div className="muted-sm">{child.occupation} • Trí tuệ {child.smarts}%</div>
                    </div>
                    <span className="heir-cta">Kế vị gia sản</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {cemetery.length > 1 && (
            <div className="cemetery-mini">
              <div className="muted-sm" style={{ fontWeight: 600, marginBottom: 6 }}>
                Nghĩa trang lịch sử ({cemetery.length} kiếp người đã sống)
              </div>
              <div className="cemetery-scroll">
                {cemetery.slice(0, 6).map((item) => (
                  <div key={item.id} className="cemetery-row">
                    <span>
                      {RIBBON_CATALOG[item.ribbonId].emoji} <strong>{item.fullName}</strong> (Đời{' '}
                      {item.generation}, {item.ageAtDeath}t)
                    </span>
                    <span className="mono-num">{formatVND(item.netWorth)}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {shareMsg && (
            <div className="outcome-toast toast-good" style={{ margin: '10px 0 0' }}>
              <span>{shareMsg}</span>
            </div>
          )}

          <div className="btn-row-two" style={{ marginTop: 14 }}>
            <button
              type="button"
              className="small-outline-btn"
              onClick={async () => {
                soundFX.playSuccess();
                const res = await exportLifePosterPng(life, record.highestTitle, 'tombstone');
                setShareMsg(
                  res === 'shared'
                    ? '🖼️ Đã mở bảng gửi ảnh Bia Mộ Huyền Thoại!'
                    : res === 'downloaded'
                      ? '🖼️ Đã tải ảnh Bia Mộ Poster PNG (1080×1350) siêu nét!'
                      : 'Đang sao chép văn bản bia mộ...',
                );
                if (res === 'unsupported') await handleShareTomb();
              }}
            >
              <Share2 size={15} />
              <span>🖼️ Ảnh Bia Mộ PNG</span>
            </button>
            <button
              type="button"
              className="small-solid-btn"
              onClick={() => {
                soundFX.playPop();
                onStartFresh();
              }}
            >
              <RefreshCw size={15} />
              <span>Đầu Thai Kiếp Mới</span>
            </button>
          </div>

          {onReplaySameLife && (
            <button
              type="button"
              className="small-outline-btn"
              style={{ width: '100%', justifyContent: 'center', marginTop: 8 }}
              onClick={() => {
                soundFX.playSuccess();
                onReplaySameLife();
              }}
            >
              🔄 Sống Lại Đúng Cuộc Đời "{life.originBlueprint?.fullName ?? record.fullName}" Từ 0 Tuổi
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

// ======================== 6. CEMETERY HALL OF FAME MODAL ========================

interface CemeteryModalProps {
  cemetery: TombstoneRecord[];
  onClose: () => void;
}

export const CemeteryModal: React.FC<CemeteryModalProps> = ({ cemetery, onClose }) => {
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-card modal-wide">
        <div className="modal-stamp stamp-stone">
          <Award size={15} />
          <span>Gia Phả & Nghĩa Trang Danh Vọng</span>
          <button type="button" className="icon-close-btn" onClick={onClose} aria-label="Đóng">
            <X size={18} />
          </button>
        </div>
        <div className="modal-body">
          {cemetery.length === 0 ? (
            <p className="empty-hint">
              Chưa có bia mộ nào được khắc. Hãy sống trọn vẹn kiếp người đầu tiên để lưu danh sử sách!
            </p>
          ) : (
            <div className="cemetery-full-list">
              {cemetery.map((rec) => {
                const rib = RIBBON_CATALOG[rec.ribbonId];
                return (
                  <div key={rec.id} className="cemetery-card">
                    <div className="cemetery-card-top">
                      <div>
                        <strong>{rec.fullName}</strong>{' '}
                        <span className="muted-sm">
                          • Đời {rec.generation} • {rec.ageAtDeath} tuổi
                        </span>
                      </div>
                      <span
                        className="mini-ribbon-tag"
                        style={{ backgroundColor: rib.color }}
                      >
                        {rib.emoji} {rib.name}
                      </span>
                    </div>
                    <div className="muted-sm">
                      {rec.highestTitle} tại {rec.hometown} • Di sản:{' '}
                      <strong className="mono-num">{formatVND(rec.netWorth)}</strong>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
