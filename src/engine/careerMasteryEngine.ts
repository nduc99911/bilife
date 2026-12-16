import { BUSINESS_INDUSTRIES, MILITARY_RANKS } from '../data/expansionData';
import { CAREER_TRACKS, formatVND } from '../data/worldData';
import {
  LifeState,
  LogCategory,
  LogEntry,
  ProductionMode,
  SupplierTier,
} from '../types/game';
import { generatePeersIfNeeded } from './omegaEngine';

type RNG = () => number;

let masterySeq = 0;
function makeId(prefix: string, rng: RNG = Math.random): string {
  masterySeq += 1;
  return `${prefix}_m55_${masterySeq}_${Math.floor(rng() * 1_000_000).toString(36)}`;
}

function clamp(v: number, min = 0, max = 100): number {
  return Math.max(min, Math.min(max, Math.round(v)));
}

function randInt(min: number, max: number, rng: RNG = Math.random): number {
  return Math.floor(rng() * (max - min + 1)) + min;
}

function pushLog(
  logs: LogEntry[],
  age: number,
  text: string,
  category: LogCategory,
  badge?: string,
  rng: RNG = Math.random,
): LogEntry[] {
  return [...logs, { id: makeId('log', rng), age, text, category, badge }];
}

// ============================================================================
// 1. REAL-WORLD CEO EXECUTIVE COCKPIT ENGINE (14+ NEW CORPORATE OPERATIONS)
// ============================================================================

export type CeoExecutiveAction =
  | { type: 'set_supplier'; tier: SupplierTier }
  | { type: 'set_production'; mode: ProductionMode }
  | { type: 'upgrade_automation' }
  | { type: 'team_building' }
  | { type: 'esop_bonus' }
  | { type: 'headhunt_csuite' }
  | { type: 'layoff_restructure' }
  | { type: 'acquire_rival' }
  | { type: 'open_global_export' }
  | { type: 'launch_ipo' }
  | { type: 'draw_dividend' }
  | { type: 'big4_audit_tax' };

