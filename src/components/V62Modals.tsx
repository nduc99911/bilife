import React, { useMemo, useState } from 'react';
import { Dna, Flame, Gavel, GitBranch, HeartHandshake, Users, X } from 'lucide-react';
import { formatVND } from '../data/worldData';
import { soundFX } from '../engine/sound';
import {
  AUCTION_CATALOG,
  buildCurrentDynastyNode,
  performBloodlineDramaAction,
  sellAuctionCollectible,
  settleAuctionWin,
} from '../engine/v62Engine';
import { LifeState } from '../types/game';
import { AuctionCatalogItem } from '../types/v62';

// ======================== 1. LIVE NPC ANTIQUE & LUXURY AUCTION HOUSE MODAL ========================

interface AuctionHouseModalProps {
  life: LifeState;
  onMutateLife: (updater: (s: LifeState) => LifeState) => void;
  onClose: () => void;
}

const RIVAL_BIDDERS = [
  { name: '🦈 Shark Hưng Hải Phòng', style: 'bold' },
  { name: '💎 Bà Chủ Kim Cương Q1', style: 'rich' },
  { name: '👑 Quận Công Châu Âu', style: 'calm' },
];

export const AuctionHouseModal: React.FC<AuctionHouseModalProps> = ({
  life,
  onMutateLife,
  onClose,
}) => {
  const [selectedItem, setSelectedItem] = useState<AuctionCatalogItem | null>(null);
  const [currentBid, setCurrentBid] = useState<number>(0);
  const [highestBidder, setHighestBidder] = useState<string>('Giá khởi điểm');
  const [rivalActive, setRivalActive] = useState<boolean[]>([true, true, true]);
  const [maxRivalCap, setMaxRivalCap] = useState<number>(0);
  const [round, setRound] = useState<number>(0);
  const [auctionFeed, setAuctionFeed] = useState<string[]>([]);
  const [statusMsg, setStatusMsg] = useState<string>('');

  const featuredItems = useMemo(() => {
    const shuffled = [...AUCTION_CATALOG].sort((a, b) => {
      const ha = (a.id.charCodeAt(4) * 31 + life.age * 17) % 97;
      const hb = (b.id.charCodeAt(4) * 31 + life.age * 17) % 97;
      return ha - hb;
    });
    return shuffled.slice(0, 4);
  }, [life.age]);

  const startLot = (item: AuctionCatalogItem) => {
    soundFX.playPop();
    setSelectedItem(item);
    setCurrentBid(item.startingBid);
    setHighestBidder('Chưa có ai ra giá');
    setRivalActive([true, true, true]);
    // NPC cap sits around 72% - 108% of trueValue so smart players can score huge bargains or bluff!
    const capFactor = 0.72 + Math.random() * 0.36;
    setMaxRivalCap(Math.round(item.trueValue * capFactor));
    setRound(1);
    setStatusMsg('');
    setAuctionFeed([
      `🔔 Khai mạc phiên đấu giá ${item.emoji} "${item.name}" — Giá khởi điểm ${formatVND(item.startingBid)}!`,
    ]);
  };

  const placePlayerBid = (mode: 'normal' | 'bluff') => {
    if (!selectedItem) return;
    const stepMult = mode === 'bluff' ? 1.25 : 1.1;
    const nextBid =
      highestBidder === 'Chưa có ai ra giá'
        ? selectedItem.startingBid
        : Math.round(currentBid * stepMult);

    if (life.cash < nextBid) {
      soundFX.playDanger();
      setStatusMsg(`⚠️ Ví bạn chỉ còn ${formatVND(life.cash)}, không đủ trả mức ${formatVND(nextBid)}!`);
      return;
    }

    soundFX.playPop();
    const logs = [
      mode === 'bluff'
        ? `🔥 BẠN tung đòn ép giá tâm lý cực gắt lên ${formatVND(nextBid)}!`
        : `💰 BẠN giơ bảng trả ${formatVND(nextBid)}!`,
    ];

    // Evaluate NPC rival responses
    const nextActive = [...rivalActive];
    const foldBonus = mode === 'bluff' ? 0.35 : 0.1;
    let rivalCountered = false;
    let finalBid = nextBid;
    let finalLeader = 'BẠN';

    for (let i = 0; i < RIVAL_BIDDERS.length; i++) {
      if (!nextActive[i]) continue;
      if (nextBid >= maxRivalCap || Math.random() < foldBonus + round * 0.12) {
        nextActive[i] = false;
        logs.push(`🏳️ ${RIVAL_BIDDERS[i].name} lắc đầu hạ bảng rút lui!`);
      }
    }

    const remainingIndices = nextActive
      .map((ok, idx) => (ok ? idx : -1))
      .filter((idx) => idx >= 0);

    if (remainingIndices.length > 0 && nextBid < maxRivalCap) {
      const challengerIdx = remainingIndices[Math.floor(Math.random() * remainingIndices.length)];
      const rivalBid = Math.round(nextBid * (1.07 + Math.random() * 0.06));
      finalBid = rivalBid;
      finalLeader = RIVAL_BIDDERS[challengerIdx].name;
      rivalCountered = true;
      logs.push(`⚡ ${finalLeader} lạnh lùng đẩy giá lên ${formatVND(rivalBid)}!`);
    }

    setRivalActive(nextActive);
    setCurrentBid(finalBid);
    setHighestBidder(finalLeader);
    setRound((r) => r + 1);
    setAuctionFeed((prev) => [...logs, ...prev].slice(0, 8));

    if (!rivalCountered) {
      soundFX.playSuccess();
      const wonItem = selectedItem;
      onMutateLife((s) => settleAuctionWin(s, wonItem, nextBid));
      setStatusMsg(
        `🎉 GÕ BÚA! Cả 3 đối thủ đều bỏ cuộc! Bạn thắng ${wonItem.emoji} "${wonItem.name}" với giá ${formatVND(nextBid)} (Giá thẩm định: ${formatVND(wonItem.trueValue)})!`,
      );
      setSelectedItem(null);
    }
  };

  const vault = life.auctionVault ?? [];

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="modal-card modal-wide" onClick={(e) => e.stopPropagation()}>
        <div className="modal-stamp stamp-fame" style={{ justifyContent: 'space-between' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <Gavel size={16} />
            <span>🔨 Sàn Đấu Giá Đồ Cổ & Hàng Hiếm VIP</span>
          </span>
          <button
            type="button"
            className="icon-close-btn"
            onClick={onClose}
            aria-label="Đóng Sàn Đấu Giá"
          >
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <div className="auction-wallet-bar">
            <span>Số dư tiền mặt sẵn sàng đấu giá:</span>
            <strong className="mono-num text-jade">{formatVND(life.cash)}</strong>
          </div>

          {statusMsg && (
            <div className="outcome-toast toast-good" style={{ marginBottom: 10 }}>
              <span>{statusMsg}</span>
            </div>
          )}

          {selectedItem ? (
            <div className="auction-live-arena">
              <div className="auction-item-hero">
                <span className="auction-hero-emoji">{selectedItem.emoji}</span>
                <div>
                  <div className="item-title">
                    {selectedItem.name}{' '}
                    <span className="pill-tag tag-money">{selectedItem.rarity}</span>
                  </div>
                  <div className="muted-sm">{selectedItem.era}</div>
                  <div className="muted-sm">{selectedItem.description}</div>
                </div>
              </div>

              <div className="auction-bid-board">
                <div>
                  <span className="muted-sm">Giá cao nhất hiện tại</span>
                  <div className="mono-num" style={{ fontSize: '1.15rem', fontWeight: 900, color: '#0d8a6a' }}>
                    {formatVND(currentBid)}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span className="muted-sm">Đang dẫn đầu</span>
                  <div style={{ fontWeight: 800, fontSize: '0.84rem' }}>{highestBidder}</div>
                </div>
              </div>

              <div className="auction-rivals-row">
                {RIVAL_BIDDERS.map((r, idx) => (
                  <span
                    key={r.name}
                    className={`auction-rival-chip ${rivalActive[idx] ? 'rival-in' : 'rival-out'}`}
                  >
                    {r.name} {rivalActive[idx] ? '• Đang đấu' : '• Đã rút'}
                  </span>
                ))}
              </div>

              <div className="auction-feed-box">
                {auctionFeed.map((line, i) => (
                  <div key={i} className="auction-feed-line">
                    {line}
                  </div>
                ))}
              </div>

              <div className="choice-stack" style={{ marginTop: 10 }}>
                <button
                  type="button"
                  className="choice-btn"
                  onClick={() => placePlayerBid('normal')}
                >
                  <span className="choice-index">💰</span>
                  <span className="choice-label-wrap">
                    <span className="choice-label">
                      Trả bước giá chuẩn (+10% •{' '}
                      {formatVND(
                        highestBidder === 'Chưa có ai ra giá'
                          ? selectedItem.startingBid
                          : Math.round(currentBid * 1.1),
                      )}
                      )
                    </span>
                    <span className="choice-cost">Chắc chắn, giữ ngân sách</span>
                  </span>
                </button>

                <button
                  type="button"
                  className="choice-btn"
                  onClick={() => placePlayerBid('bluff')}
                >
                  <span className="choice-index">
                    <Flame size={15} />
                  </span>
                  <span className="choice-label-wrap">
                    <span className="choice-label">
                      Ép giá hù tâm lý cực gắt (+25% • {formatVND(Math.round(currentBid * 1.25))})
                    </span>
                    <span className="choice-cost">Tỷ lệ cao khiến đối thủ sợ rút lui ngay!</span>
                  </span>
                </button>

                <button
                  type="button"
                  className="small-outline-btn"
                  style={{ width: '100%', justifyContent: 'center' }}
                  onClick={() => {
                    soundFX.playPop();
                    setSelectedItem(null);
                    setStatusMsg('🏳️ Bạn đã khôn ngoan rút lui khỏi phiên đấu giá.');
                  }}
                >
                  🏳️ Nhả bẫy / Rút lui khỏi phiên này
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="section-mini-title">✨ 4 Phiên Đấu Giá Đang Mở Năm Nay</div>
              <div className="list-stack" style={{ marginBottom: 14 }}>
                {featuredItems.map((item) => (
                  <div key={item.id} className="market-card">
                    <div className="market-top">
                      <div>
                        <div className="item-title">
                          {item.emoji} {item.name}{' '}
                          <span className="pill-tag tag-money">{item.rarity}</span>
                        </div>
                        <div className="muted-sm">{item.era} • {item.description}</div>
                        <div className="muted-sm">
                          Giá khởi điểm:{' '}
                          <strong className="mono-num text-jade">{formatVND(item.startingBid)}</strong>
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="small-solid-btn"
                      style={{ marginTop: 8, width: '100%', justifyContent: 'center' }}
                      disabled={life.cash < item.startingBid}
                      onClick={() => startLot(item)}
                    >
                      <Gavel size={14} />
                      <span>Vào Sảnh Tranh Giá Với 3 Tỷ Phú NPC</span>
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* PLAYER'S COLLECTIBLE AUCTION VAULT */}
          <div className="section-mini-title">
            🏛️ Kho Bảo Vật Đấu Giá Đang Sở Hữu ({vault.length} món • Tăng giá +9%..19%/năm)
          </div>
          {vault.length === 0 ? (
            <p className="empty-hint">
              Chưa có bảo vật đấu giá nào. Thắng đấu giá để sưu tầm & chờ tăng giá bán lời đậm!
            </p>
          ) : (
            <div className="list-stack">
              {vault.map((col) => {
                const diff = col.currentValue - col.purchasePrice;
                return (
                  <div key={col.uid} className="market-card">
                    <div className="market-top">
                      <div>
                        <div className="item-title">
                          {col.emoji} {col.name} <span className="pill-tag">{col.rarity}</span>
                        </div>
                        <div className="muted-sm">
                          Giá mua: <span className="mono-num">{formatVND(col.purchasePrice)}</span> • Hiện tại:{' '}
                          <strong className="mono-num text-jade">{formatVND(col.currentValue)}</strong>{' '}
                          ({diff >= 0 ? `+${formatVND(diff)}` : formatVND(diff)})
                        </div>
                      </div>
                      <button
                        type="button"
                        className="small-solid-btn"
                        onClick={() => {
                          soundFX.playCash();
                          onMutateLife((s) => sellAuctionCollectible(s, col.uid));
                        }}
                      >
                        Bán chốt lời
                      </button>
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

// ======================== 2. VISUAL MULTI-GENERATION FAMILY TREE & DNA DRAMA MODAL ========================

interface FamilyTreeModalProps {
  life: LifeState;
  onMutateLife: (updater: (s: LifeState) => LifeState) => void;
  onClose: () => void;
}

export const FamilyTreeModal: React.FC<FamilyTreeModalProps> = ({
  life,
  onMutateLife,
  onClose,
}) => {
  const parents = life.relationships.filter((r) => r.role === 'father' || r.role === 'mother');
  const spouse = life.relationships.find((r) => r.role === 'spouse' || r.role === 'partner');
  const children = life.relationships.filter((r) => r.role === 'child');
  const siblings = life.relationships.filter((r) => r.role === 'sibling');
  const history = life.dynastyHistory ?? [];
  const currentNode = buildCurrentDynastyNode(life);

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="modal-card modal-wide" onClick={(e) => e.stopPropagation()}>
        <div className="modal-stamp stamp-jade" style={{ justifyContent: 'space-between' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <GitBranch size={16} />
            <span>🌳 Sơ Đồ Cây Gia Phả & Huyết Thống {life.dynastyName}</span>
          </span>
          <button
            type="button"
            className="icon-close-btn"
            onClick={onClose}
            aria-label="Đóng Cây Gia Phả"
          >
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          {/* PAST GENERATIONS TIMELINE */}
          {history.length > 0 && (
            <div className="tree-section">
              <div className="section-mini-title">📜 Các Thế Hệ Tiền Nhân ({history.length} đời trước)</div>
              <div className="tree-gen-chain">
                {history.map((node) => (
                  <div key={node.id} className="tree-node-card tree-ancestor">
                    <div className="tree-gen-badge">Đời {node.generation}</div>
                    <strong>{node.fullName}</strong> ({node.age} tuổi)
                    <div className="muted-sm">{node.highestTitle}</div>
                    <div className="mono-num text-jade" style={{ fontSize: '0.78rem', fontWeight: 800 }}>
                      Di sản: {formatVND(node.netWorth)}
                    </div>
                  </div>
                ))}
              </div>
              <div className="tree-connector-arrow">▼ Truyền đời kế vị ▼</div>
            </div>
          )}

          {/* PARENTS ROW */}
          {parents.length > 0 && (
            <div className="tree-section">
              <div className="section-mini-title">👴👵 Đấng Sinh Thành</div>
              <div className="tree-row-grid">
                {parents.map((p) => (
                  <div key={p.id} className={`tree-node-card ${!p.alive ? 'tree-deceased' : ''}`}>
                    <strong>
                      {p.role === 'father' ? '👨 Cha' : '👩 Mẹ'}: {p.name}
                    </strong>
                    <div className="muted-sm">
                      {p.alive ? `${p.age} tuổi • ${p.occupation}` : `Đã khuất (${p.age}t)`}
                    </div>
                    <div className="muted-sm">
                      Gen: Trí tuệ {p.smarts}% • Nhan sắc {p.looks}%
                    </div>
                  </div>
                ))}
              </div>
              <div className="tree-connector-arrow">│</div>
            </div>
          )}

          {/* CURRENT PLAYER + SPOUSE */}
          <div className="tree-section">
            <div className="section-mini-title">⭐ Thế Hệ Hiện Tại (Đời thứ {life.generation})</div>
            <div className="tree-row-grid">
              <div className="tree-node-card tree-current">
                <div className="tree-gen-badge">BẠN • Đời {life.generation}</div>
                <strong>{currentNode.fullName}</strong> ({life.age} tuổi)
                <div className="muted-sm">{currentNode.highestTitle}</div>
                <div className="mono-num text-jade" style={{ fontWeight: 800, fontSize: '0.82rem' }}>
                  Tài sản: {formatVND(currentNode.netWorth)}
                </div>
                <div className="muted-sm">
                  DNA: Trí tuệ {life.smarts}% • Nhan sắc {life.looks}% • Sức khỏe {life.health}%
                </div>
              </div>

              {spouse && (
                <div className={`tree-node-card ${!spouse.alive ? 'tree-deceased' : ''}`}>
                  <div className="tree-gen-badge" style={{ background: '#db2777' }}>
                    {spouse.role === 'spouse' ? '💍 Bạn đời' : '❤️ Người yêu'}
                  </div>
                  <strong>{spouse.name}</strong> ({spouse.age} tuổi)
                  <div className="muted-sm">{spouse.occupation}</div>
                  <div className="muted-sm">
                    DNA: Trí tuệ {spouse.smarts}% • Nhan sắc {spouse.looks}% • Gắn kết {spouse.relationship}%
                  </div>
                </div>
              )}
            </div>

            {siblings.length > 0 && (
              <div className="muted-sm" style={{ marginTop: 6, textAlign: 'center' }}>
                Anh/Chị/Em cùng huyết thống:{' '}
                <strong>{siblings.map((s) => `${s.name} (${s.age}t)`).join(', ')}</strong>
              </div>
            )}
          </div>

          {/* CHILDREN ROW */}
          <div className="tree-section">
            <div className="tree-connector-arrow">▼ Thế hệ kế tiếp ({children.length} con) ▼</div>
            {children.length === 0 ? (
              <p className="empty-hint">
                Chưa có người nối dõi. Hãy sinh con cùng bạn đời hoặc Nhận Con Nuôi Hợp Pháp bên dưới để giữ lửa gia tộc!
              </p>
            ) : (
              <div className="tree-row-grid">
                {children.map((ch) => (
                  <div key={ch.id} className="tree-node-card tree-heir">
                    <strong>
                      {ch.gender === 'male' ? '👦' : '👧'} {ch.name} ({ch.age}t)
                    </strong>
                    <div className="muted-sm">{ch.occupation}</div>
                    <div className="muted-sm">
                      Di truyền DNA: 💡 {ch.smarts}% • ⭐ {ch.looks}% • ❤️ {ch.relationship}%
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* BLOODLINE & DNA DRAMA ACTIONS */}
          {life.alive && !life.inPrison && (
            <div className="panel-box" style={{ marginTop: 12 }}>
              <div className="section-mini-title" style={{ marginBottom: 8 }}>
                🧬 Hoạt Động Huyết Thống & Gia Tộc
              </div>
              <div className="choice-stack">
                <button
                  type="button"
                  className="choice-btn"
                  disabled={Boolean(life.dnaDramaTestedThisYear)}
                  onClick={() => {
                    soundFX.playPop();
                    onMutateLife((s) => performBloodlineDramaAction(s, 'dna_test'));
                  }}
                >
                  <span className="choice-index">
                    <Dna size={15} />
                  </span>
                  <span className="choice-label-wrap">
                    <span className="choice-label">
                      Xét Nghiệm ADN Huyết Thống & Truy Tìm Người Thân Thất Lạc
                    </span>
                    <span className="choice-cost mono-num">8 tr ₫ • Có thể phát hiện anh/chị em bí mật!</span>
                  </span>
                </button>

                <button
                  type="button"
                  className="choice-btn"
                  onClick={() => {
                    soundFX.playSuccess();
                    onMutateLife((s) => performBloodlineDramaAction(s, 'adopt_child'));
                  }}
                >
                  <span className="choice-index">
                    <HeartHandshake size={15} />
                  </span>
                  <span className="choice-label-wrap">
                    <span className="choice-label">Nhận Con Nuôi Hợp Pháp Mang Họ Gia Tộc</span>
                    <span className="choice-cost mono-num">25 tr ₫ • Đủ 22t • Kế thừa truyền đời đầy đủ</span>
                  </span>
                </button>

                <button
                  type="button"
                  className="choice-btn"
                  onClick={() => {
                    soundFX.playSuccess();
                    onMutateLife((s) => performBloodlineDramaAction(s, 'clan_reunion'));
                  }}
                >
                  <span className="choice-index">
                    <Users size={15} />
                  </span>
                  <span className="choice-label-wrap">
                    <span className="choice-label">Tổ Chức Đại Hội Gia Tộc 10 Mâm (+16% Gắn Kết Cả Nhà)</span>
                    <span className="choice-cost mono-num">20 tr ₫ • +Hạnh phúc & +Karma</span>
                  </span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
