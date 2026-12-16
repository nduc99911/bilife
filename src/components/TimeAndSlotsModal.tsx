import React, { useState } from 'react';
import { Clock, FolderOpen, History, Save, X } from 'lucide-react';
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

  const netWorth = calculateNetWorth(life);

  const handleSaveToSlot = (idx: number) => {
    soundFX.playSuccess();
    const updated = writeLifeToSaveSlot(life, netWorth, idx);
    setSlots(updated);
    setBanner(`💾 Đã lưu "${life.fullName}" (${life.age} tuổi) vào Ô Lưu #${idx + 1}!`);
  };

  const handleLoadFromSlot = (rec: SaveSlotRecord) => {
    try {
      const parsed = JSON.parse(rec.stateJson) as LifeState;
      const normalized = normalizeLifeState(parsed);
      soundFX.playSuccess();
      onLoadLife(normalized);
      onClose();
    } catch {
      setBanner('Không thể đọc dữ liệu ô lưu này.');
    }
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="modal-card modal-wide" onClick={(e) => e.stopPropagation()}>
        <div className="modal-stamp stamp-career" style={{ justifyContent: 'space-between' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <Save size={16} />
            <span>💾 Quản Lý 5 Kiếp Người Song Song (Save Slots)</span>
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
            <div className="outcome-toast toast-good" style={{ marginBottom: 10 }}>
              <span>{banner}</span>
            </div>
          )}

          <div className="list-stack">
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
