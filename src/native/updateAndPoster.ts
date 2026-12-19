import { formatVND } from '../data/worldData';
import { computeFullNetWorth } from '../engine/expansionEngine';
import { getActiveMacroCycle } from '../engine/v62Engine';
import { LifeState } from '../types/game';

export const CURRENT_APP_VERSION = '6.2.0';
const GITHUB_LATEST_RELEASE_API =
  'https://api.github.com/repos/nduc99911/bilife/releases/latest';

export interface AppUpdateInfo {
  latestVersion: string;
  title: string;
  apkDownloadUrl: string;
  releaseUrl: string;
}

function compareSemver(a: string, b: string): number {
  const pa = a.replace(/^v/i, '').split('.').map((n) => parseInt(n, 10) || 0);
  const pb = b.replace(/^v/i, '').split('.').map((n) => parseInt(n, 10) || 0);
  for (let i = 0; i < 3; i++) {
    const diff = (pa[i] ?? 0) - (pb[i] ?? 0);
    if (diff !== 0) return diff;
  }
  return 0;
}

/**
 * Non-blocking GitHub Releases Auto-Update Checker.
 * Fails silently offline (0 crashes, 0 blocking UI).
 */
export async function checkForAppUpdate(): Promise<AppUpdateInfo | null> {
  if (typeof fetch !== 'function') return null;
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    const res = await fetch(GITHUB_LATEST_RELEASE_API, {
      headers: { Accept: 'application/vnd.github+json' },
      signal: controller.signal,
    });
    clearTimeout(timer);
    if (!res.ok) return null;

    const data = (await res.json()) as {
      tag_name?: string;
      name?: string;
      html_url?: string;
      assets?: { name?: string; browser_download_url?: string }[];
    };
    const tag = (data.tag_name ?? '').replace(/^v/i, '').trim();
    if (!tag || compareSemver(tag, CURRENT_APP_VERSION) <= 0) {
      return null;
    }

    const apkAsset = (data.assets ?? []).find((a) => (a.name ?? '').toLowerCase().endsWith('.apk'));
    return {
      latestVersion: tag,
      title: data.name || `BiLife VN v${tag}`,
      apkDownloadUrl: apkAsset?.browser_download_url || data.html_url || 'https://github.com/nduc99911/bilife/releases',
      releaseUrl: data.html_url || 'https://github.com/nduc99911/bilife/releases',
    };
  } catch {
    return null;
  }
}

/**
 * Generates a high-resolution 1080x1350 Crimson & Gold Collectible Poster PNG
 * showing the player's life profile / tombstone stats for 1-tap Zalo/Messenger sharing!
 */
