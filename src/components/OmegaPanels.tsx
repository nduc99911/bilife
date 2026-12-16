import React from 'react';
import {
  HAUNTED_PROPERTIES_CATALOG,
  JEWELRY_CATALOG,
  PRIVATE_ISLANDS_CATALOG,
  RACING_CIRCUITS,
  STREET_HUSTLES,
} from '../data/omegaData';
import { formatVND } from '../data/worldData';
import {
  buyOrUseJewelry,
  generatePeersIfNeeded,
  interactWithWorkplacePeer,
  manageHauntedEstate,
  manageOwnedCasino,
  managePrivateIslands,
  manageProRacing,
  manageVampireMode,
  performStreetOrLabOrSalon,
} from '../engine/omegaEngine';
import { soundFX } from '../engine/sound';
import { LifeState } from '../types/game';

interface MutatePanelProps {
  life: LifeState;
  onMutateLife: (updater: (prev: LifeState) => LifeState) => void;
}

// ======================== 1. PEERS ROSTER (BOSS, COWORKERS & CLASSMATES) ========================

export const PeersRosterPanel: React.FC<MutatePanelProps> = ({ life, onMutateLife }) => {
  const peers = life.peers && life.peers.length > 0 ? life.peers : generatePeersIfNeeded(life);
  if (peers.length === 0) return null;

  const isSchool = life.age >= 6 && (life.age < 18 || life.education === 'university_enrolled');

  return (
    <div className="panel-box">
      <div className="panel-box-head">
        <span>{isSchool ? '🏫' : '🏢'}</span>
        <div>
          <strong>
            {isSchool
              ? 'Giáo viên Chủ nhiệm & Bạn học cùng lớp'
              : 'Sếp Trực tiếp & Đồng nghiệp phòng ban'}
          </strong>
          <div className="muted-sm">
            Lấy lòng Sếp để tăng KPI thăng tiến, kết nghĩa Bạn Thân hoặc tố cáo đối thủ lên HR
          </div>
        </div>
      </div>

      <div className="list-stack">
        {peers.map((peer) => {
          const icon = peer.role === 'boss' ? '👔' : peer.role === 'classmate' ? '🎒' : '💼';
          return (
            <div key={peer.id} className="market-card">
              <div className="market-top">
                <div>
                  <div className="item-title">
                    {icon} {peer.name}
                  </div>
                  <div className="muted-sm">
                    {peer.title} • Thiện cảm: <strong>{peer.relationship}%</strong> • Khắt khe:{' '}
                    {peer.strictness}%
                  </div>
                </div>
                <span className={`pill-tag ${peer.relationship >= 75 ? 'tag-done' : ''}`}>
                  {peer.role === 'boss' ? 'Cấp trên' : 'Đồng môn'}
                </span>
              </div>
              <div className="mini-progress-track" style={{ margin: '6px 0 8px' }}>
                <div
                  className="mini-progress-fill"
                  style={{
                    width: `${peer.relationship}%`,
                    background:
                      peer.relationship >= 60
                        ? 'var(--bitlife-green, #2ecc71)'
                        : peer.relationship >= 30
                          ? '#f39c12'
                          : '#e74c3c',
                  }}
                />
              </div>
              <div
                className="person-actions-grid"
                style={{ padding: 0, border: 'none', background: 'transparent' }}
              >
                <button
                  type="button"
                  onClick={() => {
                    soundFX.playPop();
                    onMutateLife((s) => interactWithWorkplacePeer(s, peer.id, 'flatter'));
                  }}
                >
                  ☕ Nịnh & Biếu quà
                </button>
                <button
                  type="button"
                  onClick={() => {
                    soundFX.playSuccess();
                    onMutateLife((s) => interactWithWorkplacePeer(s, peer.id, 'befriend'));
                  }}
                >
                  🌟 Kết Bạn Thân
                </button>
                <button
                  type="button"
                  className="danger-text"
                  onClick={() => {
                    soundFX.playDanger();
                    onMutateLife((s) => interactWithWorkplacePeer(s, peer.id, 'sabotage_hr'));
                  }}
                >
                  📋 Tố lên Nhân sự
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ======================== 2. VAMPIRE IMMORTALITY & SALON / TATTOO ========================

export const VampireAndSalonPanel: React.FC<MutatePanelProps> = ({ life, onMutateLife }) => {
  const vamp = life.vampire;

  return (
    <>
      <div className="panel-box">
        <div className="panel-box-head">
          <span>💇</span>
          <div>
            <strong>Salon Tóc, Spa Thảo Dược & Xăm Nghệ Thuật</strong>
            <div className="muted-sm">
              Số hình xăm đang sở hữu: <strong className="mono-num">{life.tattoosCount ?? 0}</strong>
            </div>
          </div>
        </div>
        <button
          type="button"
          className="catalog-item-btn"
          disabled={life.age < 16 || life.inPrison}
          onClick={() => {
            soundFX.playPop();
            onMutateLife((s) => performStreetOrLabOrSalon(s, 'tattoo_spa'));
          }}
        >
          <div>
            <div className="item-title">✨ Combo Tạo Kiểu Tóc, Tắm Spa & Xăm Mình</div>
            <div className="muted-sm">+7 Nhan sắc, +9 Hạnh phúc, Xả -12% Stress (Từ 16 tuổi)</div>
          </div>
          <span className="pill-tag mono-num">4,5 tr ₫</span>
        </button>
      </div>

      <div className="panel-box panel-danger">
        <div className="panel-box-head">
          <span>🦇</span>
          <div>
            <strong>Huyết Tộc Ma Cà Rồng Bất Tử (Vampire Mode)</strong>
            <div className="muted-sm">
              {vamp?.isVampire
                ? `${vamp.vampireRank} • Quyến thuộc: ${vamp.familiarsCount} (+${formatVND(vamp.familiarsCount * 35_000_000)}/năm)`
                : 'Trẻ mãi không già, miễn nhiễm cái chết tuổi tác & thống lĩnh quân đoàn bóng đêm'}
            </div>
          </div>
        </div>

        {!vamp?.isVampire ? (
          <button
            type="button"
            className="catalog-item-btn"
            disabled={life.age < 18 || life.inPrison}
            onClick={() => {
              soundFX.playDanger();
              onMutateLife((s) => manageVampireMode(s, 'awaken'));
            }}
          >
            <div>
              <div className="item-title">🩸 Cử hành Nghi lễ Đánh thức Huyết Tổ Bất Tử</div>
              <div className="muted-sm">
                Bất tử trước tuổi già! Cảnh báo: Phải đi săn đêm để kìm hãm Cơn khát máu
              </div>
            </div>
            <span className="pill-tag tag-danger mono-num">66 tr ₫</span>
          </button>
        ) : (
          <div className="list-stack">
            <div className="market-card">
              <div className="market-top">
                <span>🩸 Cơn khát máu Huyết Tộc</span>
                <strong
                  className={`mono-num ${vamp.bloodThirst >= 70 ? 'text-danger' : 'text-jade'}`}
                >
                  {vamp.bloodThirst}%
                </strong>
              </div>
              <div className="mini-progress-track" style={{ marginTop: 6 }}>
                <div
                  className="mini-progress-fill"
                  style={{
                    width: `${vamp.bloodThirst}%`,
                    background: vamp.bloodThirst >= 70 ? '#e11d48' : '#8b5cf6',
                  }}
                />
              </div>
              <div className="muted-sm" style={{ marginTop: 4 }}>
                Sống qua: <strong>{vamp.centuriesLived} thế kỷ</strong> • Nếu khát máu ≥ 85% sẽ khô
                cạn sinh lực!
              </div>
            </div>

            <button
              type="button"
              className="catalog-item-btn"
              onClick={() => {
                soundFX.playCash();
                onMutateLife((s) => manageVampireMode(s, 'hunt'));
              }}
            >
              <div>
                <div className="item-title">🦇 Sải cánh Săn Đêm giải tỏa Cơn khát máu</div>
                <div className="muted-sm">Hồi 100% Sinh lực, Khát máu về 0% & thu chiến lợi phẩm đêm</div>
              </div>
              <span className="pill-tag tag-danger">Đi săn</span>
            </button>

            <button
              type="button"
              className="catalog-item-btn"
              onClick={() => {
                soundFX.playSuccess();
                onMutateLife((s) => manageVampireMode(s, 'turn_familiar'));
              }}
            >
              <div>
                <div className="item-title">🕯️ Ban Huyết Ấn thu phục Quyến thuộc mới</div>
                <div className="muted-sm">Mỗi Quyến thuộc cống nạp +35 tr ₫/năm & thăng bậc Chúa Tể</div>
              </div>
              <span className="pill-tag">+35tr/năm</span>
            </button>

            <button
              type="button"
              className="catalog-item-btn"
              onClick={() => {
                soundFX.playPop();
                onMutateLife((s) => manageVampireMode(s, 'cure'));
              }}
            >
              <div>
                <div className="item-title">☀️ Uống Thánh Thủy Thái Dương hoàn dương</div>
                <div className="muted-sm">Hóa giải lời nguyền Ma Cà Rồng, trở lại làm con người</div>
              </div>
              <span className="pill-tag mono-num">250 tr ₫</span>
            </button>
          </div>
        )}
      </div>
    </>
  );
};

// ======================== 3. CASINO OWNER & PRO F1 RACING GARAGE ========================

export const CasinoOwnerAndRacingPanel: React.FC<MutatePanelProps> = ({ life, onMutateLife }) => {
  const cas = life.ownedCasino;
  const gar = life.racingGarage;

  return (
    <>
      {/* OWNED CASINO EMPIRE */}
      <div className="panel-box panel-highlight">
        <div className="panel-box-head">
          <span>🎰</span>
          <div>
            <strong>
              {cas ? `Tổ Hợp ${cas.casinoName} (Cấp ${cas.tablesLevel}/5)` : 'Làm Chủ Sòng Bạc Hoàng Gia'}
            </strong>
            <div className="muted-sm">
              {cas
                ? `Lãi năm qua: ${cas.lastYearProfit >= 0 ? `+${formatVND(cas.lastYearProfit)}` : formatVND(cas.lastYearProfit)} • Sảnh VIP: ${cas.vipLoungeOpen ? 'Đã mở' : 'Chưa mở'}`
                : 'Thay vì đánh bạc, hãy làm Nhà Cái thu phế hàng tỷ đồng mỗi năm!'}
            </div>
          </div>
        </div>

        {!cas ? (
          <button
            type="button"
            className="catalog-item-btn"
            onClick={() => {
              soundFX.playCash();
              onMutateLife((s) => manageOwnedCasino(s, 'open'));
            }}
          >
            <div>
              <div className="item-title">🏛️ Xin giấy phép & Xây Tổ Hợp Casino Quốc Tế</div>
              <div className="muted-sm">Tự động in dòng tiền lợi nhuận Nhà Cái mỗi năm</div>
            </div>
            <span className="pill-tag tag-money mono-num">12 tỷ ₫</span>
          </button>
        ) : (
          <div className="list-stack">
            <div className="muted-sm" style={{ fontWeight: 700 }}>
              Chỉnh thuật toán Tỉ lệ thắng Nhà Cái (House Edge):
            </div>
            <div className="segmented-three">
              <button
                type="button"
                className={cas.houseEdge === 'fair' ? 'seg-active' : ''}
                onClick={() => onMutateLife((s) => manageOwnedCasino(s, 'edge_fair'))}
              >
                ⚖️ Công bằng
              </button>
              <button
                type="button"
                className={cas.houseEdge === 'high' ? 'seg-active' : ''}
                onClick={() => onMutateLife((s) => manageOwnedCasino(s, 'edge_high'))}
              >
                💰 Phế cao
              </button>
              <button
                type="button"
                className={cas.houseEdge === 'rigged' ? 'seg-active' : ''}
                onClick={() => onMutateLife((s) => manageOwnedCasino(s, 'edge_rigged'))}
              >
                😈 Chỉnh Bịp
              </button>
            </div>

            <button
              type="button"
              className="catalog-item-btn"
              disabled={cas.tablesLevel >= 5}
              onClick={() => {
                soundFX.playCash();
                onMutateLife((s) => manageOwnedCasino(s, 'upgrade'));
              }}
            >
              <span>🎲 Mở rộng Bàn Baccarat, Roulette & An ninh (Cấp {cas.tablesLevel}/5)</span>
              <span className="pill-tag mono-num">
                {cas.tablesLevel >= 5 ? 'Tối đa' : '2,5 tỷ ₫'}
              </span>
            </button>

            {!cas.vipLoungeOpen && (
              <button
                type="button"
                className="catalog-item-btn"
                onClick={() => {
                  soundFX.playSuccess();
                  onMutateLife((s) => manageOwnedCasino(s, 'vip'));
                }}
              >
                <span>🐋 Khai trương Sảnh Cá Voi VIP Tỷ Phú (x1.55 Lợi nhuận)</span>
                <span className="pill-tag tag-money mono-num">4,5 tỷ ₫</span>
              </button>
            )}
          </div>
        )}
      </div>

      {/* PRO RACING GARAGE */}
      <div className="panel-box">
        <div className="panel-box-head">
          <span>🏎️</span>
          <div>
            <strong>
              {gar
                ? `Garage:${gar.carName} (Turbo Cấp ${gar.tuningLevel}/5)`
                : 'Đội Đua Xe Độ & Công Thức 1 (Racing Pack)'}
            </strong>
            <div className="muted-sm">
              {gar
                ? `Cúp vô địch: ${gar.trophiesWon} 🏆 • Tổng tiền thưởng: ${formatVND(gar.careerEarnings)}`
                : 'Độ động cơ Turbo, chinh phục Đại Nam Circuit tới Giải F1 World Grand Prix!'}
            </div>
          </div>
        </div>

        {!gar ? (
          <button
            type="button"
            className="catalog-item-btn"
            onClick={() => {
              soundFX.playCash();
              onMutateLife((s) => manageProRacing(s, 'buy_car'));
            }}
          >
            <div>
              <div className="item-title">🏎️ Lập Đội Đua & Tậu Chiến Mã Nissan GT-R Nismo</div>
              <div className="muted-sm">Mở khóa nâng cấp động cơ & 3 giải đua chuyên nghiệp</div>
            </div>
            <span className="pill-tag tag-money mono-num">950 tr ₫</span>
          </button>
        ) : (
          <div className="list-stack">
            <button
              type="button"
              className="catalog-item-btn"
              disabled={gar.tuningLevel >= 5}
              onClick={() => {
                soundFX.playPop();
                onMutateLife((s) => manageProRacing(s, 'tune'));
              }}
            >
              <div>
                <div className="item-title">
                  🔧 Độ Động Cơ Twin-Turbo & Khí Động Học (Cấp {gar.tuningLevel}/5)
                </div>
                <div className="muted-sm">Tăng mạnh tỉ lệ về Nhất & mở khóa trường đua FIA F1</div>
              </div>
              <span className="pill-tag mono-num">
                {gar.tuningLevel >= 5 ? 'Full Cấp 5' : formatVND(gar.tuningLevel * 350_000_000)}
              </span>
            </button>

            {RACING_CIRCUITS.map((cir) => (
              <button
                key={cir.id}
                type="button"
                className="catalog-item-btn"
                onClick={() => {
                  soundFX.playSuccess();
                  onMutateLife((s) => manageProRacing(s, cir.id));
                }}
              >
                <div>
                  <div className="item-title">
                    {cir.emoji} {cir.name}
                  </div>
                  <div className="muted-sm">
                    Yêu cầu Turbo Cấp {cir.minTuning}/5 • Giải thưởng:{' '}
                    <strong className="text-jade">{formatVND(cir.prizePool)}</strong>
                  </div>
                </div>
                <span className="pill-tag tag-money mono-num">Lệ phí {formatVND(cir.entryFee)}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

// ======================== 4. HAUNTED REAL ESTATE FLIPPING ========================

export const HauntedRealEstatePanel: React.FC<MutatePanelProps> = ({ life, onMutateLife }) => {
  return (
    <div className="panel-box">
      <div className="panel-box-head">
        <span>👻</span>
        <div>
          <strong>Sàn Biệt Thự Ma Ám Giá Rẻ & Trừ Tà Lướt Sóng</strong>
          <div className="muted-sm">
            Mua dinh thự ma ám giá hời, gọi hồn tìm kho báu hoặc mời Pháp sư trừ tà tăng vọt +85% giá!
          </div>
        </div>
      </div>

      {life.hauntedProperties.length > 0 && (
        <div className="list-stack" style={{ marginBottom: 12 }}>
          {life.hauntedProperties.map((hp) => (
            <div key={hp.uid} className="market-card">
              <div className="market-top">
                <div>
                  <div className="item-title">
                    {hp.emoji} {hp.name}
                  </div>
                  <div className="muted-sm">
                    {hp.hauntLevel > 0
                      ? `👻 Đang ám: ${hp.ghostName} (Âm khí ${hp.hauntLevel}%)`
                      : '✨ Đã thanh tẩy sạch bóng âm khí — Biệt thự nghỉ dưỡng đắt giá!'}
                  </div>
                  <div className="muted-sm">
                    Định giá hiện tại: <strong className="mono-num text-jade">{formatVND(hp.currentValue)}</strong>
                  </div>
                </div>
              </div>

              <div
                className="person-actions-grid"
                style={{ marginTop: 8, padding: 0, border: 'none', background: 'transparent' }}
              >
                {hp.hauntLevel > 0 && (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        soundFX.playPop();
                        onMutateLife((s) => manageHauntedEstate(s, 'summon', hp.uid));
                      }}
                    >
                      🕯️ Gọi hồn tìm vàng
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        soundFX.playSuccess();
                        onMutateLife((s) => manageHauntedEstate(s, 'exorcise', hp.uid));
                      }}
                    >
                      ☯️ Trừ tà (+85% giá)
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => {
                    soundFX.playCash();
                    onMutateLife((s) => manageHauntedEstate(s, 'sell', hp.uid));
                  }}
                >
                  💰 Bán chốt lời
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="list-stack">
        {HAUNTED_PROPERTIES_CATALOG.map((cat) => (
          <button
            key={cat.id}
            type="button"
            className="catalog-item-btn"
            onClick={() => {
              soundFX.playCash();
              onMutateLife((s) => manageHauntedEstate(s, 'buy', cat.id));
            }}
          >
            <div>
              <div className="item-title">
                {cat.emoji} {cat.name}
              </div>
              <div className="muted-sm">
                {cat.ghostName} • Âm khí {cat.hauntLevel}%
              </div>
            </div>
            <span className="pill-tag tag-danger mono-num">{formatVND(cat.discountedPrice)}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

// ======================== 5. JEWELRY (FAKE VS REAL DIAMOND) & PRIVATE ISLANDS ========================

export const IslandsAndJewelryPanel: React.FC<MutatePanelProps> = ({ life, onMutateLife }) => {
  const hasPartner = life.relationships.some((r) => r.role === 'partner' && r.alive);

  return (
    <>
      {/* JEWELRY & PROPOSAL RINGS */}
      <div className="panel-box panel-highlight">
        <div className="panel-box-head">
          <span>💎</span>
          <div>
            <strong>Tiệm Kim Hoàn Hoàng Gia & Nhẫn Cầu Hôn</strong>
            <div className="muted-sm">
              Sắm Kim cương thật (hoặc Nhẫn thủy tinh giả 850k cực liều) để mang đi Cầu hôn Người yêu!
            </div>
          </div>
        </div>

        {life.jewelry.length > 0 && (
          <div className="list-stack" style={{ marginBottom: 12 }}>
            {life.jewelry.map((j) => (
              <div key={j.uid} className="market-card">
                <div className="market-top">
                  <div>
                    <div className="item-title">
                      {j.emoji} {j.name} ({j.carats} ct)
                    </div>
                    <div className="muted-sm">
                      {j.isFake ? '⚠️ Hàng thủy tinh mỹ ký giả kim cương' : '✨ Bảo chứng Kim cương GIA thật'} •
                      Giá trị thực: <strong className="mono-num">{formatVND(j.trueValue)}</strong>
                    </div>
                  </div>
                </div>
                <div className="btn-row-two" style={{ marginTop: 8 }}>
                  <button
                    type="button"
                    className="small-solid-btn"
                    disabled={!hasPartner}
                    title={hasPartner ? 'Cầu hôn người yêu' : 'Cần có Người yêu đang hẹn hò'}
                    onClick={() => {
                      soundFX.playSuccess();
                      onMutateLife((s) => buyOrUseJewelry(s, 'propose_ring', j.uid));
                    }}
                  >
                    💍 Cầu hôn Người yêu
                  </button>
                  <button
                    type="button"
                    className="small-outline-btn"
                    onClick={() => {
                      soundFX.playCash();
                      onMutateLife((s) => buyOrUseJewelry(s, 'sell', j.uid));
                    }}
                  >
                    Bán trang sức
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="list-stack">
          {JEWELRY_CATALOG.map((item) => (
            <button
              key={item.id}
              type="button"
              className="catalog-item-btn"
              onClick={() => {
                soundFX.playCash();
                onMutateLife((s) => buyOrUseJewelry(s, 'buy', item.id));
              }}
            >
              <div>
                <div className="item-title">
                  {item.emoji} {item.name}
                </div>
                <div className="muted-sm">
                  {item.carats} Carat • {item.isFake ? 'Hàng giả dễ bị bóc mẽ!' : 'Đẳng cấp thượng lưu +5 Nhan sắc'}
                </div>
              </div>
              <span className="pill-tag tag-money mono-num">{formatVND(item.price)}</span>
            </button>
          ))}
        </div>
      </div>

      {/* PRIVATE ISLANDS & 6-STAR RESORTS */}
      <div className="panel-box">
        <div className="panel-box-head">
          <span>🏝️</span>
          <div>
            <strong>Quần Đảo Tư Nhân Tỷ Phú & Resort 6 Sao</strong>
            <div className="muted-sm">
              Mua đứt hòn đảo riêng, xây Resort siêu sang thu tiền tỷ mỗi năm & bay ra đảo nghỉ dưỡng!
            </div>
          </div>
        </div>

        {life.privateIslands.length > 0 && (
          <div className="list-stack" style={{ marginBottom: 12 }}>
            {life.privateIslands.map((isle) => {
              const cat = PRIVATE_ISLANDS_CATALOG.find((c) => c.id === isle.catalogId);
              return (
                <div key={isle.uid} className="market-card">
                  <div className="market-top">
                    <div>
                      <div className="item-title">
                        {isle.emoji} {isle.name}
                      </div>
                      <div className="muted-sm">
                        Định giá: <strong className="mono-num text-jade">{formatVND(isle.currentValue)}</strong>{' '}
                        (+5%/năm)
                      </div>
                      <div className="muted-sm">
                        {isle.hasResortBuilt
                          ? `🏨 Đang khai thác Resort 6 Sao (+${formatVND(isle.annualResortIncome)}/năm)`
                          : 'Chưa xây dựng Tổ hợp Resort nghỉ dưỡng'}
                      </div>
                    </div>
                  </div>
                  <div
                    className="person-actions-grid"
                    style={{ marginTop: 8, padding: 0, border: 'none', background: 'transparent' }}
                  >
                    {!isle.hasResortBuilt && (
                      <button
                        type="button"
                        onClick={() => {
                          soundFX.playCash();
                          onMutateLife((s) => managePrivateIslands(s, 'build_resort', isle.uid));
                        }}
                      >
                        🏨 Xây Resort ({cat ? formatVND(cat.resortBuildCost) : ''})
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        soundFX.playSuccess();
                        onMutateLife((s) => managePrivateIslands(s, 'vacation', isle.uid));
                      }}
                    >
                      🏖️ Ra đảo nghỉ mát
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        soundFX.playCash();
                        onMutateLife((s) => managePrivateIslands(s, 'sell', isle.uid));
                      }}
                    >
                      💰 Bán Đảo
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <div className="list-stack">
          {PRIVATE_ISLANDS_CATALOG.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className="catalog-item-btn"
              onClick={() => {
                soundFX.playCash();
                onMutateLife((s) => managePrivateIslands(s, 'buy', cat.id));
              }}
            >
              <div>
                <div className="item-title">
                  {cat.emoji} {cat.name}
                </div>
                <div className="muted-sm">
                  Tiềm năng Resort: +{formatVND(cat.annualResortIncome)}/năm
                </div>
              </div>
              <span className="pill-tag tag-money mono-num">{formatVND(cat.price)}</span>
            </button>
          ))}
        </div>
      </div>
    </>
  );
};

// ======================== 6. STREET HUSTLER & UNDERGROUND DEALER LAB ========================

export const StreetHustlerAndLabPanel: React.FC<MutatePanelProps> = ({ life, onMutateLife }) => {
  const lab = life.undergroundLab;

  return (
    <>
      <div className="panel-box">
        <div className="panel-box-head">
          <span>🎸</span>
          <div>
            <strong>Mưu Sinh & Mánh Khóe Vỉa Hè (Street Hustler)</strong>
            <div className="muted-sm">Hát rong nghệ sĩ chân chính hoặc bày trò tráo 3 ly vỉa hè (Từ 14 tuổi)</div>
          </div>
        </div>
        <div className="list-stack">
          {STREET_HUSTLES.map((h) => (
            <button
              key={h.id}
              type="button"
              className="catalog-item-btn"
              disabled={life.age < 14}
              onClick={() => {
                soundFX.playCash();
                onMutateLife((s) => performStreetOrLabOrSalon(s, h.id));
              }}
            >
              <div>
                <div className="item-title">
                  {h.emoji} {h.name}
                </div>
                <div className="muted-sm">
                  Thu nhập: {formatVND(h.payRange[0])} – {formatVND(h.payRange[1])}{' '}
                  {h.policeRisk > 0 ? '• ⚠️ Rủi ro Công an tóm!' : '• An toàn hợp pháp'}
                </div>
              </div>
              <span className={`pill-tag ${h.policeRisk > 0 ? 'tag-danger' : 'tag-money'}`}>
                Ra phố
              </span>
            </button>
          ))}
        </div>
      </div>

      {life.age >= 18 && (
        <div className="panel-box panel-danger">
          <div className="panel-box-head">
            <span>🧪</span>
            <div>
              <strong>
                {lab
                  ? `${lab.labName} (Địa bàn: ${lab.territoryCount}/5)`
                  : 'Xưởng Điều Chế & Phân Phối Ngầm (Dealer Pack)'}
              </strong>
              <div className="muted-sm">
                {lab
                  ? `🚨 Độ nóng Cảnh sát Đặc nhiệm theo dõi (Heat): ${lab.heatLevel}%`
                  : 'Lợi nhuận tiền mặt trăm triệu mỗi mẻ nhưng nguy cơ bóc lịch 8 năm!'}
              </div>
            </div>
          </div>

          {!lab ? (
            <button
              type="button"
              className="catalog-item-btn"
              onClick={() => {
                soundFX.playDanger();
                onMutateLife((s) => performStreetOrLabOrSalon(s, 'open_lab'));
              }}
            >
              <span>🧪 Lén dựng Xưởng Điều Chế Ngầm vùng ven</span>
              <span className="pill-tag tag-danger mono-num">350 tr ₫</span>
            </button>
          ) : (
            <div className="list-stack">
              <div className="mini-progress-track">
                <div
                  className="mini-progress-fill"
                  style={{
                    width: `${lab.heatLevel}%`,
                    background: lab.heatLevel >= 60 ? '#e11d48' : '#f59e0b',
                  }}
                />
              </div>
              <button
                type="button"
                className="catalog-item-btn"
                onClick={() => {
                  soundFX.playCash();
                  onMutateLife((s) => performStreetOrLabOrSalon(s, 'run_lab_batch'));
                }}
              >
                <div>
                  <div className="item-title">🚚 Xuất xưởng Lô hàng Ngầm phủ sóng {lab.territoryCount} địa bàn</div>
                  <div className="muted-sm">
                    Thu ngay hàng trăm triệu — mỗi chuyến làm tăng +18% Độ nóng truy nã!
                  </div>
                </div>
                <span className="pill-tag tag-danger">Đánh mẻ lớn</span>
              </button>
            </div>
          )}
        </div>
      )}
    </>
  );
};