export function performCeoExecutiveAction(
  state: LifeState,
  action: CeoExecutiveAction,
  rng: RNG = Math.random,
): LifeState {
  const biz = state.business;
  if (!biz || state.inPrison) return state;
  const ind = BUSINESS_INDUSTRIES.find((b) => b.id === biz.industryId);
  const branchBase = ind?.branchCost ?? 400_000_000;
  const morale = biz.employeeMorale ?? 75;
  const autoLvl = biz.automationLevel ?? 0;

  if (action.type === 'set_supplier') {
    const labelMap: Record<SupplierTier, string> = {
      cheap: 'Nhà cung cấp Nội địa giá rẻ (-14% chi phí, -2% chất lượng/năm)',
      standard: 'Nhà cung cấp Chuẩn ISO cân bằng',
      imported: 'Nhập khẩu Linh kiện/Nguyên liệu Đức & Nhật (+2% chất lượng/năm)',
    };
    return {
      ...state,
      business: { ...biz, supplierTier: action.tier },
      lastOutcomeToast: {
        title: '🏭 Đã đổi Nguồn Cung Ứng!',
        text: labelMap[action.tier],
        tone: 'good',
      },
    };
  }

  if (action.type === 'set_production') {
    const labelMap: Record<ProductionMode, string> = {
      conservative: 'Sản xuất Cầm chừng (-18% chi phí, tránh tồn kho)',
      normal: 'Công suất Chuẩn 100% ổn định',
      overdrive: 'Tăng ca 3 Kíp Bùng nổ (+26% Doanh thu, bào mòn nhẹ tinh thần nhân sự)',
    };
    return {
      ...state,
      business: { ...biz, productionMode: action.mode },
      lastOutcomeToast: {
        title: '⚙️ Đã cập nhật Lệnh Sản Xuất!',
        text: labelMap[action.mode],
        tone: 'good',
      },
    };
  }

  if (action.type === 'upgrade_automation') {
    if (autoLvl >= 5) {
      return {
        ...state,
        lastOutcomeToast: {
          title: 'Đã tự động hóa tối đa',
          text: 'Dây chuyền AI & Robot của Tập đoàn đã đạt Cấp 5/5 đỉnh cao!',
          tone: 'neutral',
        },
      };
    }
    const cost = Math.round(branchBase * (0.55 + autoLvl * 0.35));
    if (state.cash < cost) {
      return {
        ...state,
        lastOutcomeToast: {
          title: 'Thiếu vốn đầu tư Dây chuyền Robot/AI',
          text: `Cần ${formatVND(cost)} để nâng Tự động hóa lên Cấp ${autoLvl + 1}/5.`,
          tone: 'bad',
        },
      };
    }
    const nextLvl = autoLvl + 1;
    return {
      ...state,
      cash: state.cash - cost,
      business: {
        ...biz,
        automationLevel: nextLvl,
        productQuality: clamp(biz.productQuality + 5),
        totalInvested: biz.totalInvested + cost,
        valuation: Math.round(biz.valuation * 1.12),
      },
      logs: pushLog(
        state.logs,
        state.age,
        `🤖 Triển khai dây chuyền Robot & AI Tự động hóa Cấp ${nextLvl}/5 tại ${biz.companyName}, cắt giảm vĩnh viễn ${nextLvl * 5}% chi phí vận hành và tăng +12% Định giá!`,
        'career',
        `AI Cấp ${nextLvl}/5`,
        rng,
      ),
      lastOutcomeToast: {
        title: `🤖 Tự động hóa AI lên Cấp ${nextLvl}/5!`,
        text: 'Chi phí vận hành giảm mạnh, định giá tăng +12%!',
        tone: 'good',
      },
    };
  }

  if (action.type === 'team_building') {
    if (state.actionsTakenThisYear.includes('ceo_teambuild')) {
      return {
        ...state,
        lastOutcomeToast: { title: 'Đã đi Team Building năm nay', text: 'Nhân viên vẫn đang vui phơi phới!', tone: 'neutral' },
      };
    }
    const cost = Math.max(15_000_000, Math.round(branchBase * 0.08 * Math.min(5, biz.branches)));
    if (state.cash < cost) {
      return {
        ...state,
        lastOutcomeToast: { title: 'Chưa đủ ngân sách Team Building', text: `Cần ${formatVND(cost)}.`, tone: 'bad' },
      };
    }
    return {
      ...state,
      cash: state.cash - cost,
      happiness: clamp(state.happiness + 8),
      stress: clamp(state.stress - 10),
      actionsTakenThisYear: [...state.actionsTakenThisYear, 'ceo_teambuild'],
      business: {
        ...biz,
        employeeMorale: clamp(morale + 18),
        brandReputation: clamp(biz.brandReputation + 4),
      },
      logs: pushLog(
        state.logs,
        state.age,
        `🏖️ Tổ chức kỳ nghỉ Team Building Resort 5 sao cho toàn thể cán bộ nhân viên ${biz.companyName} (+18% Tinh thần nhân sự)!`,
        'career',
        'Văn hóa Doanh nghiệp',
        rng,
      ),
      lastOutcomeToast: {
        title: '🏖️ Tinh thần nhân viên lên kịch nóc!',
        text: 'Morale +18%, năng suất bán hàng năm tới bứt phá!',
        tone: 'good',
      },
    };
  }

  if (action.type === 'esop_bonus') {
    if (state.actionsTakenThisYear.includes('ceo_esop')) {
      return {
        ...state,
        lastOutcomeToast: { title: 'Đã phát thưởng ESOP năm nay', text: 'Hãy chờ kỳ tổng kết năm sau!', tone: 'neutral' },
      };
    }
    const cost = Math.max(30_000_000, Math.round(branchBase * 0.16 * Math.min(6, biz.branches)));
    if (state.cash < cost) {
      return {
        ...state,
        lastOutcomeToast: { title: 'Thiếu quỹ thưởng Tết & ESOP', text: `Cần ${formatVND(cost)}.`, tone: 'bad' },
      };
    }
    return {
      ...state,
      cash: state.cash - cost,
      karma: clamp(state.karma + 10),
      actionsTakenThisYear: [...state.actionsTakenThisYear, 'ceo_esop'],
      business: {
        ...biz,
        employeeMorale: clamp(morale + 25),
        productQuality: clamp(biz.productQuality + 6),
        valuation: Math.round(biz.valuation * 1.09),
      },
      logs: pushLog(
        state.logs,
        state.age,
        `🧧 Ký quyết định thưởng Lương tháng 13, 14 & cổ phiếu ESOP tại ${biz.companyName} — toàn quân hừng hực khí thế (+25% Tinh thần, +9% Định giá)!`,
        'career',
        'Thưởng ESOP',
        rng,
      ),
      lastOutcomeToast: {
        title: '🧧 Nhân sự tung hô Chủ tịch!',
        text: '+25% Tinh thần, +6% Chất lượng SP, +9% Định giá!',
        tone: 'good',
      },
    };
  }

  if (action.type === 'headhunt_csuite') {
    if (state.actionsTakenThisYear.includes('ceo_headhunt')) {
      return {
        ...state,
        lastOutcomeToast: { title: 'Đã chiêu mộ Giám đốc năm nay', text: 'Bộ máy lãnh đạo đang vận hành trơn tru!', tone: 'neutral' },
      };
    }
    const cost = Math.max(50_000_000, Math.round(branchBase * 0.35));
    if (state.cash < cost) {
      return {
        ...state,
        lastOutcomeToast: { title: 'Thiếu phí Săn Đầu Người C-Suite', text: `Cần ${formatVND(cost)}.`, tone: 'bad' },
      };
    }
    return {
      ...state,
      cash: state.cash - cost,
      actionsTakenThisYear: [...state.actionsTakenThisYear, 'ceo_headhunt'],
      business: {
        ...biz,
        productQuality: clamp(biz.productQuality + 11),
        brandReputation: clamp(biz.brandReputation + 9),
        valuation: Math.round(biz.valuation * 1.15),
      },
      logs: pushLog(
        state.logs,
        state.age,
        `🦅 Chiêu mộ thành công Giám đốc Điều hành (COO) từng làm việc tại tập đoàn đa quốc gia về đầu quân cho ${biz.companyName} (+15% Định giá)!`,
        'career',
        'Chiêu mộ Nhân tài',
        rng,
      ),
      lastOutcomeToast: {
        title: '🦅 Có thêm Tướng tài C-Level!',
        text: 'Chất lượng SP +11%, Định giá Tập đoàn +15%!',
        tone: 'good',
      },
    };
  }

  if (action.type === 'layoff_restructure') {
    if (state.actionsTakenThisYear.includes('ceo_layoff')) {
      return {
        ...state,
        lastOutcomeToast: { title: 'Đã tái cơ cấu năm nay', text: 'Không thể cắt giảm nhân sự liên tục trong cùng 1 năm!', tone: 'bad' },
      };
    }
    const savedCash = Math.max(40_000_000, Math.round(branchBase * 0.28 * biz.branches));
    return {
      ...state,
      cash: state.cash + savedCash,
      karma: clamp(state.karma - 12),
      stress: clamp(state.stress + 6),
      actionsTakenThisYear: [...state.actionsTakenThisYear, 'ceo_layoff'],
      business: {
        ...biz,
        employeeMorale: clamp(morale - 20),
      },
      logs: pushLog(
        state.logs,
        state.age,
        `✂️ Thực hiện tái cơ cấu mạnh tay cắt giảm bộ phận kém hiệu quả tại ${biz.companyName}, thu hồi quỹ lương tiết kiệm +${formatVND(savedCash)} (-20% Tinh thần nhân sự).`,
        'money',
        'Tái cơ cấu',
        rng,
      ),
      lastOutcomeToast: {
        title: `✂️ Tiết kiệm quỹ lương +${formatVND(savedCash)}!`,
        text: 'Lưu ý: Tinh thần nhân sự giảm -20%, hãy bù đắp khi có lãi!',
        tone: 'neutral',
      },
    };
  }

  if (action.type === 'acquire_rival') {
    const cost = Math.round(branchBase * 2.4);
    if (state.cash < cost) {
      return {
        ...state,
        lastOutcomeToast: {
          title: 'Chưa đủ tiềm lực Thâu tóm Đối thủ',
          text: `Cần ${formatVND(cost)} để mua đứt chuỗi 3 cơ sở của đối thủ cạnh tranh!`,
          tone: 'bad',
        },
      };
    }
    return {
      ...state,
      cash: state.cash - cost,
      fame: clamp(state.fame + 10),
      business: {
        ...biz,
        branches: biz.branches + 3,
        brandReputation: clamp(biz.brandReputation + 12),
        totalInvested: biz.totalInvested + cost,
        valuation: Math.round(biz.valuation + cost * 1.32),
      },
      logs: pushLog(
        state.logs,
        state.age,
        `🦈 Thương vụ Cá lớn nuốt Cá bé: ${biz.companyName} chi ${formatVND(cost)} thâu tóm trọn vẹn chuỗi đối thủ, sáp nhập thêm +3 chi nhánh mới vào đế chế!`,
        'money',
        '🦈 Thâu Tóm M&A',
        rng,
      ),
      lastOutcomeToast: {
        title: '🦈 Thâu tóm Đối thủ thành công!',
        text: `Tăng vọt +3 chi nhánh (Tổng: ${biz.branches + 3} cơ sở) & bứt phá thị phần!`,
        tone: 'good',
      },
    };
  }

  if (action.type === 'open_global_export') {
    if (biz.globalExportOpen) return state;
    const cost = Math.round(branchBase * 1.5);
    if (state.cash < cost) {
      return {
        ...state,
        lastOutcomeToast: {
          title: 'Chưa đủ vốn Mở Mạng lưới Quốc tế',
          text: `Cần ${formatVND(cost)} mở văn phòng đại diện xuất khẩu Mỹ - Âu - Nhật!`,
          tone: 'bad',
        },
      };
    }
    return {
      ...state,
      cash: state.cash - cost,
      fame: clamp(state.fame + 12),
      business: {
        ...biz,
        globalExportOpen: true,
        brandReputation: clamp(biz.brandReputation + 14),
        totalInvested: biz.totalInvested + cost,
        valuation: Math.round(biz.valuation * 1.25),
      },
      logs: pushLog(
        state.logs,
        state.age,
        `🌍 Cắm cờ toàn cầu! ${biz.companyName} khai trương mạng lưới Xuất khẩu Quốc tế sang Mỹ, Châu Âu & Nhật Bản (+24% doanh thu ngoại tệ hàng năm, +25% Định giá)!`,
        'career',
        '🌍 Toàn Cầu Hóa',
        rng,
      ),
      lastOutcomeToast: {
        title: '🌍 Đã Mở Xuất Khẩu Toàn Cầu!',
        text: 'Doanh thu ngoại tệ hàng năm +24%, Định giá +25%!',
        tone: 'good',
      },
    };
  }

  if (action.type === 'launch_ipo') {
    if (biz.isPublicIPO) return state;
    if (biz.branches < 2 && biz.valuation < 5_000_000_000) {
      return {
        ...state,
        lastOutcomeToast: {
          title: 'Chưa đủ điều kiện Niêm yết Sàn Chứng khoán',
          text: 'Ủy ban Chứng khoán yêu cầu Tập đoàn có ít nhất 2 chi nhánh hoặc Định giá từ 5 tỷ ₫ trở lên!',
          tone: 'bad',
        },
      };
    }
    const ipoProceeds = Math.round(biz.valuation * 0.35);
    const postIpoValuation = Math.round(biz.valuation * 1.42);
    return {
      ...state,
      cash: state.cash + ipoProceeds,
      totalEarned: state.totalEarned + ipoProceeds,
      fame: clamp(state.fame + 22),
      happiness: clamp(state.happiness + 24),
      highestTitle: `Chủ tịch HĐQT Công ty Đại chúng ${biz.companyName}`,
      business: {
        ...biz,
        isPublicIPO: true,
        brandReputation: clamp(biz.brandReputation + 18),
        valuation: postIpoValuation,
      },
      logs: pushLog(
        state.logs,
        state.age,
        `🔔 GÕ CỒNG IPO LÊN SÀN CHỨNG KHOÁN! Cổ phiếu ${biz.companyName} tăng kịch trần phiên chào sàn, huy động thẳng +${formatVND(ipoProceeds)} tiền mặt cho Chủ tịch và đẩy vốn hóa lên ${formatVND(postIpoValuation)}!`,
        'fame',
        '🔔 IPO Lên Sàn',
        rng,
      ),
      lastOutcomeToast: {
        title: `🔔 IPO ĐẠI THẮNG +${formatVND(ipoProceeds)}!`,
        text: `Vốn hóa ${biz.companyName} vọt lên ${formatVND(postIpoValuation)}!`,
        tone: 'good',
      },
    };
  }

  if (action.type === 'draw_dividend') {
    if (state.actionsTakenThisYear.includes('ceo_dividend')) {
      return {
        ...state,
        lastOutcomeToast: { title: 'Đã rút cổ tức năm nay', text: 'Mỗi năm tài chính chỉ chia cổ tức đặc biệt 1 lần!', tone: 'neutral' },
      };
    }
    const divCash = Math.round(biz.valuation * 0.1);
    return {
      ...state,
      cash: state.cash + divCash,
      totalEarned: state.totalEarned + divCash,
      happiness: clamp(state.happiness + 10),
      actionsTakenThisYear: [...state.actionsTakenThisYear, 'ceo_dividend'],
      business: {
        ...biz,
        valuation: Math.max(100_000_000, biz.valuation - Math.round(divCash * 0.75)),
      },
      logs: pushLog(
        state.logs,
        state.age,
        `💰 Đại hội Cổ đông thông qua chia Cổ tức tiền mặt đặc biệt: Chủ tịch nhận thẳng +${formatVND(divCash)} về tài khoản cá nhân!`,
        'money',
        'Cổ tức Chủ tịch',
        rng,
      ),
      lastOutcomeToast: {
        title: `💰 Nhận cổ tức +${formatVND(divCash)}!`,
        text: 'Tiền tươi chảy về tài khoản ngân hàng cá nhân của bạn!',
        tone: 'good',
      },
    };
  }

  // big4_audit_tax
  if (biz.big4Audited) return state;
  const auditFee = Math.max(40_000_000, Math.round(branchBase * 0.25));
  if (state.cash < auditFee) {
    return {
      ...state,
      lastOutcomeToast: { title: 'Thiếu phí Kiểm toán Big4', text: `Cần ${formatVND(auditFee)}.`, tone: 'bad' },
    };
  }
  return {
    ...state,
    cash: state.cash - auditFee,
    business: {
      ...biz,
      big4Audited: true,
      brandReputation: clamp(biz.brandReputation + 12),
      valuation: Math.round(biz.valuation * 1.12),
    },
    logs: pushLog(
      state.logs,
      state.age,
      `🛡️ Thuê hãng Kiểm toán Quốc tế Big4 chuẩn hóa báo cáo tài chính & tối ưu ưu đãi thuế hợp pháp cho ${biz.companyName} (Tăng biên lợi nhuận sau thuế hàng năm & +12% Định giá)!`,
      'money',
      'Chuẩn Big4',
      rng,
    ),
    lastOutcomeToast: {
      title: '🛡️ Đạt Chuẩn Kiểm Toán Quốc Tế Big4!',
      text: 'Giảm thuế hợp pháp hàng năm & tăng +12% Định giá!',
      tone: 'good',
    },
  };
}

