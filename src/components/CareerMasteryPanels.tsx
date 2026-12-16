import React from 'react';
import { Briefcase, Crown } from 'lucide-react';
import { BUSINESS_INDUSTRIES } from '../data/expansionData';
import { CAREER_TRACKS, formatVND } from '../data/worldData';
import {
  CeoExecutiveAction,
  getProfessionSpecificActions,
  performCeoExecutiveAction,
  performProfessionSpecificAction,
  performWorkplaceRealLifeAction,
} from '../engine/careerMasteryEngine';
import { soundFX } from '../engine/sound';
import { LifeState, PricingStrategy } from '../types/game';

// ============================================================================
// 1. REAL-WORLD 18-FUNCTION CEO EXECUTIVE COCKPIT PANEL
// ============================================================================

interface CeoCockpitProps {
  life: LifeState;
  onSetBusinessPricing: (pricing: PricingStrategy) => void;
  onCycleBusinessMarketing: () => void;
  onExpandBusiness: () => void;
  onLaunchProduct: () => void;
  onSellBusiness: () => void;
  onMutateLife: (updater: (prev: LifeState) => LifeState) => void;
}

export const CeoExecutiveCockpitPanel: React.FC<CeoCockpitProps> = ({
  life,
  onSetBusinessPricing,
  onCycleBusinessMarketing,
  onExpandBusiness,
  onLaunchProduct,
  onSellBusiness,
  onMutateLife,
}) => {
  const biz = life.business;
  if (!biz) return null;

  const ind = BUSINESS_INDUSTRIES.find((b) => b.id === biz.industryId);
  const branchBase = ind?.branchCost ?? 400_000_000;
  const supplier = biz.supplierTier ?? 'standard';
  const prodMode = biz.productionMode ?? 'normal';
  const autoLvl = biz.automationLevel ?? 0;
  const morale = biz.employeeMorale ?? 75;

  const exec = (act: CeoExecutiveAction) => {
    onMutateLife((s) => performCeoExecutiveAction(s, act));
  };

  const autoCost = Math.round(branchBase * (0.55 + autoLvl * 0.35));
  const teambuildCost = Math.max(15_000_000, Math.round(branchBase * 0.08 * Math.min(5, biz.branches)));
  const esopCost = Math.max(30_000_000, Math.round(branchBase * 0.16 * Math.min(6, biz.branches)));
  const headhuntCost = Math.max(50_000_000, Math.round(branchBase * 0.35));
  const acquireCost = Math.round(branchBase * 2.4);
  const exportCost = Math.round(branchBase * 1.5);
  const big4Cost = Math.max(40_000_000, Math.round(branchBase * 0.25));
  const ipoCash = Math.round(biz.valuation * 0.35);
  const divCash = Math.round(biz.valuation * 0.1);

  return (
    <div className="panel-box panel-highlight">
      <div className="panel-box-head">
        <Crown size={20} className="text-gold" />
        <div style={{ minWidth: 0, flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
            <strong>
              {biz.emoji} {biz.companyName}
            </strong>
            {biz.isPublicIPO && <span className="pill-tag tag-done">🔔 Đã IPO Sàn CK</span>}
            {biz.globalExportOpen && <span className="pill-tag tag-money">🌍 Xuất khẩu</span>}
            {biz.big4Audited && <span className="pill-tag">🛡️ Big4</span>}
          </div>
          <div className="muted-sm">
            {ind?.name ?? 'Tập đoàn Đa ngành'} • Hoạt động {biz.yearsActive} năm
          </div>
        </div>
      </div>

      {/* 6-BOX CORPORATE KPI DASHBOARD */}
      <div className="tomb-stats-grid" style={{ marginBottom: 10 }}>
        <div className="tomb-stat-box">
          <span>{biz.isPublicIPO ? 'Vốn hóa Sàn CK' : 'Định giá M&A'}</span>
          <strong className="mono-num text-jade">{formatVND(biz.valuation)}</strong>
        </div>
        <div className="tomb-stat-box">
          <span>Lãi ròng năm qua</span>
          <strong
            className={`mono-num ${biz.lastYearProfit >= 0 ? 'text-jade' : 'text-danger'}`}
          >
            {biz.lastYearProfit >= 0
              ? `+${formatVND(biz.lastYearProfit)}`
              : formatVND(biz.lastYearProfit)}
          </strong>
        </div>
        <div className="tomb-stat-box">
          <span>Quy mô Hệ thống</span>
          <strong className="mono-num">{biz.branches} cơ sở / nhà máy</strong>
        </div>
        <div className="tomb-stat-box">
          <span>Chất lượng • Uy tín</span>
          <strong className="mono-num">
            {biz.productQuality}% • {biz.brandReputation}%
          </strong>
        </div>
        <div className="tomb-stat-box">
          <span>Tinh thần Nhân sự</span>
          <strong className={`mono-num ${morale >= 60 ? 'text-jade' : 'text-danger'}`}>
            {morale}%
          </strong>
        </div>
        <div className="tomb-stat-box">
          <span>Tự động hóa AI</span>
          <strong className="mono-num text-cobalt">
            Cấp {autoLvl}/5 (-{autoLvl * 5}% CP)
          </strong>
        </div>
      </div>

      {/* 1. PRICING STRATEGY */}
      <div className="muted-sm" style={{ fontWeight: 800, marginBottom: 4 }}>
        1. Chiến lược Định giá Sản phẩm:
      </div>
      <div className="segmented-three" style={{ marginBottom: 10 }}>
        <button
          type="button"
          className={biz.pricing === 'budget' ? 'seg-active' : ''}
          onClick={() => {
            soundFX.playPop();
            onSetBusinessPricing('budget');
          }}
        >
          Bình dân
        </button>
        <button
          type="button"
          className={biz.pricing === 'balanced' ? 'seg-active' : ''}
          onClick={() => {
            soundFX.playPop();
            onSetBusinessPricing('balanced');
          }}
        >
          Cân bằng
        </button>
        <button
          type="button"
          className={biz.pricing === 'premium' ? 'seg-active' : ''}
          onClick={() => {
            soundFX.playPop();
            onSetBusinessPricing('premium');
          }}
        >
          Cao cấp
        </button>
      </div>

      {/* 2. SUPPLIER TIER */}
      <div className="muted-sm" style={{ fontWeight: 800, marginBottom: 4 }}>
        2. Nguồn Nhà Cung Ứng Nguyên Liệu:
      </div>
      <div className="segmented-three" style={{ marginBottom: 10 }}>
        <button
          type="button"
          className={supplier === 'cheap' ? 'seg-active' : ''}
          onClick={() => {
            soundFX.playPop();
            exec({ type: 'set_supplier', tier: 'cheap' });
          }}
        >
          Giá rẻ (-14%)
        </button>
        <button
          type="button"
          className={supplier === 'standard' ? 'seg-active' : ''}
          onClick={() => {
            soundFX.playPop();
            exec({ type: 'set_supplier', tier: 'standard' });
          }}
        >
          Chuẩn ISO
        </button>
        <button
          type="button"
          className={supplier === 'imported' ? 'seg-active' : ''}
          onClick={() => {
            soundFX.playPop();
            exec({ type: 'set_supplier', tier: 'imported' });
          }}
        >
          Nhập Đức/Nhật
        </button>
      </div>

      {/* 3. PRODUCTION PLAN */}
      <div className="muted-sm" style={{ fontWeight: 800, marginBottom: 4 }}>
        3. Kế Hoạch Công Suất Nhà Máy:
      </div>
      <div className="segmented-three" style={{ marginBottom: 12 }}>
        <button
          type="button"
          className={prodMode === 'conservative' ? 'seg-active' : ''}
          onClick={() => {
            soundFX.playPop();
            exec({ type: 'set_production', mode: 'conservative' });
          }}
        >
          Cầm chừng
        </button>
        <button
          type="button"
          className={prodMode === 'normal' ? 'seg-active' : ''}
          onClick={() => {
            soundFX.playPop();
            exec({ type: 'set_production', mode: 'normal' });
          }}
        >
          Chuẩn 100%
        </button>
        <button
          type="button"
          className={prodMode === 'overdrive' ? 'seg-active' : ''}
          onClick={() => {
            soundFX.playPop();
            exec({ type: 'set_production', mode: 'overdrive' });
          }}
        >
          3 Kíp (+26%)
        </button>
      </div>

      {/* SECTION A: OPERATIONS, R&D & AI AUTOMATION */}
      <div className="muted-sm" style={{ fontWeight: 800, marginBottom: 6 }}>
        ⚙️ Vận Hành, Marketing, R&D & Tự Động Hóa AI:
      </div>
      <div className="list-stack" style={{ marginBottom: 12 }}>
        <button
          type="button"
          className="catalog-item-btn"
          onClick={() => {
            soundFX.playPop();
            onCycleBusinessMarketing();
          }}
        >
          <div>
            <div className="item-title">📢 Ngân sách Chiến dịch Marketing Toàn quốc</div>
            <div className="muted-sm">Độ phủ quảng cáo TVC, Billboard & Digital</div>
          </div>
          <span className="pill-tag">Cấp {biz.marketingLevel}/3</span>
        </button>

        <button
          type="button"
          className="catalog-item-btn"
          onClick={() => {
            soundFX.playPop();
            onLaunchProduct();
          }}
        >
          <div>
            <div className="item-title">🚀 Nghiên cứu R&D & Keynote Ra mắt Sản phẩm Mới</div>
            <div className="muted-sm">Đột phá Chất lượng SP & +18% Định giá nếu thành Hit!</div>
          </div>
          <span className="pill-tag">R&D Mới</span>
        </button>

        <button
          type="button"
          className="catalog-item-btn"
          disabled={autoLvl >= 5}
          onClick={() => {
            soundFX.playSuccess();
            exec({ type: 'upgrade_automation' });
          }}
        >
          <div>
            <div className="item-title">
              🤖 Lắp đặt Dây chuyền Robot & AI Tự động hóa (Cấp {autoLvl}/5)
            </div>
            <div className="muted-sm">Giảm vĩnh viễn chi phí vận hành & +12% Định giá</div>
          </div>
          <span className="pill-tag mono-num">
            {autoLvl >= 5 ? 'Tối đa' : formatVND(autoCost)}
          </span>
        </button>
      </div>

      {/* SECTION B: HR, ESOP, C-SUITE HEADHUNTING & RESTRUCTURING */}
      <div className="muted-sm" style={{ fontWeight: 800, marginBottom: 6 }}>
        👥 Quản Trị Nhân Sự, Đãi Ngộ ESOP & Săn Tướng Tài:
      </div>
      <div className="list-stack" style={{ marginBottom: 12 }}>
        <button
          type="button"
          className="catalog-item-btn"
          onClick={() => {
            soundFX.playPop();
            exec({ type: 'team_building' });
          }}
        >
          <div>
            <div className="item-title">🏖️ Tổ chức Team Building Resort 5 Sao Toàn Tập Đoàn</div>
            <div className="muted-sm">+18% Tinh thần nhân viên, đẩy mạnh năng suất bán hàng</div>
          </div>
          <span className="pill-tag mono-num">{formatVND(teambuildCost)}</span>
        </button>

        <button
          type="button"
          className="catalog-item-btn"
          onClick={() => {
            soundFX.playSuccess();
            exec({ type: 'esop_bonus' });
          }}
        >
          <div>
            <div className="item-title">🧧 Thưởng Tết Tháng 13, 14 & Phát hành Cổ phiếu ESOP</div>
            <div className="muted-sm">+25% Tinh thần, +6% Chất lượng SP, +9% Định giá</div>
          </div>
          <span className="pill-tag tag-money mono-num">{formatVND(esopCost)}</span>
        </button>

        <button
          type="button"
          className="catalog-item-btn"
          onClick={() => {
            soundFX.playSuccess();
            exec({ type: 'headhunt_csuite' });
          }}
        >
          <div>
            <div className="item-title">🦅 Săn Đầu Người Giám Đốc Điều Hành Ngoại (COO)</div>
            <div className="muted-sm">+11% Chất lượng SP, +9% Uy tín & +15% Định giá Tập đoàn</div>
          </div>
          <span className="pill-tag mono-num">{formatVND(headhuntCost)}</span>
        </button>

        <button
          type="button"
          className="catalog-item-btn"
          onClick={() => {
            soundFX.playDanger();
            exec({ type: 'layoff_restructure' });
          }}
        >
          <div>
            <div className="item-title">✂️ Tái Cơ Cấu Cắt Giảm 20% Bộ Phận Kém Hiệu Quả</div>
            <div className="muted-sm">Thu hồi ngay quỹ lương tiền mặt (Giảm -20% Tinh thần NS)</div>
          </div>
          <span className="pill-tag tag-danger">Cắt giảm</span>
        </button>
      </div>

      {/* SECTION C: EXPANSION, M&A ACQUISITION, GLOBAL EXPORT, IPO & DIVIDENDS */}
      <div className="muted-sm" style={{ fontWeight: 800, marginBottom: 6 }}>
        🏛️ Mở Rộng Đế Chế, Thâu Tóm M&A, IPO Sàn Chứng Khoán & Cổ Tức:
      </div>
      <div className="list-stack">
        <button
          type="button"
          className="catalog-item-btn"
          onClick={() => {
            soundFX.playCash();
            onExpandBusiness();
          }}
        >
          <div>
            <div className="item-title">🏪 Khai trương thêm 1 Chi nhánh / Nhà máy mới</div>
            <div className="muted-sm">Mở rộng quy mô doanh thu chuỗi ổn định</div>
          </div>
          <span className="pill-tag tag-money mono-num">{formatVND(branchBase)}</span>
        </button>

        <button
          type="button"
          className="catalog-item-btn"
          onClick={() => {
            soundFX.playCash();
            exec({ type: 'acquire_rival' });
          }}
        >
          <div>
            <div className="item-title">🦈 Thâu Tóm & Sáp Nhập Chuỗi Công Ty Đối Thủ</div>
            <div className="muted-sm">Nuốt trọn +3 Chi nhánh một lúc & bứt phá thị phần M&A!</div>
          </div>
          <span className="pill-tag tag-money mono-num">{formatVND(acquireCost)}</span>
        </button>

        {!biz.globalExportOpen && (
          <button
            type="button"
            className="catalog-item-btn"
            onClick={() => {
              soundFX.playSuccess();
              exec({ type: 'open_global_export' });
            }}
          >
            <div>
              <div className="item-title">🌍 Mở Văn Phòng Xuất Khẩu Quốc Tế (Mỹ • Âu • Nhật)</div>
              <div className="muted-sm">Cộng thêm +24% Doanh thu ngoại tệ mỗi năm & +25% Định giá!</div>
            </div>
            <span className="pill-tag mono-num">{formatVND(exportCost)}</span>
          </button>
        )}

        {!biz.isPublicIPO && (
          <button
            type="button"
            className="catalog-item-btn"
            onClick={() => {
              soundFX.playCash();
              exec({ type: 'launch_ipo' });
            }}
          >
            <div>
              <div className="item-title">🔔 GÕ CỒNG IPO NIÊM YẾT LÊN SÀN CHỨNG KHOÁN!</div>
              <div className="muted-sm">
                Huy động ngay tiền mặt khổng lồ về túi & đẩy vốn hóa tăng +42%!
              </div>
            </div>
            <span className="pill-tag tag-money mono-num">+{formatVND(ipoCash)}</span>
          </button>
        )}

        <button
          type="button"
          className="catalog-item-btn"
          onClick={() => {
            soundFX.playCash();
            exec({ type: 'draw_dividend' });
          }}
        >
          <div>
            <div className="item-title">💰 Tạm ứng Cổ Tức Tiền Mặt Đặc Biệt về Ví Chủ Tịch</div>
            <div className="muted-sm">Rút 10% tiền mặt về tài khoản cá nhân mà vẫn giữ công ty</div>
          </div>
          <span className="pill-tag tag-money mono-num">+{formatVND(divCash)}</span>
        </button>

        {!biz.big4Audited && (
          <button
            type="button"
            className="catalog-item-btn"
            onClick={() => {
              soundFX.playPop();
              exec({ type: 'big4_audit_tax' });
            }}
          >
            <div>
              <div className="item-title">🛡️ Thuê Kiểm Toán Big4 & Tối Ưu Thuế Hợp Pháp</div>
              <div className="muted-sm">Giảm thuế doanh nghiệp hàng năm & +12% Định giá</div>
            </div>
            <span className="pill-tag mono-num">{formatVND(big4Cost)}</span>
          </button>
        )}

        <button
          type="button"
          className="catalog-item-btn"
          onClick={() => {
            soundFX.playCash();
            onSellBusiness();
          }}
        >
          <div>
            <div className="item-title text-jade">💼 Bán Đứt Toàn Bộ Tập Đoàn (M&A Full Exit)</div>
            <div className="muted-sm">Chuyển nhượng 100% cổ phần thu tiền mặt nghỉ hưu tỷ phú</div>
          </div>
          <span className="pill-tag tag-money mono-num">+{formatVND(biz.valuation)}</span>
        </button>
      </div>
    </div>
  );
};

// ============================================================================
// 2. ACTIVE REGULAR JOB MASTERY PANEL (14 REAL-WORLD ACTIONS FOR ALL 26 CAREERS!)
// ============================================================================

interface ActiveJobMasteryProps {
  life: LifeState;
  onWorkHarder: () => void;
  onAskRaise: () => void;
  onRetireOrQuit: () => void;
  onMutateLife: (updater: (prev: LifeState) => LifeState) => void;
}

export const ActiveJobMasteryPanel: React.FC<ActiveJobMasteryProps> = ({
  life,
  onWorkHarder,
  onAskRaise,
  onRetireOrQuit,
  onMutateLife,
}) => {
  const job = life.job;
  if (!job || life.inPrison) return null;

  const track = CAREER_TRACKS.find((t) => t.id === job.trackId);
  const nextTier = track && job.tierIndex < track.tiers.length - 1 ? track.tiers[job.tierIndex + 1] : null;
  const profSpecs = getProfessionSpecificActions(job.trackId);
  const canRetirePension = life.age >= 55 && job.yearsInTrack >= 10;

  return (
    <div className="panel-box panel-highlight">
      <div className="panel-box-head">
        <Briefcase size={19} className="text-jade" />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
            <strong>
              {track?.emoji ?? '💼'} {job.title}
            </strong>
            {track && (
              <span className="pill-tag">
                Bậc {job.tierIndex + 1}/{track.tiers.length}
              </span>
            )}
          </div>
          <div className="muted-sm">
            Lương: <strong className="mono-num text-jade">{formatVND(job.salary)}/năm</strong> • Thâm niên:{' '}
            {job.yearsInTrack} năm
          </div>
          {nextTier && (
            <div className="muted-sm">
              Nấc thăng tiến kế tiếp: <strong>{nextTier.title}</strong> ({formatVND(nextTier.baseSalary)}+/năm)
            </div>
          )}
        </div>
      </div>

      <div className="progress-inline" style={{ marginTop: 6 }}>
        <span>Hiệu suất chuyên môn (KPI)</span>
        <strong className="mono-num">{job.performance}%</strong>
      </div>
      <div className="mini-bar-track" style={{ marginBottom: 12 }}>
        <div className="mini-bar-fill fill-jade" style={{ width: `${job.performance}%` }} />
      </div>

      {/* PART 1: 4 PROFESSION-SPECIFIC REAL-LIFE ACTIONS */}
      <div className="muted-sm" style={{ fontWeight: 800, marginBottom: 6 }}>
        🎯 Nghiệp Vụ Chuyên Môn Đặc Thù Ngành {track?.name ?? 'Hiện Tại'}:
      </div>
      <div className="list-stack" style={{ marginBottom: 12 }}>
        {profSpecs.map((sp, idx) => (
          <button
            key={sp.id}
            type="button"
            className="catalog-item-btn"
            onClick={() => {
              soundFX.playCash();
              onMutateLife((s) => performProfessionSpecificAction(s, idx));
            }}
          >
            <div>
              <div className="item-title">{sp.label}</div>
              <div className="muted-sm">{sp.sub}</div>
            </div>
            <span
              className={`pill-tag ${
                sp.mode === 'side_money' || sp.mode === 'high_reward' ? 'tag-money' : ''
              }`}
            >
              {sp.tag}
            </span>
          </button>
        ))}
      </div>

      {/* PART 2: 9 REAL-WORLD WORKPLACE & CAREER PROGRESSION ACTIONS */}
      <div className="muted-sm" style={{ fontWeight: 800, marginBottom: 6 }}>
        🏢 Lộ Trình Thăng Tiến, Nhảy Việc, Đãi Ngộ & Góc Khuất Công Sở:
      </div>
      <div className="list-stack">
        <button
          type="button"
          className="catalog-item-btn"
          onClick={() => {
            soundFX.playPop();
            onWorkHarder();
          }}
        >
          <div>
            <div className="item-title">⚡ Tăng ca cày Dự án Trọng điểm</div>
            <div className="muted-sm">Đẩy nhanh KPI đánh giá cuối năm</div>
          </div>
          <span className="pill-tag">+KPI</span>
        </button>

        <button
          type="button"
          className="catalog-item-btn"
          onClick={() => {
            soundFX.playSuccess();
            onMutateLife((s) => performWorkplaceRealLifeAction(s, 'ask_promotion'));
          }}
        >
          <div>
            <div className="item-title">🎖️ Nộp hồ sơ Xin Thăng Chức Vượt Cấp</div>
            <div className="muted-sm">
              {nextTier
                ? `Thăng lên "${nextTier.title}" kèm tăng mạnh lương (Cần KPI & quan hệ Sếp tốt)`
                : 'Bạn đã ở đỉnh cao cấp bậc ngành này!'}
            </div>
          </div>
          <span className="pill-tag tag-money">Thăng chức</span>
        </button>

        <button
          type="button"
          className="catalog-item-btn"
          onClick={() => {
            soundFX.playCash();
            onAskRaise();
          }}
        >
          <div>
            <div className="item-title">💰 Đàm phán Xin Tăng Lương & Thưởng Thâm Niên</div>
            <div className="muted-sm">Yêu cầu điều chỉnh thu nhập theo năng lực đóng góp</div>
          </div>
          <span className="pill-tag tag-money">Đòi tăng lương</span>
        </button>

        <button
          type="button"
          className="catalog-item-btn"
          onClick={() => {
            soundFX.playCash();
            onMutateLife((s) => performWorkplaceRealLifeAction(s, 'job_hop_rival'));
          }}
        >
          <div>
            <div className="item-title">🔄 Nhảy Việc Sang Tập Đoàn Đối Thủ (+18% → +28% Lương!)</div>
            <div className="muted-sm">Nhận thêm tiền thưởng đầu quân (Signing Bonus) khi KPI ≥ 68%</div>
          </div>
          <span className="pill-tag tag-money">Săn Offer</span>
        </button>

        <button
          type="button"
          className="catalog-item-btn"
          onClick={() => {
            soundFX.playPop();
            onMutateLife((s) => performWorkplaceRealLifeAction(s, 'cert_training'));
          }}
        >
          <div>
            <div className="item-title">🎓 Đi Học Chứng Chỉ Nghiệp Vụ Quốc Tế</div>
            <div className="muted-sm">+6% Trí tuệ, +15% KPI mở toang cửa thăng tiến</div>
          </div>
          <span className="pill-tag mono-num">8 tr ₫</span>
        </button>

        <button
          type="button"
          className="catalog-item-btn"
          onClick={() => {
            soundFX.playPop();
            onMutateLife((s) => performWorkplaceRealLifeAction(s, 'team_drinks'));
          }}
        >
          <div>
            <div className="item-title">🍻 Khao Chầu Lẩu Nướng Liên Hoan Cùng Sếp & Phòng Ban</div>
            <div className="muted-sm">+14% Thiện cảm toàn bộ Sếp & Đồng nghiệp, Xả Stress</div>
          </div>
          <span className="pill-tag mono-num">3 tr ₫</span>
        </button>

        <button
          type="button"
          className="catalog-item-btn"
          onClick={() => {
            soundFX.playSuccess();
            onMutateLife((s) => performWorkplaceRealLifeAction(s, 'paid_vacation'));
          }}
        >
          <div>
            <div className="item-title">🏖️ Xin Nghỉ Phép Năm Có Lương Đi Xả Hơi</div>
            <div className="muted-sm">Giảm -28% Stress, +14% Hạnh phúc, +7% Sức khỏe</div>
          </div>
          <span className="pill-tag">Nghỉ phép</span>
        </button>

        <button
          type="button"
          className="catalog-item-btn"
          onClick={() => {
            soundFX.playDanger();
            onMutateLife((s) => performWorkplaceRealLifeAction(s, 'shady_kickback'));
          }}
        >
          <div>
            <div className="item-title">😈 Ký Nháy Nhận "Hoa Hồng Gầm Bàn" Ngoài Sổ Sách</div>
            <div className="muted-sm">
              Đút túi nhanh 35%–80% lương năm (28% rủi ro bị Thanh tra sa thải!)
            </div>
          </div>
          <span className="pill-tag tag-danger">Ăn mảnh</span>
        </button>

        <button
          type="button"
          className="catalog-item-btn"
          onClick={() => {
            soundFX.playPop();
            onRetireOrQuit();
          }}
        >
          <div>
            <div className="item-title text-danger">
              🚪 {canRetirePension ? 'Nộp Hồ Sơ Nghỉ Hưu Hưởng Lương Hưu Trọn Đời' : 'Nộp Đơn Xin Nghỉ Việc'}
            </div>
            <div className="muted-sm">
              {canRetirePension
                ? 'Đủ tuổi & thâm niên nhận sổ hưu an nhàn mỗi năm!'
                : 'Rời vị trí hiện tại để chuyển hướng sang ngành khác hoặc mở công ty'}
            </div>
          </div>
          <span className="pill-tag tag-danger">{canRetirePension ? 'Nghỉ hưu' : 'Nghỉ việc'}</span>
        </button>
      </div>
    </div>
  );
};
