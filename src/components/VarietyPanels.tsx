import React from 'react';
import { formatVND } from '../data/worldData';
import { soundFX } from '../engine/sound';
import {
  ADVANCED_CRIMES_CATALOG,
  goOnWorldVacation,
  performAdvancedCrime,
  performPlasticOrWellness,
  performSocialVarietyAction,
  PLASTIC_WELLNESS_MENU,
  spinDestinyWheel,
  WORLD_DESTINATIONS,
} from '../engine/varietyEngine';
import { LifeState } from '../types/game';

interface VarietyProps {
  life: LifeState;
  onMutateLife: (updater: (prev: LifeState) => LifeState) => void;
}

// ======================== 1. DESTINY WHEEL, 10 VACATIONS & PLASTIC SURGERY / WELLNESS ========================

export const LifestyleVarietyPanel: React.FC<VarietyProps> = ({ life, onMutateLife }) => {
  const spunThisYear = life.actionsTakenThisYear.includes('destiny_wheel');

  return (
    <>
      {/* WHEEL OF DESTINY */}
      <div className="panel-box panel-highlight">
        <div className="panel-box-head">
          <span>🎡</span>
          <div>
            <strong>Vòng Quay Định Mệnh Hàng Năm (BitLife Wheel)</strong>
            <div className="muted-sm">
              Mỗi năm miễn phí 1 lượt quay thử vận mệnh: Đại Cát 100% chỉ số, Thần Tài 350tr hay Ong rượt!
            </div>
          </div>
        </div>
        <button
          type="button"
          className="primary-jade-cta"
          style={{ marginTop: 4 }}
          disabled={spunThisYear || life.inPrison}
          onClick={() => {
            soundFX.playSuccess();
            onMutateLife((s) => spinDestinyWheel(s));
          }}
        >
          {spunThisYear
            ? '🎡 Đã quay Định Mệnh năm nay (Chờ +Tuổi năm sau)'
            : '🎡 QUAY VÒNG QUAY ĐỊNH MỆNH MIỄN PHÍ!'}
        </button>
      </div>

      {/* PLASTIC SURGERY & WELLNESS CLINIC */}
      {life.age >= 18 && (
        <div className="panel-box">
          <div className="panel-box-head">
            <span>💉</span>
            <div>
              <strong>Thẩm Mỹ Viện Hàn Quốc & Y Học Dưỡng Sinh</strong>
              <div className="muted-sm">
                Nâng cấp nhan sắc lên hàng cực phẩm (coi chừng rủi ro bác sĩ tay mơ làm đơ mặt!)
              </div>
            </div>
          </div>
          <div className="list-stack">
            {PLASTIC_WELLNESS_MENU.map((item) => (
              <button
                key={item.id}
                type="button"
                className="catalog-item-btn"
                onClick={() => {
                  soundFX.playPop();
                  onMutateLife((s) => performPlasticOrWellness(s, item.id));
                }}
              >
                <div>
                  <div className="item-title">
                    {item.emoji} {item.name}
                  </div>
                  <div className="muted-sm">
                    {item.looksGain > 0 && `+${item.looksGain}% Nhan sắc `}
                    {item.healthGain > 0 && `+${item.healthGain}% Sức khỏe `}
                    {item.karmaGain ? `+${item.karmaGain}% Nghiệp lành ` : ''}
                    {item.botchRisk > 0 ? `• Rủi ro lỗi ${Math.round(item.botchRisk * 100)}%` : '• An toàn 100%'}
                  </div>
                </div>
                <span className={`pill-tag mono-num ${item.cost === 0 ? 'tag-money' : ''}`}>
                  {item.cost === 0 ? 'Miễn phí' : formatVND(item.cost)}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 10 WORLD & VIETNAM TRAVEL DESTINATIONS */}
      {life.age >= 16 && (
        <div className="panel-box">
          <div className="panel-box-head">
            <span>✈️</span>
            <div>
              <strong>Cẩm Nang Du Lịch 10 Điểm Đến Việt Nam & Thế Giới</strong>
              <div className="muted-sm">
                Xả sạch Stress, hâm nóng tình cảm gia đình & săn kỳ ngộ bất ngờ khắp năm châu!
              </div>
            </div>
          </div>
          <div className="list-stack">
            {WORLD_DESTINATIONS.map((d) => (
              <button
                key={d.id}
                type="button"
                className="catalog-item-btn"
                onClick={() => {
                  soundFX.playCash();
                  onMutateLife((s) => goOnWorldVacation(s, d.id));
                }}
              >
                <div>
                  <div className="item-title">
                    {d.emoji} {d.name}
                  </div>
                  <div className="muted-sm">
                    +{d.happinessGain}% Hạnh phúc • Xả Stress
                    {d.jackpotChance ? ' • ✨ Có cơ hội trúng Lộc lớn!' : ''}
                  </div>
                </div>
                <span className="pill-tag mono-num">{formatVND(d.cost)}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
};

// ======================== 2. BLIND DATE, ELITE MATCHMAKING & SOCIAL PARTIES ========================

export const SocialRomanceVarietyPanel: React.FC<VarietyProps> = ({ life, onMutateLife }) => {
  if (life.age < 18 || life.inPrison) return null;

  return (
    <div className="panel-box panel-rose">
      <div className="panel-box-head">
        <span>💘</span>
        <div>
          <strong>Hẹn Hò Giấu Mặt, Mai Mối Thượng Lưu & Đại Tiệc</strong>
          <div className="muted-sm">
            Thử vận may tình duyên Blind Date hoặc mở đại tiệc gắn kết toàn bộ gia tộc & giới tỷ phú
          </div>
        </div>
      </div>

      <div className="list-stack">
        <button
          type="button"
          className="catalog-item-btn"
          onClick={() => {
            soundFX.playPop();
            onMutateLife((s) => performSocialVarietyAction(s, 'blind_date'));
          }}
        >
          <div>
            <div className="item-title">🎭 Đi Hẹn Hò Giấu Mặt (Blind Date Bí Ẩn)</div>
            <div className="muted-sm">
              32% gặp ngay Đại gia / Tiểu thư ngầm cực phẩm — 18% đụng thánh sống ảo ăn chùa!
            </div>
          </div>
          <span className="pill-tag tag-rose">Miễn phí</span>
        </button>

        <button
          type="button"
          className="catalog-item-btn"
          onClick={() => {
            soundFX.playCash();
            onMutateLife((s) => performSocialVarietyAction(s, 'elite_matchmaking'));
          }}
        >
          <div>
            <div className="item-title">💎 CLB Mai Mối Thượng Lưu Hạng S</div>
            <div className="muted-sm">
              Làm mới danh sách hẹn hò bằng 4 cực phẩm Nhan sắc 86%+ & Tài sản đỉnh cao!
            </div>
          </div>
          <span className="pill-tag tag-money mono-num">35 tr ₫</span>
        </button>

        <button
          type="button"
          className="catalog-item-btn"
          onClick={() => {
            soundFX.playSuccess();
            onMutateLife((s) => performSocialVarietyAction(s, 'family_banquet'));
          }}
        >
          <div>
            <div className="item-title">🥂 Mở Đại Tiệc Sum Họp Đại Gia Tộc</div>
            <div className="muted-sm">Tăng đồng loạt +15% tình cảm với Cha Mẹ, Vợ/Chồng, Con cái & Bạn bè!</div>
          </div>
          <span className="pill-tag mono-num">15 tr ₫</span>
        </button>

        <button
          type="button"
          className="catalog-item-btn"
          onClick={() => {
            soundFX.playSuccess();
            onMutateLife((s) => performSocialVarietyAction(s, 'villa_pool_party'));
          }}
        >
          <div>
            <div className="item-title">🎉 Tiệc Bể Bơi Biệt Thự & Kết Giao Tinh Hoa</div>
            <div className="muted-sm">+12% Danh tiếng, Xả sạch Stress & kết nghĩa thêm 1 Bạn Thân Nhà đầu tư!</div>
          </div>
          <span className="pill-tag tag-money mono-num">45 tr ₫</span>
        </button>
      </div>
    </div>
  );
};

// ======================== 3. 6 ADVANCED BITLIFE CRIME CAPERS ========================

export const CrimeVarietyPanel: React.FC<VarietyProps> = ({ life, onMutateLife }) => {
  if (life.age < 15 || life.inPrison) return null;

  return (
    <div className="panel-box">
      <div className="panel-box-head">
        <span>🥷</span>
        <div>
          <strong>Phi Vụ Đạo Chích, Tranh Giả & Tội Phạm Công Nghệ Cao</strong>
          <div className="muted-sm">
            Các phi vụ trứ danh của BitLife — Trí tuệ càng cao tỉ lệ Hack Crypto & Vẽ tranh giả càng mượt!
          </div>
        </div>
      </div>

      <div className="list-stack">
        {ADVANCED_CRIMES_CATALOG.map((c) => (
          <button
            key={c.id}
            type="button"
            className="catalog-item-btn"
            onClick={() => {
              soundFX.playDanger();
              onMutateLife((s) => performAdvancedCrime(s, c.id));
            }}
          >
            <div>
              <div className="item-title">
                {c.emoji} {c.name}
              </div>
              <div className="muted-sm">
                Mẻ lưới: {formatVND(c.minLoot)} – {formatVND(c.maxLoot)} • Khung rủi ro: {c.jailYears} năm
              </div>
            </div>
            <span className="pill-tag tag-danger">Ra tay</span>
          </button>
        ))}
      </div>
    </div>
  );
};