// ============================================================================
// 2. 104 TAILORED PROFESSION-SPECIFIC ACTIONS (4 PER EACH OF 26 CAREER TRACKS)
// ============================================================================

export interface ProfessionActionSpec {
  id: string;
  label: string;
  sub: string;
  tag: string;
  mode: 'kpi_skill' | 'side_money' | 'fame_karma' | 'high_reward';
}

const PROFESSION_ACTIONS_BY_TRACK: Record<string, ProfessionActionSpec[]> = {
  software_eng: [
    { id: 'it_1', label: '🚀 Đẩy bản Release Kiến trúc AI / Microservices lớn', sub: 'Ghi điểm chuyên môn cực mạnh, +KPI & Trí tuệ', tag: '+KPI', mode: 'kpi_skill' },
    { id: 'it_2', label: '📦 Viết App SaaS / Game Indie cá nhân ngoài giờ', sub: 'Thu tiền bản quyền App Store & Google Play', tag: 'Kiếm thêm', mode: 'side_money' },
    { id: 'it_3', label: '🐛 Săn Bug Bounty Quốc tế lĩnh thưởng USD', sub: 'Tìm lỗ hổng bảo mật hợp pháp nhận thưởng nóng', tag: 'Săn thưởng', mode: 'high_reward' },
    { id: 'it_4', label: '🌟 Đóng góp Open-Source & Diễn giả Hội thảo Tech', sub: 'Tăng uy tín giới công nghệ & Danh tiếng', tag: '+Danh tiếng', mode: 'fame_karma' },
  ],
  cyber_sec: [
    { id: 'cy_1', label: '🛡️ Chỉ huy Diễn tập Chống Tấn công Red Team', sub: 'Vá sạch lỗ hổng hạ tầng trọng yếu (+KPI)', tag: 'Phòng thủ', mode: 'kpi_skill' },
    { id: 'cy_2', label: '🔐 Nhận Audit Bảo mật Hợp đồng Smart Contract ngoài giờ', sub: 'Thù lao chuyên gia bảo mật cực hậu hĩnh', tag: 'Kiếm USD', mode: 'side_money' },
    { id: 'cy_3', label: '🎯 Săn Lỗ hổng Zero-Day trên HackerOne Quốc tế', sub: 'Trí tuệ càng cao khả năng nổ Bounty càng lớn!', tag: 'Bounty lớn', mode: 'high_reward' },
    { id: 'cy_4', label: '🕵️ Hỗ trợ Truy vết Tội phạm Mạng Lừa đảo cho Cộng đồng', sub: 'Tăng mạnh Nghiệp lành & Uy tín ngành', tag: '+Nghiệp lành', mode: 'fame_karma' },
  ],
  doctor: [
    { id: 'dr_1', label: '🏥 Đứng Mổ Chính Ca Phẫu Thuật Cấp Cứu Phức Tạp', sub: 'Khẳng định bàn tay vàng tại Bệnh viện (+KPI lớn)', tag: 'Ca mổ khó', mode: 'kpi_skill' },
    { id: 'dr_2', label: '🏡 Mở Phòng Khám Chuyên Khoa Tư Nhân Ngoài Giờ (17h-21h)', sub: 'Bệnh nhân xếp hàng khám dịch vụ thu nhập cực tốt', tag: 'Phòng mạch', mode: 'side_money' },
    { id: 'dr_3', label: '📑 Công bố Nghiên cứu Y khoa lên Tạp chí Quốc tế', sub: 'Nâng tầm học thuật & nhận thưởng đề tài khoa học', tag: 'Đề tài lớn', mode: 'high_reward' },
    { id: 'dr_4', label: '🎗️ Tham gia Đoàn Khám Bệnh Từ Thiện Vùng Sâu Vùng Xa', sub: 'Cứu giúp đồng bào nghèo (+20 Nghiệp lành)', tag: 'Y đức', mode: 'fame_karma' },
  ],
  plastic_surgeon: [
    { id: 'ps_1', label: '✨ Cầm dao Ca Tạo hình Tỉ lệ Vàng độ khó cao', sub: 'Mài giũa tay nghề phẫu thuật đỉnh cao (+KPI)', tag: '+Tay nghề', mode: 'kpi_skill' },
    { id: 'ps_2', label: '💎 Nhận Ca Đại phẫu VIP Riêng cho Giới Thượng lưu', sub: 'Hoa hồng phẫu thuật thẩm mỹ hàng trăm triệu', tag: 'Ca VIP', mode: 'high_reward' },
    { id: 'ps_3', label: '🧴 Tư vấn Công thức Dược mỹ phẩm Trẻ hóa ngoài giờ', sub: 'Thu nhập thụ động từ dòng sản phẩm chăm sóc da', tag: 'Kiếm thêm', mode: 'side_money' },
    { id: 'ps_4', label: '🕊️ Phẫu thuật Nụ cười Miễn phí cho Trẻ em Dị tật', sub: 'Tích đại phúc đức & lan tỏa uy tín bác sĩ nhân tâm', tag: '+Phúc đức', mode: 'fame_karma' },
  ],
  banker: [
    { id: 'bk_1', label: '📊 Thẩm định Tín dụng & Tái cấu trúc Danh mục Nguồn vốn', sub: 'Tăng chỉ số hoàn thành KPI Ngân hàng vượt bậc', tag: '+KPI', mode: 'kpi_skill' },
    { id: 'bk_2', label: '💼 Tư vấn Quản lý Gia sản (Wealth Management) cho Đại gia', sub: 'Nhận phí hoa hồng tư vấn tài chính cá nhân', tag: 'Hoa hồng', mode: 'side_money' },
    { id: 'bk_3', label: '⛳ Đánh Golf Ngoại giao Chốt Deal Trái phiếu Nghìn tỷ', sub: 'Thưởng nóng thương vụ Ngân hàng Đầu tư IB', tag: 'Deal lớn', mode: 'high_reward' },
    { id: 'bk_4', label: '🎙️ Viết Bản tin Dự báo Vĩ mô trên Kênh Tài chính', sub: 'Xây dựng thương hiệu Chuyên gia Kinh tế uy tín', tag: '+Uy tín', mode: 'fame_karma' },
  ],
  lawyer: [
    { id: 'lw_1', label: '⚖️ Tranh tụng Phiên tòa Thương mại Trọng điểm', sub: 'Lập luận sắc bén ghi điểm tuyệt đối với Hãng luật', tag: 'Tranh tụng', mode: 'kpi_skill' },
    { id: 'lw_2', label: '📝 Soạn thảo & Rà soát Hợp đồng M&A ngoài giờ', sub: 'Phí tư vấn pháp chế doanh nghiệp tính theo giờ USD', tag: 'Phí tư vấn', mode: 'side_money' },
    { id: 'lw_3', label: '🏛️ Thắng Vụ kiện Phân chia Di sản Nghìn tỷ', sub: 'Thưởng phần trăm thắng kiện cực đậm!', tag: 'Thắng kiện', mode: 'high_reward' },
    { id: 'lw_4', label: '🕊️ Trợ giúp Pháp lý Miễn phí cho Người lao động nghèo', sub: 'Vang danh Luật sư Chính nghĩa (+Nghiệp lành)', tag: 'Chính nghĩa', mode: 'fame_karma' },
  ],
  judge_prosecutor: [
    { id: 'jg_1', label: '🔨 Chủ tọa Xét xử Nghiêm minh Án Trọng điểm Quốc gia', sub: 'Bản án tâm phục khẩu phục, nâng cao uy tín Tòa', tag: '+Uy tín', mode: 'kpi_skill' },
    { id: 'jg_2', label: '📚 Thỉnh giảng Học viện Tư pháp & Viết sách Luật', sub: 'Nhận thù lao giảng dạy & nhuận bút chuyên khảo', tag: 'Nhuận bút', mode: 'side_money' },
    { id: 'jg_3', label: '🔍 Phá Án lệ Khó thu hồi Tài sản Tham nhũng cho Nhà nước', sub: 'Nhận Bằng khen Chiến sĩ Thi đua Toàn ngành', tag: 'Bằng khen', mode: 'high_reward' },
    { id: 'jg_4', label: '⚖️ Minh oan thành công cho một Hồ sơ Án cũ', sub: 'Công lý sáng tỏ, tích đức sâu dày cho gia tộc', tag: '+Công lý', mode: 'fame_karma' },
  ],
  streamer: [
    { id: 'st_1', label: '🎮 Lên sóng Marathon Phá đảo Tựa game Hot 12 tiếng', sub: 'Giữ nhiệt kênh & tăng mạnh chỉ số MCN (+KPI)', tag: 'Live cháy', mode: 'kpi_skill' },
    { id: 'st_2', label: '🛒 Mở Phiên Megalive Affiliate Chốt Đơn Nửa Đêm', sub: 'Hoa hồng giỏ hàng chảy về tài khoản rào rào!', tag: 'Chốt đơn', mode: 'high_reward' },
    { id: 'st_3', label: '💻 Nhận Review Đồ Công nghệ & Gaming Gear chính hãng', sub: 'Cát-xê booking nhãn hàng sạch sẽ ngon lành', tag: 'Booking', mode: 'side_money' },
    { id: 'st_4', label: '💝 Livestream Gây quỹ Áo ấm Vùng cao cùng Fanclub', sub: 'Cộng đồng yêu mến, tăng vọt Danh tiếng sạch', tag: '+Fame sạch', mode: 'fame_karma' },
  ],
  singer: [
    { id: 'sg_1', label: '🎼 Luyện Thanh nhạc & Vũ đạo Sân khấu Cường độ cao', sub: 'Giọng live nội lực nuốt đĩa (+KPI & Nhan sắc)', tag: 'Luyện thanh', mode: 'kpi_skill' },
    { id: 'sg_2', label: '🎤 Chạy Show Phòng trà & Sự kiện Doanh nghiệp Cuối tuần', sub: 'Cát-xê hát live tiền tươi thóc thật cực dày', tag: 'Chạy show', mode: 'high_reward' },
    { id: 'sg_3', label: '🎧 Sáng tác & Bán Nhạc nền / Bản quyền Nhạc số', sub: 'Tiền tác quyền Spotify / YouTube chảy đều', tag: 'Tác quyền', mode: 'side_money' },
    { id: 'sg_4', label: '💖 Tổ chức Đêm nhạc Acoustic Giao lưu Fan thân mật', sub: 'Gắn kết Fan cứng, bùng nổ độ nổi tiếng', tag: 'Fanclub', mode: 'fame_karma' },
  ],
  police: [
    { id: 'pl_1', label: '🥋 Huấn luyện Bắn súng Tác chiến & Võ thuật Trinh sát', sub: 'Nâng cao bản lĩnh nghiệp vụ & Sức khỏe (+KPI)', tag: 'Tác chiến', mode: 'kpi_skill' },
    { id: 'pl_2', label: '🚨 Xung phong Đánh Chuyên án Hình sự Đặc biệt', sub: 'Thưởng nóng phá án & điểm cộng thăng hàm cực cao!', tag: 'Phá án lớn', mode: 'high_reward' },
    { id: 'pl_3', label: '🏫 Thỉnh giảng Tập huấn Phòng chống Tội phạm cho Doanh nghiệp', sub: 'Phụ cấp bồi dưỡng báo cáo viên hợp pháp', tag: 'Phụ cấp', mode: 'side_money' },
    { id: 'pl_4', label: '🛡️ Tuần tra Đêm giúp dân tìm lại Tài sản bị trộm', sub: 'Nhân dân gửi thư khen ngợi (+Nghiệp lành & Fame)', tag: 'Vì nhân dân', mode: 'fame_karma' },
  ],
  teacher: [
    { id: 'tc_1', label: '💻 Đổi mới Giáo án Điện tử & Tiết dạy Hội giảng Cấp Thành phố', sub: 'Đạt giải Giáo viên Dạy giỏi xuất sắc (+KPI)', tag: 'Hội giảng', mode: 'kpi_skill' },
    { id: 'tc_2', label: '📖 Mở Lớp Luyện thi Chuyên sâu Ngoài giờ hợp pháp', sub: 'Học trò đăng ký đông kín, thu nhập ổn định', tag: 'Luyện thi', mode: 'side_money' },
    { id: 'tc_3', label: '📚 Biên soạn Sách Tham khảo & Khóa học Video Bestseller', sub: 'Nhuận bút tái bản hàng năm cực kỳ hậu hĩnh', tag: 'Nhuận bút', mode: 'high_reward' },
    { id: 'tc_4', label: '🏆 Bồi dưỡng Miễn phí Đội tuyển Học sinh Giỏi Quốc gia', sub: 'Đào tạo nhân tài cho đất nước (+Nghiệp lành, +Fame)', tag: 'Trồng người', mode: 'fame_karma' },
  ],
  realtor: [
    { id: 'rl_1', label: '🗺️ Đi Thực địa Soi Quy hoạch & Thẩm định Pháp lý Sổ đỏ', sub: 'Nắm chắc giỏ hàng ngon nhất thị trường (+KPI)', tag: 'Soi đất', mode: 'kpi_skill' },
    { id: 'rl_2', label: '🏰 Dẫn Khách Cá Mập Chốt Cọc Biệt thự / Penthouse', sub: 'Hoa hồng môi giới 2-3% nổ tài khoản cực đậm!', tag: 'Chốt cọc', mode: 'high_reward' },
    { id: 'rl_3', label: '🛋️ Nhận Setup Nội thất & Cho thuê Căn hộ Dịch vụ', sub: 'Kiếm thêm phí quản lý vận hành căn hộ đều tay', tag: 'Phí dịch vụ', mode: 'side_money' },
    { id: 'rl_4', label: '📱 Xây Kênh TikTok Chia sẻ Kinh nghiệm Mua nhà Thật tâm', sub: 'Khách hàng tin tưởng tìm tới nườm nượp', tag: '+Thương hiệu', mode: 'fame_karma' },
  ],
  chef: [
    { id: 'cf_1', label: '🔪 Sáng tạo Thực đơn Tasting Menu Theo Mùa Đẳng cấp', sub: 'Chinh phục thực khách sành ăn (+KPI Bếp)', tag: 'Món mới', mode: 'kpi_skill' },
    { id: 'cf_2', label: '🍱 Mở Bếp Cloud Kitchen Bán Nước Sốt & Đồ Ăn Đóng Gói', sub: 'Đơn đặt hàng online nổ rần rần ngoài giờ', tag: 'Bán Sốt', mode: 'side_money' },
    { id: 'cf_3', label: '🥂 Đứng Bếp Đêm Yến tiệc Riêng cho Tỷ phú & Nguyên thủ', sub: 'Tiền thưởng nóng & Tip VIP cực hậu hĩnh!', tag: 'Yến tiệc VIP', mode: 'high_reward' },
    { id: 'cf_4', label: '🍲 Nấu 500 Suất Cơm Không Đồng tặng Bệnh nhân Nghèo', sub: 'Ấm lòng người khó khăn (+Nghiệp lành & Danh tiếng)', tag: 'Bếp Từ Tâm', mode: 'fame_karma' },
  ],
  driver: [
    { id: 'dv_1', label: '🧼 Bảo dưỡng Xe êm ru & Thuộc lòng Lộ trình Né Kẹt xe', sub: 'Giữ vững đánh giá 5.0 Sao tuyệt đối trên App', tag: '5.0 Sao', mode: 'kpi_skill' },
    { id: 'dv_2', label: '🌙 Cày Khung Giờ Cao Điểm Mưa Đêm Nhân Hệ Số x2.5', sub: 'Chịu khó thức khuya hốt cước phí tăng vọt', tag: 'Cày cước', mode: 'side_money' },
    { id: 'dv_3', label: '🚘 Chạy Hợp đồng Đưa đón Chuyên gia Nước ngoài & Xe Hoa', sub: 'Khách sộp bao trọn gói kèm tiền Tip USD đậm!', tag: 'Khách VIP', mode: 'high_reward' },
    { id: 'dv_4', label: '🚑 Hỗ trợ Chở Miễn phí Người cấp cứu trên đường', sub: 'Hãng xe tuyên dương Tài xế Nghĩa hiệp (+Nghiệp lành)', tag: 'Nghĩa hiệp', mode: 'fame_karma' },
  ],
  barista: [
    { id: 'br_1', label: '☕ Thi Latte Art & Chuẩn hóa Công thức Rang xay Đặc sản', sub: 'Nâng tầm chất lượng đồ uống toàn cửa hàng (+KPI)', tag: 'Latte Art', mode: 'kpi_skill' },
    { id: 'br_2', label: '🎸 Tổ chức Đêm Nhạc Acoustic Cuối tuần Kéo Gấp Đôi Khách', sub: 'Nhận thưởng vượt doanh số ca tối cực ngon', tag: 'Thưởng doanh số', mode: 'high_reward' },
    { id: 'br_3', label: '🫘 Đóng gói Cà phê Hạt Rang Mộc bán Online riêng', sub: 'Khách quen đặt mua về pha phin nườm nượp', tag: 'Bán hạt', mode: 'side_money' },
    { id: 'br_4', label: '🌱 Chuyển sang Ống hút Sinh học & Tặng Bã Cafe trồng cây', sub: 'Quán Xanh được giới trẻ check-in rần rần', tag: 'Quán Xanh', mode: 'fame_karma' },
  ],
  pilot_commercial: [
    { id: 'pc_1', label: '🎛️ Huấn luyện Buồng lái Simulator Xử lý Bão cấp 12', sub: 'Giữ phong độ bay chuẩn ICAO tuyệt đối (+KPI)', tag: 'Simulator', mode: 'kpi_skill' },
    { id: 'pc_2', label: '🌍 Nhận Tăng cường Chuyến bay Thẳng Xuyên Lục Địa', sub: 'Phụ cấp giờ bay quốc tế & công tác phí ngoại tệ khủng!', tag: 'Bay Quốc tế', mode: 'high_reward' },
    { id: 'pc_3', label: '👨‍✈️ Làm Giảng viên Huấn luyện Học viên Phi công Trẻ', sub: 'Thu thêm phụ cấp đào tạo hàng không uy tín', tag: 'Đào tạo', mode: 'side_money' },
    { id: 'pc_4', label: '✈️ Chia sẻ Vlog Kiến thức An toàn Hàng không triệu view', sub: 'Truyền cảm hứng bầu trời (+Danh tiếng)', tag: '+Fame', mode: 'fame_karma' },
  ],
  architect: [
    { id: 'ar_1', label: '📐 Tối ưu Bản vẽ BIM 3D & Kết cấu Chống thấm Nhiệt đới', sub: 'Chủ đầu tư khen nức nở tiến độ & thẩm mỹ (+KPI)', tag: '+KPI', mode: 'kpi_skill' },
    { id: 'ar_2', label: '🏡 Nhận Thiết kế Trọn gói Biệt thự Sân vườn Ngoài giờ', sub: 'Phí thiết kế kiến trúc & nội thất hàng trăm triệu', tag: 'Vẽ Biệt thự', mode: 'high_reward' },
    { id: 'ar_3', label: '🪑 Thiết kế Đồ Nội thất Decor Độc bản bán bản quyền', sub: 'Thu tiền bản quyền mẫu ghế & đèn nghệ thuật', tag: 'Bản quyền', mode: 'side_money' },
    { id: 'ar_4', label: '🏫 Thiết kế Miễn phí Điểm trường Chống lũ Vùng cao', sub: 'Đoạt Giải thưởng Kiến trúc Cộng đồng (+Nghiệp lành)', tag: 'Kiến trúc Xanh', mode: 'fame_karma' },
  ],
  psychologist: [
    { id: 'py_1', label: '🧠 Nghiên cứu Phác đồ Trị liệu Nhận thức Hành vi (CBT)', sub: 'Tỉ lệ thân chủ phục hồi tâm lý vượt trội (+KPI)', tag: '+Chuyên môn', mode: 'kpi_skill' },
    { id: 'py_2', label: '🛋️ Mở Khung Giờ Tham vấn Tâm lý Riêng cho Giới CEO', sub: 'Phí tham vấn bảo mật cao cấp ngoài giờ', tag: 'Tham vấn VIP', mode: 'high_reward' },
    { id: 'py_3', label: '📘 Viết Sách Chữa lành & Podcast Tâm lý học Đời sống', sub: 'Nhuận bút sách tái bản & tiền bản quyền audio', tag: 'Viết sách', mode: 'side_money' },
    { id: 'py_4', label: '☎️ Trực Đường dây nóng Hỗ trợ Khủng hoảng Tâm lý Miễn phí', sub: 'Cứu giúp nhiều tâm hồn chơi vơi (+Nghiệp lành)', tag: 'Chữa lành', mode: 'fame_karma' },
  ],
  journalist: [
    { id: 'jn_1', label: '📰 Săn Tin Nóng Độc quyền & Kiểm chứng Đa nguồn Sắc bén', sub: 'Bài viết lên Trang nhất tuần này (+KPI Tòa soạn)', tag: 'Trang Nhất', mode: 'kpi_skill' },
    { id: 'jn_2', label: '🕵️ Xuất bản Loạt Phóng sự Điều tra Chấn động Dư luận', sub: 'Ẵm Giải thưởng Báo chí lớn kèm tiền thưởng nóng!', tag: 'Giải Báo chí', mode: 'high_reward' },
    { id: 'jn_3', label: '✍️ Viết Kịch bản Phim tài liệu & Cố vấn Truyền thông', sub: 'Nhuận bút biên kịch ngoài giờ cực khá', tag: 'Nhuận bút', mode: 'side_money' },
    { id: 'jn_4', label: '🔦 Lên bài Kêu gọi Cứu trợ Hoàn cảnh Ngặt nghèo', sub: 'Giúp người nghèo đổi đời (+Nghiệp lành & Uy tín)', tag: 'Nhân văn', mode: 'fame_karma' },
  ],
  pharmacist: [
    { id: 'ph_1', label: '🔬 Kiểm nghiệm Độ tinh khiết & Tương tác Thuốc Lâm sàng', sub: 'Đảm bảo an toàn dược lý 100% (+KPI)', tag: 'Kiểm nghiệm', mode: 'kpi_skill' },
    { id: 'ph_2', label: '🧪 Đăng ký Bằng Sáng chế Công thức Thảo dược Mới', sub: 'Nhận tiền chuyển nhượng công thức bào chế cực lớn!', tag: 'Sáng chế', mode: 'high_reward' },
    { id: 'ph_3', label: '🏪 Cố vấn Chuyên môn Mở Chuỗi Nhà thuốc GPP ngoài giờ', sub: 'Thu nhập cố vấn dược sĩ trưởng đều đặn', tag: 'Cố vấn GPP', mode: 'side_money' },
    { id: 'ph_4', label: '💊 Phổ biến Kiến thức Chống Lạm dụng Kháng sinh cho Dân', sub: 'Bảo vệ sức khỏe cộng đồng (+Nghiệp lành)', tag: '+Y đức', mode: 'fame_karma' },
  ],
  flight_attendant: [
    { id: 'fa_1', label: '✈️ Rèn Kỹ năng An toàn Bay & Nghi thức Khoang Thương gia', sub: 'Đạt điểm thanh tra dịch vụ bay xuất sắc (+KPI)', tag: 'Chuẩn 5 Sao', mode: 'kpi_skill' },
    { id: 'fa_2', label: '🌍 Đăng ký Tổ bay Chuyên cơ VIP & Chặng Quốc tế Dài ngày', sub: 'Công tác phí ngoại tệ cao gấp đôi chặng thường!', tag: 'Chuyên cơ VIP', mode: 'high_reward' },
    { id: 'fa_3', label: '🛍️ Nhận Order Mỹ phẩm & Nước hoa Duty-Free Hợp pháp', sub: 'Kiếm thêm thu nhập gọn nhẹ sau mỗi chuyến bay ngoại', tag: 'Hàng xách tay', mode: 'side_money' },
    { id: 'fa_4', label: '📸 Làm Đại sứ Hình ảnh Nụ cười Hãng Hàng không', sub: 'Tăng Nhan sắc & Danh tiếng trên ấn phẩm bay', tag: '+Hình ảnh', mode: 'fame_karma' },
  ],
  fitness_pt: [
    { id: 'pt_1', label: '🏋️ Độ Body Cá nhân Chuẩn Thi đấu & Học Khoa học Cơ sinh học', sub: 'Sức khỏe + Nhan sắc tăng, học viên tin tưởng (+KPI)', tag: 'Độ Body', mode: 'kpi_skill' },
    { id: 'pt_2', label: '💎 Ký Gói Kèm 1-1 Riêng tại Biệt thự cho Tỷ phú / Hoa hậu', sub: 'Học phí PT Thượng lưu hàng trăm triệu!', tag: 'PT Đại gia', mode: 'high_reward' },
    { id: 'pt_3', label: '🥗 Kinh doanh Gói Cơm Eat-Clean & Thực phẩm Bổ sung chuẩn', sub: 'Học viên đặt theo tháng mang về nguồn thu đều', tag: 'Bán EatClean', mode: 'side_money' },
    { id: 'pt_4', label: '🏃 Mở Lớp Thể dục Cộng đồng Miễn phí Công viên Sáng sớm', sub: 'Lan tỏa lối sống khỏe (+Danh tiếng & Nghiệp lành)', tag: 'Cộng đồng', mode: 'fame_karma' },
  ],
  fashion_designer: [
    { id: 'fd_1', label: '✂️ Nghiên cứu Kỹ thuật Dựng phom 3D & Thêu tay Truyền thống', sub: 'Bộ sưu tập đạt độ tinh xảo bậc thầy (+KPI)', tag: 'Haute Couture', mode: 'kpi_skill' },
    { id: 'fd_2', label: '👑 Thiết kế Đầm Độc bản Đấu giá cho Giới Quý tộc & Minh tinh', sub: 'Thu lợi nhuận đơn hàng VIP cực khủng!', tag: 'Đầm Độc bản', mode: 'high_reward' },
    { id: 'fd_3', label: '👕 Ra mắt Bộ sưu tập Capsule Streetwear giới hạn ngoài giờ', sub: 'Giới trẻ xếp hàng săn mua cháy sạch kho', tag: 'Drop Áo', mode: 'side_money' },
    { id: 'fd_4', label: '🌿 Tái chế Vải thừa thành Thời trang Bền vững Thân thiện', sub: 'Báo chí quốc tế ca ngợi Nhà thiết kế Xanh (+Fame)', tag: '+Fame Xanh', mode: 'fame_karma' },
  ],
  vet_doctor: [
    { id: 'vt_1', label: '🐾 Rèn Kỹ thuật Chẩn đoán Hình ảnh & Nội soi Thú nhỏ', sub: 'Chữa khỏi những ca bệnh khó nhất phòng khám (+KPI)', tag: '+Tay nghề', mode: 'kpi_skill' },
    { id: 'vt_2', label: '🐎 Khám & Chăm sóc Riêng cho Trại Ngựa Đua / Cá Koi Tiền tỷ', sub: 'Thù lao bác sĩ thú y riêng của đại gia cực đậm!', tag: 'Thú Quý tộc', mode: 'high_reward' },
    { id: 'vt_3', label: '🛁 Mở Dịch vụ Khách sạn & Spa Cắt tỉa Lông Thú cưng Cuối tuần', sub: 'Doanh thu dịch vụ thú cưng tăng đều đặn', tag: 'Pet Spa', mode: 'side_money' },
    { id: 'vt_4', label: '🐕‍🦺 Cứu hộ & Tiêm phòng Miễn phí Trạm Chó Mèo Bơ vơ', sub: 'Cộng đồng yêu thú cưng cảm kích (+Nghiệp lành)', tag: 'Cứu hộ Pet', mode: 'fame_karma' },
  ],
  firefighter: [
    { id: 'ff_1', label: '🧯 Tập huấn Chịu nhiệt, Lặn cứu hộ & Đu dây Nhà cao tầng', sub: 'Thể lực thép & phản xạ sinh tồn đỉnh cao (+KPI)', tag: 'Thể lực Thép', mode: 'kpi_skill' },
    { id: 'ff_2', label: '🔥 Trực tiếp Chỉ huy Dập tắt Đám cháy Kho hóa chất Nguy hiểm', sub: 'Nhận thưởng Chiến công xuất sắc & điểm thăng hàm!', tag: 'Chiến công', mode: 'high_reward' },
    { id: 'ff_3', label: '🏢 Tư vấn Huấn luyện Thoát hiểm PCCC cho Khu Công nghiệp', sub: 'Phụ cấp giảng viên an toàn cháy nổ hợp pháp', tag: 'Huấn luyện', mode: 'side_money' },
    { id: 'ff_4', label: '🐱 Giải cứu Em nhỏ & Thú cưng mắc kẹt trong mưa bão', sub: 'Người hùng thầm lặng trong lòng dân (+Nghiệp lành)', tag: 'Người hùng', mode: 'fame_karma' },
  ],
  detective_private: [
    { id: 'dt_1', label: '🕶️ Luyện Kỹ năng Ngụy trang, Phân tích Dấu vết & Phản trinh sát', sub: 'Không một mục tiêu nào phát hiện bị bám đuôi (+KPI)', tag: 'Ngụy trang', mode: 'kpi_skill' },
    { id: 'dt_2', label: '💼 Thụ lý Chuyên án Truy tìm Tài sản Ngầm cho Tỷ phú', sub: 'Thưởng hoa hồng thu hồi tài sản cực khủng!', tag: 'Án Tỷ phú', mode: 'high_reward' },
    { id: 'dt_3', label: '🔎 Xác minh Lý lịch Đối tác & Hàng giả cho Doanh nghiệp', sub: 'Hợp đồng điều tra thương mại thu nhập tốt', tag: 'Thẩm tra', mode: 'side_money' },
    { id: 'dt_4', label: '👨‍👩‍👧 Tìm kiếm Miễn phí Người thân Thất lạc lâu năm cho Gia đình nghèo', sub: 'Cuộc đoàn tụ lấy nước mắt hàng triệu người (+Phúc đức)', tag: 'Đoàn tụ', mode: 'fame_karma' },
  ],
};