export async function exportLifePosterPng(
  life: LifeState,
  subtitle: string,
  mode: 'profile' | 'tombstone' = 'profile',
): Promise<'shared' | 'downloaded' | 'unsupported'> {
  if (typeof document === 'undefined') return 'unsupported';

  const W = 1080;
  const H = 1350;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return 'unsupported';

  // 1. Background gradient (Crimson Hero for Profile, Royal Slate-Granite for Tombstone)
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  if (mode === 'tombstone') {
    bg.addColorStop(0, '#1e293b');
    bg.addColorStop(0.55, '#0f172a');
    bg.addColorStop(1, '#020617');
  } else {
    bg.addColorStop(0, '#dc2626');
    bg.addColorStop(0.32, '#991b1b');
    bg.addColorStop(1, '#0f1b2e');
  }
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Decorative subtle diagonal stripes
  ctx.save();
  ctx.fillStyle = 'rgba(255, 224, 102, 0.05)';
  for (let x = -H; x < W + H; x += 90) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + 36, 0);
    ctx.lineTo(x - H * 0.4 + 36, H);
    ctx.lineTo(x - H * 0.4, H);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  // Golden outer frame
  ctx.strokeStyle = 'rgba(255, 224, 102, 0.65)';
  ctx.lineWidth = 8;
  roundRect(ctx, 36, 36, W - 72, H - 72, 42);
  ctx.stroke();

  // Header Brand Pill
  ctx.fillStyle = '#ffe066';
  ctx.font = '900 54px "Be Vietnam Pro", "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('BILIFE VIỆT NAM', W / 2, 132);

  ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
  ctx.font = '700 26px "Be Vietnam Pro", "Segoe UI", sans-serif';
  ctx.fillText(
    mode === 'tombstone'
      ? 'BIA MỘ HUYỀN THOẠI • KÝ ỨC GIA TỘC'
      : `HỒ SƠ KIẾP NGƯỜI • ${life.dynastyName.toUpperCase()}`,
    W / 2,
    176,
  );

  // Main White-Gold Card Body
  ctx.fillStyle = mode === 'tombstone' ? '#1e293b' : '#ffffff';
  roundRect(ctx, 74, 220, W - 148, 930, 34);
  ctx.fill();
  ctx.strokeStyle = mode === 'tombstone' ? '#64748b' : '#e2e8f0';
  ctx.lineWidth = 3;
  ctx.stroke();

  const textMain = mode === 'tombstone' ? '#f8fafc' : '#0f172a';
  const textSub = mode === 'tombstone' ? '#cbd5e1' : '#475569';

  // Character Name & Age
  ctx.fillStyle = textMain;
  ctx.font = '900 56px "Be Vietnam Pro", "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(life.fullName, W / 2, 315);

  ctx.fillStyle = '#dc2626';
  ctx.font = '800 30px "Be Vietnam Pro", "Segoe UI", sans-serif';
  ctx.fillText(
    `${mode === 'tombstone' ? 'Hưởng thọ' : 'Tuổi hiện tại'}: ${life.age} tuổi • Đời thứ ${life.generation} • ${life.hometown}`,
    W / 2,
    368,
  );

  ctx.fillStyle = textSub;
  ctx.font = '600 28px "Be Vietnam Pro", "Segoe UI", sans-serif';
  ctx.fillText(truncateText(subtitle, 54), W / 2, 415);

  // Net Worth Highlight Box
  const netWorth = computeFullNetWorth(life);
  const nwGrad = ctx.createLinearGradient(120, 455, W - 120, 575);
  nwGrad.addColorStop(0, '#0f2544');
  nwGrad.addColorStop(1, '#1e3a5f');
  ctx.fillStyle = nwGrad;
  roundRect(ctx, 120, 455, W - 240, 126, 24);
  ctx.fill();

  ctx.fillStyle = '#93c5fd';
  ctx.font = '700 24px "Be Vietnam Pro", "Segoe UI", sans-serif';
  ctx.fillText('TỔNG TÀI SẢN RÒNG (NET WORTH)', W / 2, 498);

  ctx.fillStyle = '#4ade80';
  ctx.font = '900 54px "JetBrains Mono", "Segoe UI", monospace';
  ctx.fillText(formatVND(netWorth), W / 2, 558);

  // 4 Iconic BitLife Horizontal Stat Bars
  const stats = [
    { label: 'Hạnh phúc', val: life.happiness },
    { label: 'Sức khỏe', val: life.health },
    { label: 'Trí tuệ', val: life.smarts },
    { label: 'Nhan sắc', val: life.looks },
  ];

  let barY = 630;
  for (const st of stats) {
    ctx.textAlign = 'left';
    ctx.fillStyle = textMain;
    ctx.font = '700 28px "Be Vietnam Pro", "Segoe UI", sans-serif';
    ctx.fillText(st.label, 126, barY + 26);

    const trackX = 310;
    const trackW = 540;
    ctx.fillStyle = mode === 'tombstone' ? '#334155' : '#e2e8f0';
    roundRect(ctx, trackX, barY, trackW, 34, 17);
    ctx.fill();

    const fillColor = st.val > 50 ? '#16a34a' : st.val >= 25 ? '#eab308' : '#dc2626';
    ctx.fillStyle = fillColor;
    const fw = Math.max(24, Math.round((trackW * Math.max(0, Math.min(100, st.val))) / 100));
    roundRect(ctx, trackX, barY, fw, 34, 17);
    ctx.fill();

    ctx.textAlign = 'right';
    ctx.fillStyle = textMain;
    ctx.font = '800 28px "JetBrains Mono", monospace';
    ctx.fillText(`${st.val}%`, W - 126, barY + 27);
    barY += 58;
  }

  // Highlights Grid (2x2)
  const macro = getActiveMacroCycle(life);
  const childrenCount = life.relationships.filter((r) => r.role === 'child').length;
  const boxes = [
    { k: 'Đế chế / Nghề nghiệp', v: life.business ? `${life.business.companyName} (${life.business.branches} CN)` : life.highestTitle },
    { k: 'Tài sản & Sưu tầm', v: `${life.properties.length} BĐS • ${(life.auctionVault?.length ?? 0) + life.heirlooms.length} Cổ vật` },
    { k: 'Gia tộc & Danh tiếng', v: `${childrenCount} Con • Danh tiếng ${life.fame}%` },
    { k: 'Kinh tế & Nghiệp quả', v: `${macro.shortTag} • Karma ${life.karma}%` },
  ];

  const boxW = (W - 240 - 24) / 2;
  const boxH = 104;
  boxes.forEach((b, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const bx = 120 + col * (boxW + 24);
    const by = 885 + row * (boxH + 18);
    ctx.fillStyle = mode === 'tombstone' ? '#0f172a' : '#f1f5f9';
    roundRect(ctx, bx, by, boxW, boxH, 18);
    ctx.fill();

    ctx.textAlign = 'left';
    ctx.fillStyle = textSub;
    ctx.font = '700 21px "Be Vietnam Pro", "Segoe UI", sans-serif';
    ctx.fillText(b.k, bx + 20, by + 38);

    ctx.fillStyle = textMain;
    ctx.font = '800 24px "Be Vietnam Pro", "Segoe UI", sans-serif';
    ctx.fillText(truncateText(b.v, 28), bx + 20, by + 76);
  });

  // Footer CTA Banner
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffe066';
  ctx.font = '800 28px "Be Vietnam Pro", "Segoe UI", sans-serif';
  ctx.fillText('Chơi miễn phí trên Android APK & Web: nduc99911.github.io/bilife', W / 2, 1228);

  ctx.fillStyle = 'rgba(255,255,255,0.72)';
  ctx.font = '600 22px "Be Vietnam Pro", "Segoe UI", sans-serif';
  ctx.fillText(`BiLife VN v${CURRENT_APP_VERSION} • Mô Phỏng Trọn Vẹn Kiếp Người Việt Nam`, W / 2, 1272);

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob((b) => resolve(b), 'image/png'),
  );
  if (!blob) return 'unsupported';

  const safeName = life.fullName.replace(/[^a-zA-Z0-9_\u00C0-\u024F\u1E00-\u1EFF]+/g, '_');
  const filename = `BiLife_${safeName}_${life.age}tuoi.png`;

  try {
    const file = new File([blob], filename, { type: 'image/png' });
    if (
      typeof navigator !== 'undefined' &&
      typeof navigator.share === 'function' &&
      typeof navigator.canShare === 'function' &&
      navigator.canShare({ files: [file] })
    ) {
      await navigator.share({
        title: `BiLife VN — ${life.fullName}`,
        text: `Chiến tích kiếp người ${life.fullName} (${life.age} tuổi, ${formatVND(netWorth)})!`,
        files: [file],
      });
      return 'shared';
    }
  } catch {
    // Fallback to direct download
  }

  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  return 'downloaded';
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function truncateText(text: string, max: number): string {
  return text.length > max ? `${text.slice(0, max - 1)}…` : text;
}
