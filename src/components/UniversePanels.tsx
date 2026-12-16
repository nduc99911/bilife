import React, { useState } from 'react';
import {
  Crown,
  Flame,
  GraduationCap,
  Heart,
  Landmark,
  Plane,
  Rocket,
  Scale,
  ShieldAlert,
  Sparkles,
  Trophy,
} from 'lucide-react';
import {
  BLACK_MARKET_LOTS,
  DIETS_CATALOG,
  FILM_ROLES,
  GRAD_SCHOOLS_CATALOG,
  LUXURY_CRAFTS_CATALOG,
  MUSIC_GENRES,
  POLITICAL_OFFICES_CATALOG,
  PRO_SPORTS_CATALOG,
  SPACE_MISSIONS,
  ZOO_EXHIBITS_CATALOG,
} from '../data/universeData';
import { formatVND } from '../data/worldData';
import { soundFX } from '../engine/sound';
import { LifeState } from '../types/game';
import { DietId, GradDegreeId, ProSportId, SkillMastery, SpecialStarRole } from '../types/universe';

// ======================== 1. SCHOOL PRANKS & GRAD SCHOOL PANEL ========================

interface GradAndSchoolPanelProps {
  life: LifeState;
  onSchoolInteraction: (act: 'compliment_teacher' | 'prank_principal' | 'drop_out') => void;
  onEnrollGrad: (gradId: GradDegreeId) => void;
}