export function getProfessionSpecificActions(trackId: string): ProfessionActionSpec[] {
  return (
    PROFESSION_ACTIONS_BY_TRACK[trackId] ?? [
      { id: 'gen_1', label: '🎯 Sáng kiến Cải tiến Quy trình Chuyên môn', sub: 'Tăng mạnh KPI & Trí tuệ', tag: '+KPI', mode: 'kpi_skill' },
      { id: 'gen_2', label: '💼 Nhận Dự án Tư vấn Chuyên ngành Ngoài giờ', sub: 'Kiếm thêm thu nhập theo năng lực', tag: 'Kiếm thêm', mode: 'side_money' },
      { id: 'gen_3', label: '🏆 Đấu thầu Dự án Trọng điểm nhận Thưởng lớn', sub: 'Cơ hội đột phá thu nhập & uy tín', tag: 'Thưởng lớn', mode: 'high_reward' },
      { id: 'gen_4', label: '🤝 Chia sẻ Kinh nghiệm Nghề nghiệp cho Cộng đồng', sub: 'Tăng Danh tiếng & Nghiệp lành', tag: '+Uy tín', mode: 'fame_karma' },
    ]
  );
}

export function performProfessionSpecificAction(
  state: LifeState,
  actionIdx: number,
  rng: RNG = Math.random,
): LifeState {
  const job = state.job;
  if (!job || state.inPrison) return state;
  const specs = getProfessionSpecificActions(job.trackId);
  const spec = specs[actionIdx];
  if (!spec) return state;

  const actKey = `prof_act_${spec.id}`;
  if (state.actionsTakenThisYear.includes(actKey)) {
    return {
      ...state,
      lastOutcomeToast: {
        title: 'Đã thực hiện nghiệp vụ này năm nay',
        text: 'Hãy thử các nghiệp vụ khác trong nghề hoặc bấm + TUỔI sang năm mới!',
        tone: 'neutral',
      },
    };
  }

  const baseNext: LifeState = {
    ...state,
    actionsTakenThisYear: [...state.actionsTakenThisYear, actKey],
  };

  if (spec.mode === 'kpi_skill') {
    const kpiAdd = randInt(12, 20, rng);
    return {
      ...baseNext,
      smarts: clamp(state.smarts + 4),
      stress: clamp(state.stress + 5),
      job: { ...job, performance: clamp(job.performance + kpiAdd) },
      logs: pushLog(
        state.logs,
        state.age,
        `${spec.label} tại vị trí ${job.title}: Hoàn thành xuất sắc, KPI công việc tăng +${kpiAdd}%!`,
        'career',
        'Nghiệp vụ Giỏi',
        rng,
      ),
      lastOutcomeToast: {
        title: '🎯 Nghiệp vụ xuất sắc!',
        text: `KPI +${kpiAdd}%, Trí tuệ +4%! Rất dễ được xét Thăng chức!`,
        tone: 'good',
      },
    };
  }

  if (spec.mode === 'side_money') {
    const bonus = Math.round(job.salary * (0.18 + rng() * 0.22));
    return {
      ...baseNext,
      cash: state.cash + bonus,
      totalEarned: state.totalEarned + bonus,
      stress: clamp(state.stress + 6),
      happiness: clamp(state.happiness + 8),
      logs: pushLog(
        state.logs,
        state.age,
        `${spec.label}: Nhờ tay nghề ${job.title} vững vàng, bạn thu thêm +${formatVND(bonus)} ngoài lương chính!`,
        'money',
        'Thu nhập Chuyên môn',
        rng,
      ),
      lastOutcomeToast: {
        title: `💼 Thu thêm +${formatVND(bonus)}!`,
        text: 'Tay nghề cao giúp bạn hái ra tiền ngoài giờ hành chính!',
        tone: 'good',
      },
    };
  }

  if (spec.mode === 'high_reward') {
    const winProb = 0.52 + (state.smarts / 100) * 0.3;
    if (rng() < winProb) {
      const jackpot = Math.round(job.salary * (0.35 + rng() * 0.45));
      return {
        ...baseNext,
        cash: state.cash + jackpot,
        totalEarned: state.totalEarned + jackpot,
        fame: clamp(state.fame + 7),
        happiness: clamp(state.happiness + 14),
        job: { ...job, performance: clamp(job.performance + 14) },
        logs: pushLog(
          state.logs,
          state.age,
          `🏆 Thắng lớn nghiệp vụ "${spec.label}"! Thu thưởng & hoa hồng +${formatVND(jackpot)} kèm +14% KPI!`,
          'career',
          '🏆 Đột Phá Nghề',
          rng,
        ),
        lastOutcomeToast: {
          title: `🏆 Thắng đậm +${formatVND(jackpot)}!`,
          text: 'Vừa rủng rỉnh tiền thưởng vừa sáng bừng hồ sơ thăng tiến!',
          tone: 'good',
        },
      };
    }
    return {
      ...baseNext,
      stress: clamp(state.stress + 10),
      smarts: clamp(state.smarts + 3),
      logs: pushLog(
        state.logs,
        state.age,
        `Thử sức ca khó "${spec.label}" nhưng chưa chốt được kết quả như ý, đúc rút thêm nhiều kinh nghiệm thực chiến (+3 Trí tuệ).`,
        'career',
        undefined,
        rng,
      ),
      lastOutcomeToast: {
        title: 'Ca khó đầy thử thách!',
        text: 'Chưa nổ thưởng lớn nhưng tích lũy thêm +3% Trí tuệ thực chiến.',
        tone: 'neutral',
      },
    };
  }

  // fame_karma
  return {
    ...baseNext,
    karma: clamp(state.karma + 15),
    fame: clamp(state.fame + 10),
    happiness: clamp(state.happiness + 12),
    job: { ...job, performance: clamp(job.performance + 8) },
    logs: pushLog(
      state.logs,
      state.age,
      `${spec.label}: Uy tín nghề nghiệp và tâm đức của bạn lan tỏa mạnh mẽ (+15 Nghiệp lành, +10 Danh tiếng)!`,
      'fame',
      'Uy tín Ngành',
      rng,
    ),
    lastOutcomeToast: {
      title: '🌟 Vang danh trong ngành!',
      text: '+15 Nghiệp lành, +10% Danh tiếng, +8% KPI!',
      tone: 'good',
    },
  };
}

