import React, { useRef, useState } from 'react';
import { Clock, Copy, Download, FolderOpen, History, Save, Upload, X } from 'lucide-react';
import { formatVND } from '../data/worldData';
import { normalizeLifeState } from '../engine/expansionEngine';
import { calculateNetWorth } from '../engine/lifeEngine';
import {
  readSaveSlots,
  SaveSlotRecord,
  writeLifeToSaveSlot,
} from '../engine/omegaEngine';
import { soundFX } from '../engine/sound';
import { LifeState } from '../types/game';

// ======================== 1. TIME MACHINE MODAL (CỖ MÁY THỜI GIAN) ========================

interface TimeMachineModalProps {
  life: LifeState;
  onRewind: (yearsBack: number) => void;
  onClose: () => void;
}

export const TimeMachineModal: React.FC<TimeMachineModalProps> = ({
  life,
  onRewind,
  onClose,
}) => {
  const snapCount = (life.historySnapshots ?? []).length;
  const options = [1, 2, 3, 5, 8].filter((y) => y <= snapCount);

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-stamp stamp-fame" style={{ justifyContent: 'space-between' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <History size={16} />
            <span>⏳ Cỗ Máy Thời Gian BitLife (Time Machine)</span>
          </span>
          <button
            type="button"
            onClick={onClose}
            style={{ background: 'transparent', border: 'none', color: 'inherit', cursor: 'pointer' }}
            aria-label="Đóng Cỗ Máy Thời Gian"
          >
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <h2 className="event-modal-title">Bẻ Cong Dòng Thời Gian</h2>
          <p className="event-modal-prompt">
            Quay ngược về quá khứ để né kiếp nạn tử thần, sửa sai quyết định hoặc bắt đáy Vàng /
            Chứng khoán / Crypto như nhà tiên tri! (Đang lưu <strong>{snapCount}</strong> mốc năm gần
            nhất).
          </p>

          {snapCount === 0 ? (
            <div className="empty-hint">
              Hãy bấm <strong>+ Tuổi</strong> sống thêm ít nhất 1 năm để Cỗ Máy Thời Gian ghi nhận mốc
              lịch sử đầu tiên!
            </div>
          ) : (
            <div className="choice-stack">
              {options.map((yrs) => {
                const targetAge = Math.max(0, life.age - yrs);
                return (
                  <button
                    key={yrs}
                    type="button"
                    className="choice-btn"
                    onClick={() => {
                      soundFX.playSuccess();
                      onRewind(yrs);
                      onClose();
                    }}
                  >
                    <span className="choice-index mono-num">-{yrs}</span>
                    <span className="choice-label-wrap">
                      <span className="choice-label">
                        ⏳ Tua ngược {yrs} năm — Trở về lúc {targetAge} tuổi
                      </span>
                      <span className="choice-cost">Miễn phí VIP • Viết lại vận mệnh</span>
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ======================== 2. 5-SLOT MULTI-LIFE SAVE/LOAD MANAGER ========================

interface SaveSlotsModalProps {
  life: LifeState;
  onLoadLife: (loaded: LifeState) => void;
  onClose: () => void;
}

export const SaveSlotsModal: React.FC<SaveSlotsModalProps> = ({
  life,
  onLoadLife,
  onClose,
}) => {
  const [slots, setSlots] = useState<SaveSlotRecord[]>(() => readSaveSlots());
  const [banner, setBanner] = useState<string>('');
  const [bannerTone, setBannerTone] = useState<'good' | 'bad'>('good');
  const [pasteCode, setPasteCode] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const netWorth = calculateNetWorth(life);

  const showNotice = (msg: string, tone: 'good' | 'bad' = 'good') => {
    setBannerTone(tone);
    setBanner(msg);
  };

  const handleSaveToSlot = (idx: number) => {
    soundFX.playSuccess();
    const updated = writeLifeToSaveSlot(life, netWorth, idx);
    setSlots(updated);
    showNotice(`💾 Đã lưu "${life.fullName}" (${life.age} tuổi) vào Ô Lưu #${idx + 1}!`);
  };

  const handleLoadFromSlot = (rec: SaveSlotRecord) => {
    try {
      const parsed = JSON.parse(rec.stateJson) as LifeState;
      const normalized = normalizeLifeState(parsed);
      soundFX.playSuccess();
      onLoadLife(normalized);
      onClose();
    } catch {
      showNotice('Không thể đọc dữ liệu ô lưu này.', 'bad');
    }
  };

  const handleExportJsonFile = () => {
    try {
      const payload = JSON.stringify(
        {
          app: 'bilife-vn',
          version: '6.0',
          exportedAt: new Date().toISOString(),
          life,
        },
        null,
        2,
      );
      const blob = new Blob([payload], { type: 'application/json;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const safeName = life.fullName.replace(/[^a-zA-Z0-9_\u00C0-\u024F\u1E00-\u1EFF]+/g, '_');
      const a = document.createElement('a');
      a.href = url;
      a.download = `BiLife_${safeName}_${life.age}tuoi.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      soundFX.playSuccess();
      showNotice(`📤 Đã tải xuống file lưu của "${life.fullName}"! Gửi sang điện thoại APK để chơi tiếp.`);
    } catch {
      showNotice('Không thể xuất file trên thiết bị này, hãy dùng nút "Sao chép Mã Save"!', 'bad');
    }
  };

  const handleCopySaveCode = async () => {
    const raw = JSON.stringify({ app: 'bilife-vn', version: '6.0', life });
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(raw);
      } else {
        const ta = document.createElement('textarea');
        ta.value = raw;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      soundFX.playSuccess();
      showNotice('📋 Đã sao chép toàn bộ Mã Save vào bộ nhớ tạm! Mở bản APK và dán vào để chơi tiếp.');
    } catch {
      showNotice('Trình duyệt chặn Clipboard — hãy dùng nút "Tải File .JSON" thay thế.', 'bad');
    }
  };

  const importSaveText = (rawText: string) => {
    try {
      const trimmed = rawText.trim();
      if (!trimmed) {
        showNotice('Hãy dán Mã Save hoặc chọn file .json trước khi khôi phục.', 'bad');
        return;
      }
      const parsed = JSON.parse(trimmed) as { life?: LifeState } | LifeState;
      const candidate =
        parsed && typeof parsed === 'object' && 'life' in parsed && parsed.life
          ? parsed.life
          : (parsed as LifeState);

      if (!candidate || typeof candidate.fullName !== 'string' || typeof candidate.age !== 'number') {
        showNotice('File hoặc Mã Save không đúng định dạng BiLife VN!', 'bad');
        return;
      }

      const normalized = normalizeLifeState(candidate);
      soundFX.playSuccess();
      onLoadLife(normalized);
      onClose();
    } catch {
      showNotice('Lỗi giải mã dữ liệu Save! Hãy chắc chắn bạn sao chép đầy đủ toàn bộ file/mã.', 'bad');
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      importSaveText(String(reader.result ?? ''));
    };
    reader.onerror = () => {
      showNotice('Không đọc được file .json đã chọn.', 'bad');
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="modal-card modal-wide" onClick={(e) => e.stopPropagation()}>
        <div className="modal-stamp stamp-career" style={{ justifyContent: 'space-between' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <Save size={16} />
            <span>💾 Quản Lý 5 Kiếp Người & Chuyển Save APK</span>
          </span>
          <button
            type="button"
            onClick={onClose}
            style={{ background: 'transparent', border: 'none', color: 'inherit', cursor: 'pointer' }}
            aria-label="Đóng quản lý ô lưu"
          >
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <p className="muted-sm" style={{ marginBottom: 10 }}>
            Lưu kiếp đang chơi vào một trong 5 ô để thoải mái thử sức kiếp Hoàng Tử, Bố Già Mafia hay
            Ma Cà Rồng Bất Tử mà không lo mất nhân vật cũ!
          </p>

          {banner && (
            <div
              className={`outcome-toast ${bannerTone === 'bad' ? 'toast-bad' : 'toast-good'}`}
              style={{ marginBottom: 10 }}
            >
              <span>{banner}</span>
            </div>
          )}

          {/* CHUYỂN SAVE GIỮA WEB & ĐIỆN THOẠI APK */}
          <div className="save-transfer-card">
            <div className="save-transfer-title">📲 Chuyển Save Web ↔ Điện thoại APK</div>
            <p className="muted-sm" style={{ margin: '4px 0 8px' }}>
              Xuất nhân vật <strong>{life.fullName}</strong> ra file <code>.json</code> hoặc mã sao chép
              để bê nguyên cơ nghiệp lên app Android APK!
            </p>
            <div className="btn-row-two">
              <button type="button" className="small-solid-btn" onClick={handleExportJsonFile}>
                <Download size={14} />
                <span>Xuất File .JSON</span>
              </button>
              <button type="button" className="small-outline-btn" onClick={() => void handleCopySaveCode()}>
                <Copy size={14} />
                <span>Chép Mã Save</span>
              </button>
            </div>

            <div className="save-import-row">
              <input
                ref={fileInputRef}
                type="file"
                accept=".json,application/json"
                style={{ display: 'none' }}
                onChange={handleFileChange}
              />
              <button
                type="button"
                className="small-outline-btn"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload size={14} />
                <span>Nhập File .JSON</span>
              </button>
              <input
                type="text"
                className="save-code-input"
                placeholder="Hoặc dán Mã Save vào đây..."
                value={pasteCode}
                onChange={(e) => setPasteCode(e.target.value)}
              />
              <button
                type="button"
                className="small-solid-btn"
                disabled={!pasteCode.trim()}
                onClick={() => importSaveText(pasteCode)}
              >
                <span>Khôi phục</span>
              </button>
            </div>
          </div>

          <div className="list-stack" style={{ marginTop: 12 }}>
            {[0, 1, 2, 3, 4].map((idx) => {
              const slotId = `slot_${idx}`;
              const rec = slots.find((s) => s.slotId === slotId);
              return (
                <div key={slotId} className="market-card">
                  <div className="market-top">
                    <div>
                      <div className="item-title">
                        Ô Lưu #{idx + 1}:{' '}
                        {rec ? (
                          <strong>
                            {rec.fullName} ({rec.age} tuổi • Đời {rec.generation})
                          </strong>
                        ) : (
                          <span className="muted-sm">(Đang trống)</span>
                        )}
                      </div>
                      {rec && (
                        <div className="muted-sm" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          <Clock size={12} />
                          <span>
                            Tài sản: <strong className="mono-num text-jade">{formatVND(rec.netWorth)}</strong> •{' '}
                            {new Date(rec.savedAt).toLocaleString('vi-VN')}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="btn-row-two" style={{ marginTop: 8 }}>
                    <button
                      type="button"
                      className="small-outline-btn"
                      onClick={() => handleSaveToSlot(idx)}
                    >
                      <Save size={14} />
                      <span>{rec ? 'Ghi đè kiếp hiện tại' : 'Lưu vào ô này'}</span>
                    </button>
                    <button
                      type="button"
                      className="small-solid-btn"
                      disabled={!rec}
                      onClick={() => rec && handleLoadFromSlot(rec)}
                    >
                      <FolderOpen size={14} />
                      <span>Tải kiếp này chơi</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