export const GradAndSchoolPanel: React.FC<GradAndSchoolPanelProps> = ({
  life,
  onSchoolInteraction,
  onEnrollGrad,
}) => {
  if (life.inPrison) return null;

  return (
    <>
      {life.age >= 7 && life.age < 18 && (
        <div className="panel-box">
          <div className="panel-box-head">
            <Sparkles size={17} className="text-cobalt" />
            <strong>Đời sống Học đường & Nghịch ngợm</strong>
          </div>
          <div className="list-stack">
            <button
              type="button"
              className="catalog-item-btn"
              onClick={() => {
                soundFX.playPop();
                onSchoolInteraction('compliment_teacher');
              }}
            >
              <span>💐 Lễ phép tặng hoa chúc mừng Thầy Cô (+8% Học lực)</span>
              <span className="pill-tag">Ngoan</span>
            </button>
            <button
              type="button"
              className="catalog-item-btn"
              onClick={() => {
                soundFX.playPop();
                onSchoolInteraction('prank_principal');
              }}
            >
              <span>📢 Bật nhạc chế trêu Phòng Hiệu trưởng</span>
              <span className="pill-tag tag-danger">Quậy</span>
            </button>
            {life.age >= 15 && (
              <button
                type="button"
                className="catalog-item-btn"
                onClick={() => {
                  soundFX.playDanger();
                  onSchoolInteraction('drop_out');
                }}
              >
                <span>🎒 Nộp đơn Thôi học sớm ra đời bươn chải</span>
                <span className="pill-tag">Nghỉ học</span>
              </button>
            )}
          </div>
        </div>
      )}

      {life.age >= 21 && life.degrees.length > 0 && (
        <div className="panel-box">
          <div className="panel-box-head">
            <GraduationCap size={18} className="text-cobalt" />
            <div>
              <strong>Học Viện Sau Đại Học (Thạc Sĩ / Chuyên Khoa)</strong>
              <div className="muted-sm">Tăng nóng mức lương hiện tại & uy tín tranh cử</div>
            </div>
          </div>
          <div className="list-stack">
            {(Object.keys(GRAD_SCHOOLS_CATALOG) as GradDegreeId[]).map((gid) => {
              const g = GRAD_SCHOOLS_CATALOG[gid];
              const owned = life.gradDegrees.includes(gid);
              return (
                <button
                  key={gid}
                  type="button"
                  className="catalog-item-btn"
                  disabled={owned}
                  onClick={() => {
                    soundFX.playPop();
                    onEnrollGrad(gid);
                  }}
                >
                  <div>
                    <div className="item-title">
                      {g.emoji} {g.name}
                    </div>
                    <div className="muted-sm">
                      Tăng lương +{g.salaryBoostPct}% • Yêu cầu Trí tuệ {g.minSmarts}%
                    </div>
                  </div>
                  <span className={`pill-tag mono-num ${owned ? 'tag-done' : ''}`}>
                    {owned ? 'Đã tốt nghiệp' : formatVND(g.cost)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
};

// ======================== 2. SPECIAL CAREERS: SPORTS, MUSIC, ACTOR, MODEL, ASTRONAUT ========================

interface SpecialCareersPanelProps {
  life: LifeState;
  onPracticeSkill: (skill: keyof SkillMastery) => void;
  onSignAthlete: (sport: ProSportId) => void;
  onAthleteAction: (act: 'train' | 'doping' | 'transfer') => void;
  onStartStarCareer: (role: SpecialStarRole) => void;
  onStarAction: (payload: string) => void;
  onExtraRoleAction?: (
    act: 'ath_shoe_deal' | 'ath_cryo_recovery' | 'star_brand_empire',
  ) => void;
}

export const SpecialCareersPanel: React.FC<SpecialCareersPanelProps> = ({
  life,
  onPracticeSkill,
  onSignAthlete,
  onAthleteAction,
  onStartStarCareer,
  onStarAction,
  onExtraRoleAction,
}) => {
  const [selectedGenre, setSelectedGenre] = useState<string>(MUSIC_GENRES[0]);

  return (
    <div className="drawer-sections">
      {/* SKILL MASTERY (6+) */}
      {life.age >= 6 && (
        <div className="panel-box">
          <div className="panel-box-head">
            <Sparkles size={18} className="text-gold" />
            <div>
              <strong>Lò Đào Tạo Năng Khiếu Chuyên Nghiệp</strong>
              <div className="muted-sm">Rèn từ nhỏ để mở khóa Hãng đĩa, Điện ảnh, Tuyển thủ & Vũ trụ</div>
            </div>
          </div>
          <div className="list-stack">
            {(
              [
                { k: 'music', label: '🎸 Thanh nhạc & Nhạc cụ', val: life.skills.music },
                { k: 'acting', label: '🎬 Diễn xuất Điện ảnh', val: life.skills.acting },
                { k: 'athletics', label: '⚽ Thể thao Chuyên sâu', val: life.skills.athletics },
                { k: 'spaceTech', label: '🚀 Khoa học Hàng không Vũ trụ', val: life.skills.spaceTech },
              ] as const
            ).map((sk) => (
              <button
                key={sk.k}
                type="button"
                className="catalog-item-btn"
                onClick={() => {
                  soundFX.playPop();
                  onPracticeSkill(sk.k);
                }}
              >
                <span>{sk.label}</span>
                <span className="pill-tag mono-num">{sk.val}/100 • Tập</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {life.age < 18 ? (
        <p className="empty-hint">
          Đủ 18 tuổi mới được ký hợp đồng Tuyển thủ Chuyên nghiệp, Hãng đĩa, Hãng phim và Cơ quan Vũ trụ!
        </p>
      ) : (
        <>
          {/* ACTIVE PRO ATHLETE */}
          {life.proAthlete && (
            <div className="panel-box panel-highlight">
              <div className="panel-box-head">
                <Trophy size={18} className="text-gold" />
                <div>
                  <strong>
                    {life.proAthlete.emoji} {life.proAthlete.clubName}
                  </strong>
                  <div className="muted-sm">
                    Lương: <strong className="mono-num">{formatVND(life.proAthlete.annualSalary)}/năm</strong> •
                    Kỹ năng {life.proAthlete.skill}% • 🏆 {life.proAthlete.championships} Cúp
                  </div>
                </div>
              </div>
              <div className="list-stack">
                <button
                  type="button"
                  className="catalog-item-btn"
                  onClick={() => {
                    soundFX.playPop();
                    onAthleteAction('train');
                  }}
                >
                  <span>🏋️ Tập huấn ép thể lực & kỹ thuật đỉnh cao</span>
                  <span className="pill-tag">+Kỹ năng</span>
                </button>
                <button
                  type="button"
                  className="catalog-item-btn"
                  onClick={() => {
                    soundFX.playCash();
                    onAthleteAction('transfer');
                  }}
                >
                  <span>✈️ Đàm phán Chuyển nhượng sang CLB Quốc tế lớn hơn</span>
                  <span className="pill-tag tag-money">Tăng lương</span>
                </button>
                {onExtraRoleAction && (
                  <>
                    <button
                      type="button"
                      className="catalog-item-btn"
                      onClick={() => {
                        soundFX.playCash();
                        onExtraRoleAction('ath_shoe_deal');
                      }}
                    >
                      <span>👟 Ký Hợp đồng Ra mắt Giày Thể thao Chữ ký riêng</span>
                      <span className="pill-tag tag-money">Bản quyền</span>
                    </button>
                    <button
                      type="button"
                      className="catalog-item-btn"
                      onClick={() => {
                        soundFX.playPop();
                        onExtraRoleAction('ath_cryo_recovery');
                      }}
                    >
                      <span>🧊 Phục hồi Cơ bắp Buồng lạnh Nitơ Cryotherapy (+16% SK)</span>
                      <span className="pill-tag mono-num">35 tr ₫</span>
                    </button>
                  </>
                )}
                <button
                  type="button"
                  className="catalog-item-btn"
                  onClick={() => {
                    soundFX.playDanger();
                    onAthleteAction('doping');
                  }}
                >
                  <span>🧪 Lén dùng Doping kích cơ (+20 Kỹ năng, 32% bị cấm thi đấu!)</span>
                  <span className="pill-tag tag-danger">Liều</span>
                </button>
              </div>
            </div>
          )}

          {/* ACTIVE SPECIAL CAREER (MUSIC / ACTOR / MODEL / ASTRONAUT) */}
          {life.specialCareer && (
            <div className="panel-box panel-highlight">
              <div className="panel-box-head">
                <Rocket size={18} className="text-jade" />
                <div>
                  <strong>
                    {life.specialCareer.emoji} {life.specialCareer.title}
                  </strong>
                  <div className="muted-sm">
                    Đơn vị: {life.specialCareer.agencyOrOrgName} • 🏆 {life.specialCareer.awardsWon} Giải thưởng
                  </div>
                </div>
              </div>

              {life.specialCareer.role === 'musician' && (
                <div className="list-stack">
                  <label className="form-field">
                    <span>Chọn dòng nhạc cho Album phòng thu mới</span>
                    <select
                      value={selectedGenre}
                      onChange={(e) => setSelectedGenre(e.target.value)}
                    >
                      {MUSIC_GENRES.map((g) => (
                        <option key={g} value={g}>
                          {g}
                        </option>
                      ))}
                    </select>
                  </label>
                  <button
                    type="button"
                    className="catalog-item-btn"
                    onClick={() => {
                      soundFX.playSuccess();
                      onStarAction(selectedGenre);
                    }}
                  >
                    <span>💿 Phát hành Album Mới (Săn Đĩa Bạch Kim & Kim Cương!)</span>
                    <span className="pill-tag tag-money">Ra mắt</span>
                  </button>
                  <button
                    type="button"
                    className="catalog-item-btn"
                    onClick={() => {
                      soundFX.playCash();
                      onStarAction('world_tour');
                    }}
                  >
                    <span>🎤 Mở Concert Lưu diễn Quốc tế (World Tour)</span>
                    <span className="pill-tag tag-money">Cháy vé</span>
                  </button>
                </div>
              )}

              {life.specialCareer.role === 'actor' && (
                <div className="list-stack">
                  {FILM_ROLES.map((f, idx) => (
                    <button
                      key={f.title}
                      type="button"
                      className="catalog-item-btn"
                      onClick={() => {
                        soundFX.playCash();
                        onStarAction(String(idx));
                      }}
                    >
                      <div>
                        <div className="item-title">🎬 Đóng chính: {f.title}</div>
                        <div className="muted-sm">Cơ hội tranh Cúp Cánh Diều Vàng / Oscar!</div>
                      </div>
                      <span className="pill-tag tag-money mono-num">~{formatVND(f.basePay)}</span>
                    </button>
                  ))}
                </div>
              )}

              {life.specialCareer.role === 'model' && (
                <button
                  type="button"
                  className="catalog-item-btn"
                  onClick={() => {
                    soundFX.playCash();
                    onStarAction('runway');
                  }}
                >
                  <span>👠 Trình diễn Vedette Tuần lễ Thời trang Milan & Paris</span>
                  <span className="pill-tag tag-money">Sàn Catwalk</span>
                </button>
              )}

              {life.specialCareer.role === 'astronaut' && (
                <div className="list-stack">
                  {SPACE_MISSIONS.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      className="catalog-item-btn"
                      onClick={() => {
                        soundFX.playSuccess();
                        onStarAction(m.id);
                      }}
                    >
                      <div>
                        <div className="item-title">🚀 {m.name}</div>
                        <div className="muted-sm">Rủi ro vũ trụ {(m.risk * 100).toFixed(0)}%</div>
                      </div>
                      <span className="pill-tag tag-money mono-num">+{formatVND(m.reward)}</span>
                    </button>
                  ))}
                </div>
              )}
              {onExtraRoleAction && life.specialCareer.role !== 'astronaut' && (
                <button
                  type="button"
                  className="catalog-item-btn"
                  style={{ marginTop: 8 }}
                  onClick={() => {
                    soundFX.playCash();
                    onExtraRoleAction('star_brand_empire');
                  }}
                >
                  <div>
                    <div className="item-title">💄 Ra mắt Thương hiệu Nước hoa & Thời trang Ngôi Sao</div>
                    <div className="muted-sm">Hốt bạc trăm triệu nhờ sức hút tên tuổi Hạng A!</div>
                  </div>
                  <span className="pill-tag tag-money">Kinh doanh Sao</span>
                </button>
              )}
            </div>
          )}
          <div className="panel-box">
            <div className="panel-box-head">
              <Rocket size={18} className="text-cobalt" />
              <strong>Sự Nghiệp Hào Quang & Khám Phá Vũ Trụ (Job Packs)</strong>
            </div>
            <div className="list-stack">
              <button
                type="button"
                className="catalog-item-btn"
                onClick={() => {
                  soundFX.playPop();
                  onStartStarCareer('musician');
                }}
              >
                <div>
                  <div className="item-title">🎸 Ca Sĩ / Rapper Độc Quyền Hãng Đĩa</div>
                  <div className="muted-sm">Ra Album Đĩa Kim Cương & World Tour (Cần Nhạc &gt;= 35)</div>
                </div>
                <span className="pill-tag">Đầu quân</span>
              </button>

              <button
                type="button"
                className="catalog-item-btn"
                onClick={() => {
                  soundFX.playPop();
                  onStartStarCareer('actor');
                }}
              >
                <div>
                  <div className="item-title">🎬 Diễn Viên Điện Ảnh Màn Ảnh Rộng</div>
                  <div className="muted-sm">Đóng bom tấn trăm tỷ & săn giải Oscar (Diễn xuất &gt;= 35)</div>
                </div>
                <span className="pill-tag">Casting</span>
              </button>

              <button
                type="button"
                className="catalog-item-btn"
                onClick={() => {
                  soundFX.playPop();
                  onStartStarCareer('model');
                }}
              >
                <div>
                  <div className="item-title">👠 Siêu Mẫu Thời Trang Quốc Tế</div>
                  <div className="muted-sm">Sải bước Milan & Paris (Yêu cầu Nhan sắc &gt;= 76%)</div>
                </div>
                <span className="pill-tag">Ứng tuyển</span>
              </button>

              <button
                type="button"
                className="catalog-item-btn"
                onClick={() => {
                  soundFX.playPop();
                  onStartStarCareer('astronaut');
                }}
              >
                <div>
                  <div className="item-title">🚀 Phi Hành Gia Thám Hiểm Vũ Trụ</div>
                  <div className="muted-sm">Bay lên Mặt Trăng & Sao Hỏa (Trí tuệ &gt;= 78% + Vũ trụ/CNTT)</div>
                </div>
                <span className="pill-tag">Phóng tàu</span>
              </button>
            </div>
          </div>

          {/* PRO SPORTS LEAGUES */}
          <div className="panel-box">
            <div className="panel-box-head">
              <Trophy size={18} className="text-jade" />
              <strong>Giải Đấu Thể Thao Nhà Nghề (18 – 34 tuổi)</strong>
            </div>
            <div className="list-stack">
              {(Object.keys(PRO_SPORTS_CATALOG) as ProSportId[]).map((sid) => {
                const s = PRO_SPORTS_CATALOG[sid];
                return (
                  <button
                    key={sid}
                    type="button"
                    className="catalog-item-btn"
                    onClick={() => {
                      soundFX.playPop();
                      onSignAthlete(sid);
                    }}
                  >
                    <div>
                      <div className="item-title">
                        {s.emoji} {s.name}
                      </div>
                      <div className="muted-sm">
                        Lương {formatVND(s.baseSalary)} → Đỉnh {formatVND(s.peakSalary)}/năm
                      </div>
                    </div>
                    <span className="pill-tag">Ký CLB</span>
                  </button>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

// ======================== 3. POLITICS & ROYALTY PANEL ========================

interface PoliticsRoyaltyPanelProps {
  life: LifeState;
  onMarryRoyal: () => void;
  onRoyalAction: (act: 'charity_tour' | 'royal_decree' | 'confiscate_rival' | 'abdicate') => void;
  onRunPolitics: (
    tierIndex: number,
    platform: 'economy' | 'education' | 'security' | 'welfare',
  ) => void;
  onPoliticalAction: (act: 'speech' | 'pass_law' | 'lobby_bribe') => void;
  onExtraRoleAction?: (
    act:
      | 'pol_megaproject'
      | 'pol_anticorruption'
      | 'pol_summit'
      | 'roy_state_banquet'
      | 'roy_knighthood',
  ) => void;
}

export const PoliticsRoyaltyPanel: React.FC<PoliticsRoyaltyPanelProps> = ({
  life,
  onMarryRoyal,
  onRoyalAction,
  onRunPolitics,
  onPoliticalAction,
  onExtraRoleAction,
}) => {
  const [platform, setPlatform] = useState<'economy' | 'education' | 'security' | 'welfare'>(
    'economy',
  );

  return (
    <div className="drawer-sections">
      {/* ROYALTY */}
      {life.royalty ? (
        <div className="panel-box panel-highlight">
          <div className="panel-box-head">
            <Crown size={18} className="text-gold" />
            <div>
              <strong>👑 {life.royalty.title}</strong>
              <div className="muted-sm">
                Bổng lộc Hoàng gia:{' '}
                <strong className="mono-num text-jade">
                  +{formatVND(life.royalty.annualStipend)}/năm
                </strong>{' '}
                • Uy vọng dân tâm: <strong className="mono-num">{life.royalty.respect}%</strong>
              </div>
            </div>
          </div>
          <div className="list-stack">
            <button
              type="button"
              className="catalog-item-btn"
              onClick={() => {
                soundFX.playPop();
                onRoyalAction('charity_tour');
              }}
            >
              <span>🕊️ Vi hành cứu trợ bá tánh (+10% Uy vọng, +Nghiệp lành)</span>
              <span className="pill-tag">Vi hành</span>
            </button>
            <button
              type="button"
              className="catalog-item-btn"
              onClick={() => {
                soundFX.playPop();
                onRoyalAction('royal_decree');
              }}
            >
              <span>📜 Ban hành Chiếu chỉ Hoàng gia mới</span>
              <span className="pill-tag">Sắc lệnh</span>
            </button>
            {onExtraRoleAction && (
              <>
                <button
                  type="button"
                  className="catalog-item-btn"
                  onClick={() => {
                    soundFX.playCash();
                    onExtraRoleAction('roy_state_banquet');
                  }}
                >
                  <span>🏰 Mở Đại Quốc Yến Chiêu đãi Nguyên thủ Thế giới (+12% Uy vọng)</span>
                  <span className="pill-tag mono-num">250 tr ₫</span>
                </button>
                <button
                  type="button"
                  className="catalog-item-btn"
                  onClick={() => {
                    soundFX.playSuccess();
                    onExtraRoleAction('roy_knighthood');
                  }}
                >
                  <span>⚔️ Lễ Phong Tước Hiệp Sĩ cho Hiền tài Quốc gia (+10% Uy vọng)</span>
                  <span className="pill-tag">Phong tước</span>
                </button>
              </>
            )}
            <button
              type="button"
              className="catalog-item-btn"
              onClick={() => {
                soundFX.playCash();
                onRoyalAction('confiscate_rival');
              }}
            >
              <div>
                <div className="item-title text-danger">⚔️ Tịch biên dinh thự Quý tộc đối lập</div>
                <div className="muted-sm">Thu bạc tỷ nhưng tụt Uy vọng — dưới 12% sẽ bị dân lật đổ!</div>
              </div>
              <span className="pill-tag tag-danger">Tịch biên</span>
            </button>
            <button
              type="button"
              className="catalog-item-btn"
              onClick={() => {
                soundFX.playPop();
                onRoyalAction('abdicate');
              }}
            >
              <span>🍃 Thoái vị nhường ngôi về sống tự do</span>
              <span className="pill-tag">Thoái vị</span>
            </button>
          </div>
        </div>
      ) : (
        life.age >= 18 && (
          <div className="panel-box">
            <div className="panel-box-head">
              <Crown size={18} className="text-gold" />
              <div>
                <strong>Bước Chân Vào Hoàng Tộc (Royalty)</strong>
                <div className="muted-sm">
                  (Bạn cũng có thể chọn "Đản sinh Hoàng Tộc" ngay từ lúc Tạo cuộc đời mới!)
                </div>
              </div>
            </div>
            <button
              type="button"
              className="catalog-item-btn"
              onClick={() => {
                soundFX.playPop();
                onMarryRoyal();
              }}
            >
              <div>
                <div className="item-title">👑 Dự Dạ Tiệc Hoàng Cung Kén Phò Mã / Vương Phi</div>
                <div className="muted-sm">Nhan sắc & Danh tiếng càng cao càng dễ kết duyên Hoàng thất!</div>
              </div>
              <span className="pill-tag mono-num">50 tr ₫</span>
            </button>
          </div>
        )
      )}

      {/* POLITICS */}
      {life.age < 23 ? (
        <p className="empty-hint">Đủ 23 tuổi công dân mới đủ tư cách ra tranh cử Thị trưởng & Nghị trường Chính trị!</p>
      ) : (
        <>
          {life.politics && (
            <div className="panel-box panel-highlight">
              <div className="panel-box-head">
                <Landmark size={18} className="text-cobalt" />
                <div>
                  <strong>🏛️ Đương nhiệm: {life.politics.title}</strong>
                  <div className="muted-sm">
                    Tỉ lệ Cử tri ủng hộ: <strong className="mono-num">{life.politics.approval}%</strong> •
                    Còn {life.politics.termYearsLeft} năm nhiệm kỳ
                  </div>
                </div>
              </div>
              <div className="list-stack">
                <button
                  type="button"
                  className="catalog-item-btn"
                  onClick={() => {
                    soundFX.playPop();
                    onPoliticalAction('speech');
                  }}
                >
                  <span>🎙️ Phát biểu truyền hình trực tiếp lấy lòng cử tri</span>
                  <span className="pill-tag">+Tín nhiệm</span>
                </button>
                <button
                  type="button"
                  className="catalog-item-btn"
                  onClick={() => {
                    soundFX.playPop();
                    onPoliticalAction('pass_law');
                  }}
                >
                  <span>⚖️ Đệ trình & Thông qua Đạo luật Cải cách Dân sinh</span>
                  <span className="pill-tag">Lập pháp</span>
                </button>
                {onExtraRoleAction && (
                  <>
                    <button
                      type="button"
                      className="catalog-item-btn"
                      onClick={() => {
                        soundFX.playSuccess();
                        onExtraRoleAction('pol_megaproject');
                      }}
                    >
                      <span>🛣️ Khởi công Siêu Dự án Cao tốc Bắc - Nam & Metro (+14% Tín nhiệm)</span>
                      <span className="pill-tag">Hạ tầng</span>
                    </button>
                    <button
                      type="button"
                      className="catalog-item-btn"
                      onClick={() => {
                        soundFX.playSuccess();
                        onExtraRoleAction('pol_anticorruption');
                      }}
                    >
                      <span>🔥 Chiến dịch Đốt Lò Chống Tham nhũng Không Vùng Cấm (+18% Tín nhiệm)</span>
                      <span className="pill-tag tag-money">Trong sạch</span>
                    </button>
                    <button
                      type="button"
                      className="catalog-item-btn"
                      onClick={() => {
                        soundFX.playPop();
                        onExtraRoleAction('pol_summit');
                      }}
                    >
                      <span>🤝 Chủ trì Hội nghị Thượng đỉnh Kinh tế Quốc tế hút vốn FDI</span>
                      <span className="pill-tag">Ngoại giao</span>
                    </button>
                  </>
                )}
                <button
                  type="button"
                  className="catalog-item-btn"
                  onClick={() => {
                    soundFX.playCash();
                    onPoliticalAction('lobby_bribe');
                  }}
                >
                  <div>
                    <div className="item-title text-danger">💼 Nhận phong bì Vận động hành lang ngầm</div>
                    <div className="muted-sm">Bỏ túi tiền tỷ nhưng 28% bị phanh phui bãi nhiệm & đi tù!</div>
                  </div>
                  <span className="pill-tag tag-danger">Mật</span>
                </button>
              </div>
            </div>
          )}

          <div className="panel-box">
            <div className="panel-box-head">
              <Landmark size={18} className="text-cobalt" />
              <strong>Tranh Cử Chính Trường Quốc Gia</strong>
            </div>
            <label className="form-field" style={{ marginBottom: 10 }}>
              <span>Chọn Cương lĩnh Tranh cử chủ đạo</span>
              <select
                value={platform}
                onChange={(e) =>
                  setPlatform(
                    e.target.value as 'economy' | 'education' | 'security' | 'welfare',
                  )
                }
              >
                <option value="economy">Phát triển Kinh tế & Giảm thuế</option>
                <option value="education">Đột phá Giáo dục & Khoa học</option>
                <option value="security">An ninh Trật tự & Chống tham nhũng</option>
                <option value="welfare">An sinh Xã hội & Y tế Toàn dân</option>
              </select>
            </label>
            <div className="list-stack">
              {POLITICAL_OFFICES_CATALOG.map((off) => (
                <button
                  key={off.tierIndex}
                  type="button"
                  className="catalog-item-btn"
                  onClick={() => {
                    soundFX.playPop();
                    onRunPolitics(off.tierIndex, platform);
                  }}
                >
                  <div>
                    <div className="item-title">
                      {off.emoji} Tranh cử {off.title}
                    </div>
                    <div className="muted-sm">
                      Tuổi &gt;= {off.minAge} • Lương {formatVND(off.annualSalary)}/năm
                    </div>
                  </div>
                  <span className="pill-tag mono-num">{formatVND(off.campaignCost)}</span>
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

// ======================== 4. DEEP FAMILY: PRENUP, ADOPTION, IVF & HOOKUP ========================

interface DeepFamilyPanelProps {
  life: LifeState;
  onFamilyAction: (act: 'toggle_prenup' | 'adopt_child' | 'ivf_baby' | 'hookup') => void;
}

export const DeepFamilyPanel: React.FC<DeepFamilyPanelProps> = ({ life, onFamilyAction }) => {
  if (life.age < 18 || life.inPrison) return null;

  return (
    <div className="panel-box">
      <div className="panel-box-head">
        <Heart size={18} className="text-rose" />
        <strong>Hôn Ước, Con Nuôi, IVF & Phiêu Lưu Tình Ái</strong>
      </div>
      <div className="list-stack">
        <button
          type="button"
          className="catalog-item-btn"
          onClick={() => {
            soundFX.playPop();
            onFamilyAction('toggle_prenup');
          }}
        >
          <div>
            <div className="item-title">📜 Hợp đồng Tiền hôn nhân (Prenup)</div>
            <div className="muted-sm">Giữ nguyên 100% tài sản riêng không bị chia đôi khi Ly hôn</div>
          </div>
          <span className={`pill-tag ${life.hasPrenup ? 'tag-money' : ''}`}>
            {life.hasPrenup ? 'Đang Bật' : 'Đang Tắt'}
          </span>
        </button>

        <button
          type="button"
          className="catalog-item-btn"
          onClick={() => {
            soundFX.playPop();
            onFamilyAction('adopt_child');
          }}
        >
          <div>
            <div className="item-title">🍼 Nhận Con Nuôi từ Mái ấm Từ thiện</div>
            <div className="muted-sm">Thêm con nối dõi gia tộc (+20 Nghiệp lành, cần 0 án tích)</div>
          </div>
          <span className="pill-tag mono-num">15 tr ₫</span>
        </button>

        <button
          type="button"
          className="catalog-item-btn"
          onClick={() => {
            soundFX.playPop();
            onFamilyAction('ivf_baby');
          }}
        >
          <div>
            <div className="item-title">🧬 Thụ tinh Ống nghiệm (IVF) Sinh con</div>
            <div className="muted-sm">Đón em bé nối dõi không giới hạn tuổi sinh nở tự nhiên</div>
          </div>
          <span className="pill-tag mono-num">85 tr ₫</span>
        </button>

        <button
          type="button"
          className="catalog-item-btn"
          onClick={() => {
            soundFX.playPop();
            onFamilyAction('hookup');
          }}
        >
          <div>
            <div className="item-title">🔥 Hẹn hò Chớp nhoáng / Tình một đêm</div>
            <div className="muted-sm">
              +14 Hạnh phúc — Đang có Vợ/Chồng dễ bị bắt sống đưa ra Tòa ly hôn!
            </div>
          </div>
          <span className="pill-tag tag-rose">Phiêu lưu</span>
        </button>
      </div>
    </div>
  );
};

// ======================== 5. EXPANSION EMPIRES: SPY, CULT, ZOO, MUSEUM, BLACK MARKET & LUXURY CRAFTS ========================

interface EmpiresPanelProps {
  life: LifeState;
  onBankLoan: (mode: 'borrow_500m' | 'borrow_3b' | 'repay_all') => void;
  onSpyAction: (act: 'open' | 'recruit' | 'mission_hack' | 'mission_heist') => void;
  onCultAction: (act: 'found' | 'preach' | 'upgrade') => void;
  onZooAction: (act: 'open' | string) => void;
  onBlackMarketOrMuseum: (act: 'open_museum' | string) => void;
}

export const EmpiresExpansionPanel: React.FC<EmpiresPanelProps> = ({
  life,
  onBankLoan,
  onSpyAction,
  onCultAction,
  onZooAction,
  onBlackMarketOrMuseum,
}) => {
  if (life.age < 18) {
    return (
      <p className="empty-hint">
        Đủ 18 tuổi mới mở được Đòn bẩy Ngân hàng, Sở thú Safari, Cục Điệp viên, Giáo phái, Bảo tàng & Chợ Đen!
      </p>
    );
  }

  return (
    <div className="drawer-sections">
      {/* BANK LOANS */}
      <div className="panel-box">
        <div className="panel-box-head">
          <Landmark size={18} className="text-jade" />
          <div>
            <strong>Tín Dụng Đòn Bẩy Ngân Hàng (Lãi 8%/năm)</strong>
            <div className="muted-sm">
              Dư nợ hiện tại:{' '}
              <strong className="mono-num text-danger">{formatVND(life.bankLoanBalance)}</strong>
            </div>
          </div>
        </div>
        <div className="btn-row-three">
          <button
            type="button"
            className="small-solid-btn mono-num"
            onClick={() => {
              soundFX.playCash();
              onBankLoan('borrow_500m');
            }}
          >
            Vay 500 tr
          </button>
          <button
            type="button"
            className="small-solid-btn mono-num"
            onClick={() => {
              soundFX.playCash();
              onBankLoan('borrow_3b');
            }}
          >
            Vay 3 tỷ
          </button>
          <button
            type="button"
            className="small-outline-btn"
            disabled={life.bankLoanBalance <= 0}
            onClick={() => {
              soundFX.playCash();
              onBankLoan('repay_all');
            }}
          >
            Trả nợ vay
          </button>
        </div>
      </div>

      {/* ZOO EXPANSION */}
      <div className="panel-box">
        <div className="panel-box-head">
          <Sparkles size={18} className="text-jade" />
          <div>
            <strong>🦁 Công Viên Sở Thú Safari Tư Nhân (Zoo Pack)</strong>
            {life.zoo && (
              <div className="muted-sm">
                Đang nuôi {life.zoo.exhibits.length} loài • Lãi vé năm qua:{' '}
                <strong className="mono-num text-jade">+{formatVND(life.zoo.lastYearProfit)}</strong>
              </div>
            )}
          </div>
        </div>
        {!life.zoo ? (
          <button
            type="button"
            className="catalog-item-btn"
            onClick={() => {
              soundFX.playCash();
              onZooAction('open');
            }}
          >
            <span>🦁 Xây dựng Khu Sở Thú Safari Bán Vé</span>
            <span className="pill-tag mono-num">3,2 tỷ ₫</span>
          </button>
        ) : (
          <div className="list-stack">
            {ZOO_EXHIBITS_CATALOG.map((ex) => (
              <button
                key={ex.id}
                type="button"
                className="catalog-item-btn"
                onClick={() => {
                  soundFX.playCash();
                  onZooAction(ex.id);
                }}
              >
                <div>
                  <div className="item-title">
                    {ex.emoji} Nhập chuồng: {ex.name}
                  </div>
                  <div className="muted-sm">Độ hút khách bán vé +{ex.rarityBoost}</div>
                </div>
                <span className="pill-tag mono-num">{formatVND(ex.cost)}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* CULT COMMUNE EXPANSION */}
      <div className="panel-box">
        <div className="panel-box-head">
          <Flame size={18} className="text-gold" />
          <div>
            <strong>🕯️ Thánh Địa Giáo Phái Bí Ẩn (Cult Pack)</strong>
            {life.cult && (
              <div className="muted-sm">
                {life.cult.cultName} • <strong>{life.cult.followersCount} Tín đồ</strong> dâng hiến hàng năm
              </div>
            )}
          </div>
        </div>
        {!life.cult ? (
          <button
            type="button"
            className="catalog-item-btn"
            onClick={() => {
              soundFX.playPop();
              onCultAction('found');
            }}
          >
            <span>🕯️ Mua đất đồi Khai sơn Lập Giáo phái riêng</span>
            <span className="pill-tag mono-num">600 tr ₫</span>
          </button>
        ) : (
          <div className="list-stack">
            <button
              type="button"
              className="catalog-item-btn"
              onClick={() => {
                soundFX.playPop();
                onCultAction('preach');
              }}
            >
              <span>📣 Mở Đại lễ Thuyết giảng chiêu mộ Tín đồ mới</span>
              <span className="pill-tag tag-money">+Tín đồ</span>
            </button>
            <button
              type="button"
              className="catalog-item-btn"
              onClick={() => {
                soundFX.playCash();
                onCultAction('upgrade');
              }}
            >
              <span>🏯 Mở rộng Điện thờ Thánh địa (+25% Mức công đức)</span>
              <span className="pill-tag mono-num">800 tr ₫</span>
            </button>
          </div>
        )}
      </div>

      {/* SECRET AGENT SPY AGENCY */}
      <div className="panel-box">
        <div className="panel-box-head">
          <ShieldAlert size={18} className="text-cobalt" />
          <div>
            <strong>🕵️ Cơ Quan Điệp Viên Ngầm (Spy Agency Pack)</strong>
            {life.spyAgency && (
              <div className="muted-sm">
                Quân số: {life.spyAgency.operativesCount} Đặc vụ • Vũ khí Cấp {life.spyAgency.techLevel}/5
              </div>
            )}
          </div>
        </div>
        {!life.spyAgency ? (
          <button
            type="button"
            className="catalog-item-btn"
            onClick={() => {
              soundFX.playCash();
              onSpyAction('open');
            }}
          >
            <span>🕵️ Mở Căn cứ Tình báo dưới hầm Tiệm may Vest</span>
            <span className="pill-tag mono-num">1,8 tỷ ₫</span>
          </button>
        ) : (
          <div className="list-stack">
            <button
              type="button"
              className="catalog-item-btn"
              onClick={() => {
                soundFX.playCash();
                onSpyAction('recruit');
              }}
            >
              <span>🔫 Tuyển thêm +2 Đặc vụ & Nâng cấp Đồ chơi Điệp viên</span>
              <span className="pill-tag mono-num">250 tr ₫</span>
            </button>
            <button
              type="button"
              className="catalog-item-btn"
              onClick={() => {
                soundFX.playCash();
                onSpyAction('mission_hack');
              }}
            >
              <span>💻 Chiến dịch Cyber Hack Đánh cắp Dữ liệu Mật</span>
              <span className="pill-tag tag-money">450tr – 1,1 tỷ</span>
            </button>
            <button
              type="button"
              className="catalog-item-btn"
              onClick={() => {
                soundFX.playCash();
                onSpyAction('mission_heist');
              }}
            >
              <span>🕶️ Điệp vụ Đột kích Thu hồi Hồ sơ Tối mật</span>
              <span className="pill-tag tag-money">1,1 – 2,8 tỷ</span>
            </button>
          </div>
        )}
      </div>

      {/* PRIVATE MUSEUM & BLACK MARKET */}
      <div className="panel-box">
        <div className="panel-box-head">
          <Scale size={18} className="text-danger" />
          <div>
            <strong>🏛️ Bảo Tàng Tư Nhân & 🕶️ Đấu Giá Chợ Đen</strong>
            <div className="muted-sm">
              {life.museum
                ? `${life.museum.museumName} đang thu lãi vé +${formatVND(life.museum.lastYearProfit)}/năm`
                : 'Biến kho Cổ vật Gia bảo thành cỗ máy in tiền vé tham quan!'}
            </div>
          </div>
        </div>
        <div className="list-stack">
          {!life.museum && (
            <button
              type="button"
              className="catalog-item-btn"
              onClick={() => {
                soundFX.playCash();
                onBlackMarketOrMuseum('open_museum');
              }}
            >
              <span>🏛️ Xây Bảo Tàng Cổ Vật Tư Nhân thu tiền vé mỗi năm</span>
              <span className="pill-tag mono-num">2,2 tỷ ₫</span>
            </button>
          )}
          {BLACK_MARKET_LOTS.map((lot) => (
            <button
              key={lot.id}
              type="button"
              className="catalog-item-btn"
              onClick={() => {
                soundFX.playPop();
                onBlackMarketOrMuseum(lot.id);
              }}
            >
              <div>
                <div className="item-title">
                  {lot.emoji} Chợ Đen: {lot.title}
                </div>
                <div className="muted-sm">
                  Trúng đồ thật định giá tới {formatVND(lot.realValueRange[1])} (Rủi ro đồ giả / Công an!)
                </div>
              </div>
              <span className="pill-tag tag-danger mono-num">{formatVND(lot.cost)}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

// ======================== 6. LUXURY YACHTS & PRIVATE JETS PANEL ========================

interface LuxuryCraftsSubPanelProps {
  life: LifeState;
  onEarnLicense: (kind: 'pilot' | 'boating') => void;
  onBuyCraft: (catalogId: string) => void;
}

export const LuxuryCraftsSubPanel: React.FC<LuxuryCraftsSubPanelProps> = ({
  life,
  onEarnLicense,
  onBuyCraft,
}) => {
  return (
    <div className="panel-box">
      <div className="panel-box-head">
        <Plane size={18} className="text-cobalt" />
        <strong>Chuyên Cơ Riêng & Siêu Du Thuyền Thượng Lưu</strong>
      </div>
      <div className="btn-row-two" style={{ marginBottom: 10 }}>
        <button
          type="button"
          className="small-outline-btn"
          disabled={life.hasBoatingLicense}
          onClick={() => {
            soundFX.playPop();
            onEarnLicense('boating');
          }}
        >
          {life.hasBoatingLicense ? '✅ Bằng Thuyền Trưởng' : '🛥️ Học Thuyền Trưởng (25tr)'}
        </button>
        <button
          type="button"
          className="small-outline-btn"
          disabled={life.hasPilotLicense}
          onClick={() => {
            soundFX.playPop();
            onEarnLicense('pilot');
          }}
        >
          {life.hasPilotLicense ? '✅ Bằng Phi Công' : '✈️ Học Phi Công (85tr)'}
        </button>
      </div>

      {life.luxuryCrafts.length > 0 && (
        <div className="muted-sm" style={{ marginBottom: 8, fontWeight: 700 }}>
          Đang sở hữu: {life.luxuryCrafts.map((c) => `${c.emoji} ${c.name}`).join(' • ')}
        </div>
      )}

      <div className="list-stack">
        {LUXURY_CRAFTS_CATALOG.map((c) => (
          <button
            key={c.id}
            type="button"
            className="catalog-item-btn"
            onClick={() => {
              soundFX.playCash();
              onBuyCraft(c.id);
            }}
          >
            <div>
              <div className="item-title">
                {c.emoji} {c.name}
              </div>
              <div className="muted-sm">
                Danh tiếng +{c.fameBoost}% • Bảo dưỡng {formatVND(c.annualMaint)}/năm
              </div>
            </div>
            <span className="pill-tag mono-num">{formatVND(c.price)}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

// ======================== 7. DIETS, THERAPIST & LAWSUITS PANEL ========================

interface MindDietLawsuitPanelProps {
  life: LifeState;
  onAction: (act: DietId | 'therapist' | 'file_lawsuit') => void;
}

export const MindDietLawsuitPanel: React.FC<MindDietLawsuitPanelProps> = ({ life, onAction }) => {
  if (life.age < 16 || life.inPrison) return null;

  return (
    <div className="panel-box">
      <div className="panel-box-head">
        <Scale size={18} className="text-jade" />
        <strong>Thực Đơn Ăn Kiêng, Tâm Lý & Khởi Kiện Tòa Dân Sự</strong>
      </div>

      <label className="form-field" style={{ marginBottom: 10 }}>
        <span>Chế độ Ăn uống hàng năm hiện tại</span>
        <select
          value={life.diet}
          onChange={(e) => {
            soundFX.playPop();
            onAction(e.target.value as DietId);
          }}
        >
          {(Object.keys(DIETS_CATALOG) as DietId[]).map((did) => {
            const d = DIETS_CATALOG[did];
            return (
              <option key={did} value={did}>
                {d.emoji} {d.name} ({d.annualCost > 0 ? `${formatVND(d.annualCost)}/năm` : 'Miễn phí'})
              </option>
            );
          })}
        </select>
      </label>

      <div className="list-stack">
        <button
          type="button"
          className="catalog-item-btn"
          onClick={() => {
            soundFX.playPop();
            onAction('therapist');
          }}
        >
          <div>
            <div className="item-title">🛋️ Trị liệu Chuyên gia Tâm lý</div>
            <div className="muted-sm">+16 Hạnh phúc, -28 Áp lực, xóa Suy nhược thần kinh</div>
          </div>
          <span className="pill-tag mono-num">8 tr ₫</span>
        </button>

        <button
          type="button"
          className="catalog-item-btn"
          onClick={() => {
            soundFX.playPop();
            onAction('file_lawsuit');
          }}
        >
          <div>
            <div className="item-title">⚖️ Thuê Luật sư Đâm đơn Khởi kiện Dân sự</div>
            <div className="muted-sm">
              {life.pendingLawsuit
                ? `Vụ kiện nóng: ${life.pendingLawsuit.reason} (Đòi ${formatVND(life.pendingLawsuit.claimAmount)})`
                : 'Kiện đòi bồi thường hợp đồng & danh dự (~380 tr ₫)'}
            </div>
          </div>
          <span className="pill-tag mono-num">Án phí 35 tr</span>
        </button>
      </div>
    </div>
  );
};