// ============================================================================
// 3. UNIVERSAL REAL-LIFE WORKPLACE ACTIONS (PROMOTION, JOB HOP, LEAVE, GRAFT)
// ============================================================================

export type WorkplaceRealAction =
  | 'ask_promotion'
  | 'job_hop_rival'
  | 'cert_training'
  | 'team_drinks'
  | 'paid_vacation'
  | 'shady_kickback';

export function performWorkplaceRealLifeAction(
  state: LifeState,
  action: WorkplaceRealAction,
  rng: RNG = Math.random,
): LifeState {
  const job = state.job;
  if (!job || state.inPrison) return state;
  const track = CAREER_TRACKS.find((t) => t.id === job.trackId);

  if (action === 'ask_promotion') {
    if (state.actionsTakenThisYear.includes('ask_promo')) {
      return {
        ...state,
        lastOutcomeToast: { title: 'Đã nộp đơn xin thăng chức năm nay', text: 'Hãy chờ kỳ đánh giá năm sau!', tone: 'neutral' },
      };
    }
    if (!track || job.tierIndex >= track.tiers.length - 1) {
      return {
        ...state,
        lastOutcomeToast: {
          title: 'Đã ở Đỉnh cao Cấp bậc Ngành!',
          text: `Bạn đã ngồi ghế cao nhất (${job.title}) — hãy dùng nút Đàm phán Tăng lương hoặc Mở Tập đoàn riêng!`,
          tone: 'neutral',
        },
      };
    }

    const peers = state.peers && state.peers.length > 0 ? state.peers : generatePeersIfNeeded(state, rng);
    const boss = peers.find((p) => p.role === 'boss');
    const bossRel = boss?.relationship ?? 60;
    const readyScore = job.performance * 0.55 + bossRel * 0.25 + Math.min(30, job.yearsInTier * 10);

    if (readyScore >= 72) {
      const nextIdx = job.tierIndex + 1;
      const nextTier = track.tiers[nextIdx];
      const newSalary = Math.max(nextTier.baseSalary, Math.round(job.salary * 1.24));
      return {
        ...state,
        actionsTakenThisYear: [...state.actionsTakenThisYear, 'ask_promo'],
        happiness: clamp(state.happiness + 18),
        highestTitle: nextTier.title,
        job: {
          ...job,
          tierIndex: nextIdx,
          title: nextTier.title,
          salary: newSalary,
          yearsInTier: 0,
          performance: clamp(job.performance + 6),
        },
        logs: pushLog(
          state.logs,
          state.age,
          `🎖️ Đề bạt thành công! Nhờ KPI ${job.performance}% xuất sắc, bạn được thăng chức lên "${nextTier.title}" với mức lương mới ${formatVND(newSalary)}/năm!`,
          'career',
          '🎖️ Thăng Chức',
          rng,
        ),
        lastOutcomeToast: {
          title: `🎖️ Lên chức ${nextTier.title}!`,
          text: `Lương mới: ${formatVND(newSalary)}/năm!`,
          tone: 'good',
        },
      };
    }

    return {
      ...state,
      actionsTakenThisYear: [...state.actionsTakenThisYear, 'ask_promo'],
      happiness: clamp(state.happiness - 4),
      lastOutcomeToast: {
        title: 'Chưa đủ điểm xét Thăng chức vượt cấp',
        text: `Cần cày thêm KPI (hiện ${job.performance}%), lấy lòng Sếp hoặc tích thêm thâm niên!`,
        tone: 'bad',
      },
    };
  }

  if (action === 'job_hop_rival') {
    if (state.actionsTakenThisYear.includes('job_hop')) {
      return {
        ...state,
        lastOutcomeToast: { title: 'Vừa mới nhảy việc năm nay!', text: 'Nhảy việc liên tục trong 1 năm sẽ làm xấu CV!', tone: 'neutral' },
      };
    }
    const winOffer = job.performance >= 68 && rng() < 0.75;
    if (!winOffer) {
      return {
        ...state,
        actionsTakenThisYear: [...state.actionsTakenThisYear, 'job_hop'],
        lastOutcomeToast: {
          title: 'Đối thủ chưa mở headcount phù hợp',
          text: 'Hãy nâng KPI trên 70% để Headhunter săn đón với mức lương cao hơn!',
          tone: 'bad',
        },
      };
    }
    const bumpPct = randInt(18, 28, rng);
    const newSal = Math.round(job.salary * (1 + bumpPct / 100));
    const signingBonus = Math.round(job.salary * 0.12);
    return {
      ...state,
      cash: state.cash + signingBonus,
      totalEarned: state.totalEarned + signingBonus,
      happiness: clamp(state.happiness + 14),
      actionsTakenThisYear: [...state.actionsTakenThisYear, 'job_hop'],
      peers: [], // New company -> fresh boss & coworkers!
      job: {
        ...job,
        salary: newSal,
      },
      logs: pushLog(
        state.logs,
        state.age,
        `🔄 Nhảy việc cao tay sang Tập đoàn đối thủ cùng vị trí "${job.title}": Lương tăng vọt +${bumpPct}% lên ${formatVND(newSal)}/năm kèm thưởng ký hợp đồng (Signing Bonus) +${formatVND(signingBonus)}!`,
        'career',
        `🔄 Nhảy Việc +${bumpPct}%`,
        rng,
      ),
      lastOutcomeToast: {
        title: `🔄 Nhảy việc tăng +${bumpPct}% Lương!`,
        text: `Lương mới ${formatVND(newSal)}/năm + Thưởng đón người ${formatVND(signingBonus)}!`,
        tone: 'good',
      },
    };
  }

  if (action === 'cert_training') {
    const fee = 8_000_000;
    if (state.cash < fee) {
      return {
        ...state,
        lastOutcomeToast: { title: 'Thiếu học phí Chứng chỉ Quốc tế', text: `Cần ${formatVND(fee)}.`, tone: 'bad' },
      };
    }
    return {
      ...state,
      cash: state.cash - fee,
      smarts: clamp(state.smarts + 6),
      job: { ...job, performance: clamp(job.performance + 15) },
      logs: pushLog(
        state.logs,
        state.age,
        '🎓 Hoàn thành khóa Chứng chỉ Nghiệp vụ Quốc tế nâng cao (+6 Trí tuệ, +15% KPI công việc)!',
        'career',
        'Chứng chỉ Quốc tế',
        rng,
      ),
      lastOutcomeToast: {
        title: '🎓 Đã lấy Chứng chỉ Chuyên ngành!',
        text: '+6% Trí tuệ, +15% KPI — rộng cửa thăng tiến!',
        tone: 'good',
      },
    };
  }

  if (action === 'team_drinks') {
    const cost = 3_000_000;
    if (state.cash < cost) {
      return {
        ...state,
        lastOutcomeToast: { title: 'Chưa đủ tiền khao phòng ban', text: `Cần ${formatVND(cost)}.`, tone: 'bad' },
      };
    }
    const peers = state.peers && state.peers.length > 0 ? state.peers : generatePeersIfNeeded(state, rng);
    return {
      ...state,
      cash: state.cash - cost,
      happiness: clamp(state.happiness + 10),
      stress: clamp(state.stress - 12),
      peers: peers.map((p) => ({ ...p, relationship: clamp(p.relationship + 14) })),
      job: { ...job, performance: clamp(job.performance + 7) },
      logs: pushLog(
        state.logs,
        state.age,
        '🍻 Chủ trì buổi liên hoan Lẩu nướng gắn kết cả phòng ban & Sếp — quan hệ công sở mặn nồng (+14% thiện cảm toàn phòng)!',
        'career',
        undefined,
        rng,
      ),
      lastOutcomeToast: {
        title: '🍻 Cả phòng quý mến bạn!',
        text: '+14% Thiện cảm Sếp & Đồng nghiệp, Xả Stress!',
        tone: 'good',
      },
    };
  }

  if (action === 'paid_vacation') {
    if (state.actionsTakenThisYear.includes('paid_leave')) {
      return {
        ...state,
        lastOutcomeToast: { title: 'Đã dùng hết phép năm', text: 'Bạn đã nghỉ phép thường niên năm nay rồi!', tone: 'neutral' },
      };
    }
    return {
      ...state,
      actionsTakenThisYear: [...state.actionsTakenThisYear, 'paid_leave'],
      stress: clamp(state.stress - 28),
      happiness: clamp(state.happiness + 14),
      health: clamp(state.health + 7),
      logs: pushLog(
        state.logs,
        state.age,
        '🏖️ Xin nghỉ phép năm hưởng nguyên lương đi nghỉ ngơi nạp lại 100% năng lượng (-28% Stress, +14% Hạnh phúc)!',
        'health',
        'Nghỉ phép năm',
        rng,
      ),
      lastOutcomeToast: {
        title: '🏖️ Sạc đầy năng lượng!',
        text: 'Stress giảm -28%, Hạnh phúc +14%, Sức khỏe +7%!',
        tone: 'good',
      },
    };
  }

  // shady_kickback (Hoa hồng gầm bàn / ăn mảnh ngầm trong nghề)
  const caught = rng() < 0.28;
  if (caught) {
    const severeLaw = rng() < 0.35;
    if (severeLaw) {
      return {
        ...state,
        job: null,
        karma: clamp(state.karma - 20),
        pendingPolice: {
          crimeName: `Tham ô & nhận hoa hồng trái phép tại vị trí ${job.title}`,
          potentialYears: 3,
          bribeAmount: Math.max(50_000_000, Math.round(job.salary * 0.4)),
        },
      };
    }
    return {
      ...state,
      job: null,
      happiness: clamp(state.happiness - 22),
      karma: clamp(state.karma - 16),
      logs: pushLog(
        state.logs,
        state.age,
        `🚫 Thanh tra nội bộ phát hiện bạn nhận "hoa hồng gầm bàn" khi đang làm ${job.title} — quyết định SA THẢI có hiệu lực ngay lập tức!`,
        'crime',
        'Bị sa thải!',
        rng,
      ),
      lastOutcomeToast: {
        title: '🚫 Bị Thanh tra phát giác & Sa thải!',
        text: 'Đi đêm lắm có ngày gặp ma — bạn đã mất việc!',
        tone: 'bad',
      },
    };
  }

  const kickback = Math.round(job.salary * (0.35 + rng() * 0.45));
  return {
    ...state,
    cash: state.cash + kickback,
    totalEarned: state.totalEarned + kickback,
    karma: clamp(state.karma - 18),
    happiness: clamp(state.happiness + 9),
    logs: pushLog(
      state.logs,
      state.age,
      `😈 Lén ký nháy nhận khoản "hoa hồng gầm bàn" êm ru ngoài sổ sách, bỏ túi riêng +${formatVND(kickback)}!`,
      'crime',
      'Ăn mảnh ngầm',
      rng,
    ),
    lastOutcomeToast: {
      title: `😈 Đút túi ngầm +${formatVND(kickback)}!`,
      text: 'Phi vụ gầm bàn trót lọt nhưng Nghiệp lành giảm -18%!',
      tone: 'good',
    },
  };
}

// ============================================================================
// 4. EXPANDED SPECIAL CAREERS, MILITARY, ROYALTY & POLITICS OPERATIONS
// ============================================================================

export function performExpandedSpecialRoleAction(
  state: LifeState,
  action:
    | 'mil_command_academy'
    | 'mil_border_patrol'
    | 'mil_disaster_relief'
    | 'pol_megaproject'
    | 'pol_anticorruption'
    | 'pol_summit'
    | 'roy_state_banquet'
    | 'roy_knighthood'
    | 'ath_shoe_deal'
    | 'ath_cryo_recovery'
    | 'star_brand_empire',
  rng: RNG = Math.random,
): LifeState {
  if (state.inPrison) return state;

  if (action === 'mil_command_academy' && state.military) {
    if (state.actionsTakenThisYear.includes('mil_acad')) {
      return { ...state, lastOutcomeToast: { title: 'Đã tu nghiệp Sĩ quan năm nay', text: 'Hãy áp dụng kiến thức thao trường!', tone: 'neutral' } };
    }
    const nextIdx = Math.min(MILITARY_RANKS.length - 1, state.military.rankIndex + (rng() < 0.6 ? 1 : 0));
    const nextRank = MILITARY_RANKS[nextIdx];
    return {
      ...state,
      smarts: clamp(state.smarts + 6),
      actionsTakenThisYear: [...state.actionsTakenThisYear, 'mil_acad'],
      highestTitle: nextRank.title,
      military: {
        ...state.military,
        rankIndex: nextIdx,
        rankTitle: nextRank.title,
        salary: nextRank.baseSalary,
      },
      logs: pushLog(
        state.logs,
        state.age,
        `🎖️ Hoàn thành xuất sắc khóa Chỉ huy Tham mưu Cao cấp! Quân hàm hiện tại: ${nextRank.title}.`,
        'career',
        nextRank.title,
        rng,
      ),
      lastOutcomeToast: { title: `🎖️ Học viện Chỉ huy (${nextRank.title})!`, text: '+6% Trí tuệ quân sự & củng cố quân hàm!', tone: 'good' },
    };
  }

  if (action === 'mil_border_patrol' && state.military) {
    const allowance = 45_000_000;
    return {
      ...state,
      cash: state.cash + allowance,
      totalEarned: state.totalEarned + allowance,
      health: clamp(state.health + 5),
      karma: clamp(state.karma + 15),
      logs: pushLog(state.logs, state.age, `🌊 Tuần tra biên cương & hải đảo giữ vững chủ quyền, nhận phụ cấp đặc thù +${formatVND(allowance)}!`, 'career', 'Tuần tra', rng),
      lastOutcomeToast: { title: '🌊 Hoàn thành tuần tra!', text: `+${formatVND(allowance)} phụ cấp, +15 Nghiệp lành!`, tone: 'good' },
    };
  }

  if (action === 'mil_disaster_relief' && state.military) {
    return {
      ...state,
      karma: clamp(state.karma + 22),
      fame: clamp(state.fame + 10),
      happiness: clamp(state.happiness + 14),
      logs: pushLog(state.logs, state.age, '🚁 Hành quân xuyên đêm cứu trợ đồng bào vùng bão lũ, thắt chặt tình quân dân cá nước!', 'career', 'Bộ đội Cụ Hồ', rng),
      lastOutcomeToast: { title: '🚁 Dân tin yêu ngợi ca!', text: '+22 Nghiệp lành, +10% Danh tiếng!', tone: 'good' },
    };
  }

  if (action === 'pol_megaproject' && state.politics) {
    return {
      ...state,
      karma: clamp(state.karma + 14),
      fame: clamp(state.fame + 12),
      politics: { ...state.politics, approval: clamp(state.politics.approval + 14) },
      logs: pushLog(state.logs, state.age, '🛣️ Cắt băng khởi công tuyến Cao tốc Bắc - Nam & Metro đô thị mới khiến cử tri phấn khởi (+14% Tín nhiệm)!', 'career', 'Hạ tầng Quốc gia', rng),
      lastOutcomeToast: { title: '🛣️ Đại công trình đi vào lịch sử!', text: 'Tỉ lệ cử tri tín nhiệm +14%!', tone: 'good' },
    };
  }

  if (action === 'pol_anticorruption' && state.politics) {
    return {
      ...state,
      karma: clamp(state.karma + 20),
      fame: clamp(state.fame + 16),
      politics: { ...state.politics, approval: clamp(state.politics.approval + 18) },
      logs: pushLog(state.logs, state.age, '🔥 Phát động chiến dịch Thanh tra Chống tham nhũng không vùng cấm, thu hồi nghìn tỷ ngân sách (+18% Tín nhiệm)!', 'career', 'Chống tham nhũng', rng),
      lastOutcomeToast: { title: '🔥 Lòng dân đồng thuận cao độ!', text: '+18% Tín nhiệm cử tri, +20 Nghiệp lành!', tone: 'good' },
    };
  }

  if (action === 'pol_summit' && state.politics) {
    return {
      ...state,
      fame: clamp(state.fame + 18),
      smarts: clamp(state.smarts + 4),
      politics: { ...state.politics, approval: clamp(state.politics.approval + 10) },
      logs: pushLog(state.logs, state.age, '🤝 Chủ trì Hội nghị Thượng đỉnh Kinh tế Quốc tế thu hút hàng chục tỷ đô vốn FDI!', 'fame', 'Ngoại giao Đỉnh cao', rng),
      lastOutcomeToast: { title: '🤝 Vị thế Quốc tế nâng tầm!', text: '+18% Danh tiếng, +10% Tín nhiệm!', tone: 'good' },
    };
  }

  if (action === 'roy_state_banquet' && state.royalty) {
    const cost = 250_000_000;
    if (state.cash < cost) {
      return { ...state, lastOutcomeToast: { title: 'Thiếu ngân quỹ Quốc yến', text: `Cần ${formatVND(cost)}.`, tone: 'bad' } };
    }
    return {
      ...state,
      cash: state.cash - cost,
      fame: clamp(state.fame + 15),
      happiness: clamp(state.happiness + 16),
      royalty: { ...state.royalty, respect: clamp(state.royalty.respect + 12) },
      logs: pushLog(state.logs, state.age, '🏰 Mở Đại Quốc yến Hoàng cung nguy nga tiếp đón Hoàng실 và Nguyên thủ các cường quốc (+12% Uy vọng)!', 'fame', 'Quốc Yến', rng),
      lastOutcomeToast: { title: '🏰 Quốc Yến lẫy lừng năm châu!', text: '+12% Uy vọng Hoàng gia, +15% Danh tiếng!', tone: 'good' },
    };
  }

  if (action === 'roy_knighthood' && state.royalty) {
    return {
      ...state,
      karma: clamp(state.karma + 14),
      royalty: { ...state.royalty, respect: clamp(state.royalty.respect + 10) },
      logs: pushLog(state.logs, state.age, '⚔️ Cử hành lễ Phong Tước Hiệp sĩ cho các nhà khoa học, bác sĩ & nghệ sĩ cống hiến xuất sắc!', 'fame', 'Phong Tước', rng),
      lastOutcomeToast: { title: '⚔️ Đã ban Tước hiệu Hoàng gia!', text: '+10% Uy vọng triều đình!', tone: 'good' },
    };
  }

  if (action === 'ath_shoe_deal' && state.proAthlete) {
    const deal = Math.round(state.proAthlete.annualSalary * 0.55 + state.fame * 4_500_000);
    return {
      ...state,
      cash: state.cash + deal,
      totalEarned: state.totalEarned + deal,
      fame: clamp(state.fame + 12),
      logs: pushLog(state.logs, state.age, `👟 Ra mắt dòng Giày Thể thao Chữ ký riêng cháy hàng toàn cầu, thu bản quyền +${formatVND(deal)}!`, 'money', 'Giày Chữ Ký', rng),
      lastOutcomeToast: { title: `👟 Thu bản quyền +${formatVND(deal)}!`, text: 'Thương hiệu cá nhân phủ sóng các sân vận động!', tone: 'good' },
    };
  }

  if (action === 'ath_cryo_recovery' && state.proAthlete) {
    const cost = 35_000_000;
    if (state.cash < cost) return state;
    return {
      ...state,
      cash: state.cash - cost,
      health: clamp(state.health + 16),
      proAthlete: { ...state.proAthlete, skill: clamp(state.proAthlete.skill + 6) },
      logs: pushLog(state.logs, state.age, '🧊 Phục hồi cơ bắp bằng Buồng lạnh Nitơ Cryotherapy chuẩn siêu sao châu Âu (+16% Sức khỏe, +6% Kỹ năng)!', 'health', undefined, rng),
      lastOutcomeToast: { title: '🧊 Thể lực sung mãn 100%!', text: '+16% Sức khỏe, +6% Phong độ thi đấu!', tone: 'good' },
    };
  }

  if (action === 'star_brand_empire' && state.specialCareer) {
    const royaltyCash = randInt(180_000_000, 780_000_000, rng);
    return {
      ...state,
      cash: state.cash + royaltyCash,
      totalEarned: state.totalEarned + royaltyCash,
      fame: clamp(state.fame + 12),
      logs: pushLog(state.logs, state.age, `💄 Ra mắt dòng Nước hoa & Thời trang mang tên Ngôi sao ${state.fullName}, thu lợi nhuận bản quyền +${formatVND(royaltyCash)}!`, 'money', 'Thương hiệu Sao', rng),
      lastOutcomeToast: { title: `💄 Doanh thu Ngôi sao +${formatVND(royaltyCash)}!`, text: 'Fan hâm mộ săn lùng sạch kệ ngay ngày mở bán!', tone: 'good' },
    };
  }

  return state;
}
