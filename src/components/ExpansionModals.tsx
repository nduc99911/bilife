import React, { useMemo, useState } from 'react';
import { Bomb, Car, CheckCircle2, FileText, Flag, Image as ImageIcon, RotateCcw, Share2, Sparkles, Trophy, X, Zap } from 'lucide-react';
import {
  COUNTRIES_CATALOG,
  DRIVER_TEST_QUESTIONS,
  LIFE_CHALLENGES,
  MARTIAL_ARTS_BELTS,
} from '../data/expansionData';
import {
  FAMILY_WEALTH_CATALOG,
  formatVND,
  TALENT_CATALOG,
  UNIVERSITY_MAJORS,
} from '../data/worldData';
import { computeFullNetWorth, GodModePatch } from '../engine/expansionEngine';
import { soundFX } from '../engine/sound';
import { evaluateThematicQuests } from '../engine/v62Engine';
import { exportLifePosterPng } from '../native/updateAndPoster';
import { HeirloomItem, HeirloomRarity, LifeState } from '../types/game';

// ======================== 1. CASINO BLACKJACK 21 MINI-GAME ========================

interface Card {
  rank: string;
  suit: '♠' | '♥' | '♦' | '♣';
  value: number;
}

function buildShuffledDeck(): Card[] {
  const suits: Card['suit'][] = ['♠', '♥', '♦', '♣'];
  const ranks = [
    { r: 'A', v: 11 },
    { r: '2', v: 2 },
    { r: '3', v: 3 },
    { r: '4', v: 4 },
    { r: '5', v: 5 },
    { r: '6', v: 6 },
    { r: '7', v: 7 },
    { r: '8', v: 8 },
    { r: '9', v: 9 },
    { r: '10', v: 10 },
    { r: 'J', v: 10 },
    { r: 'Q', v: 10 },
    { r: 'K', v: 10 },
  ];
  const deck: Card[] = [];
  for (const s of suits) {
    for (const rk of ranks) {
      deck.push({ rank: rk.r, suit: s, value: rk.v });
    }
  }
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = deck[i];
    deck[i] = deck[j];
    deck[j] = tmp;
  }
  return deck;
}

function handTotal(cards: Card[]): number {
  let sum = 0;
  let aces = 0;
  for (const c of cards) {
    sum += c.value;
    if (c.rank === 'A') aces += 1;
  }
  while (sum > 21 && aces > 0) {
    sum -= 10;
    aces -= 1;
  }
  return sum;
}

interface BlackjackModalProps {
  cash: number;
  onSettleHand: (bet: number, netDelta: number, summary: string) => void;
  onClose: () => void;
}

export const BlackjackModal: React.FC<BlackjackModalProps> = ({
  cash,
  onSettleHand,
  onClose,
}) => {
  const betOptions = [2_000_000, 10_000_000, 50_000_000, 200_000_000];
  const [bet, setBet] = useState<number>(
    cash >= 10_000_000 ? 10_000_000 : betOptions[0],
  );
  const [phase, setPhase] = useState<'betting' | 'playing' | 'done'>('betting');
  const [deck, setDeck] = useState<Card[]>([]);
  const [playerHand, setPlayerHand] = useState<Card[]>([]);
  const [dealerHand, setDealerHand] = useState<Card[]>([]);
  const [banner, setBanner] = useState<string>('');

  const startDeal = () => {
    if (cash < bet) return;
    soundFX.playPop();
    const fresh = buildShuffledDeck();
    const pCards = [fresh[0], fresh[2]];
    const dCards = [fresh[1], fresh[3]];
    const rest = fresh.slice(4);

    setPlayerHand(pCards);
    setDealerHand(dCards);
    setDeck(rest);

    const pScore = handTotal(pCards);
    if (pScore === 21) {
      const dScore = handTotal(dCards);
      setPhase('done');
      if (dScore === 21) {
        setBanner('Cả hai cùng Xì Dách 21 — Hòa tiền!');
        onSettleHand(bet, 0, 'Hòa Xì Dách đôi bên 21 điểm');
      } else {
        const win = Math.round(bet * 1.5);
        soundFX.playSuccess();
        setBanner(`XÌ DÁCH 21 NÚT! Thắng lớn +${formatVND(win)}!`);
        onSettleHand(bet, win, `Nổ Xì Dách tự nhiên 21 điểm`);
      }
      return;
    }

    setBanner('');
    setPhase('playing');
  };

  const finishDealerTurn = (currentPlayer: Card[], currentDealer: Card[], currentDeck: Card[], activeBet: number) => {
    let dCards = [...currentDealer];
    let ptr = 0;
    while (handTotal(dCards) < 17 && ptr < currentDeck.length) {
      dCards.push(currentDeck[ptr]);
      ptr += 1;
    }
    setDealerHand(dCards);
    setPhase('done');

    const pScore = handTotal(currentPlayer);
    const dScore = handTotal(dCards);

    if (dScore > 21 || pScore > dScore) {
      soundFX.playCash();
      setBanner(`Bạn thắng (${pScore} vs ${dScore})! Nhận +${formatVND(activeBet)}!`);
      onSettleHand(activeBet, activeBet, `Thắng nhà cái ${pScore} - ${dScore}`);
    } else if (pScore < dScore) {
      soundFX.playDanger();
      setBanner(`Nhà cái thắng (${dScore} vs ${pScore})! Mất ${formatVND(activeBet)}.`);
      onSettleHand(activeBet, -activeBet, `Thua nhà cái ${pScore} - ${dScore}`);
    } else {
      setBanner(`Hòa điểm (${pScore} - ${dScore})! Hoàn lại tiền cược.`);
      onSettleHand(activeBet, 0, `Hòa điểm ${pScore} - ${dScore}`);
    }
  };

  const handleHit = () => {
    if (phase !== 'playing' || deck.length === 0) return;
    soundFX.playPop();
    const drawn = deck[0];
    const nextP = [...playerHand, drawn];
    const rest = deck.slice(1);
    setPlayerHand(nextP);
    setDeck(rest);

    const score = handTotal(nextP);
    if (score > 21) {
      soundFX.playDanger();
      setPhase('done');
      setBanner(`Quắc (${score} điểm > 21)! Mất ${formatVND(bet)}.`);
      onSettleHand(bet, -bet, `Quắc ${score} điểm cháy bài`);
    } else if (score === 21) {
      finishDealerTurn(nextP, dealerHand, rest, bet);
    }
  };

  const handleStand = () => {
    if (phase !== 'playing') return;
    soundFX.playPop();
    finishDealerTurn(playerHand, dealerHand, deck, bet);
  };

  const handleDouble = () => {
    if (phase !== 'playing' || playerHand.length !== 2 || cash < bet * 2 || deck.length === 0) {
      return;
    }
    soundFX.playPop();
    const doubledBet = bet * 2;
    setBet(doubledBet);
    const nextP = [...playerHand, deck[0]];
    const rest = deck.slice(1);
    setPlayerHand(nextP);
    setDeck(rest);

    const score = handTotal(nextP);
    if (score > 21) {
      soundFX.playDanger();
      setPhase('done');
      setBanner(`Nhân đôi nhưng bị Quắc (${score} điểm)! Mất ${formatVND(doubledBet)}.`);
      onSettleHand(doubledBet, -doubledBet, `Gấp đôi cược bị quắc ${score} điểm`);
    } else {
      finishDealerTurn(nextP, dealerHand, rest, doubledBet);
    }
  };

  const renderCard = (c: Card, hidden = false, idx = 0) => {
    if (hidden) {
      return (
        <div key={idx} className="playing-card card-back">
          🂠
        </div>
      );
    }
    const isRed = c.suit === '♥' || c.suit === '♦';
    return (
      <div key={idx} className={`playing-card ${isRed ? 'card-red' : 'card-black'}`}>
        <span>{c.rank}</span>
        <span>{c.suit}</span>
      </div>
    );
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-card">
        <div className="modal-stamp stamp-gold">
          <span className="stamp-dot" />
          <span>Sòng Bạc Hoàng Gia • Xì Dách Blackjack 21</span>
          <button
            type="button"
            className="icon-close-btn"
            onClick={onClose}
            disabled={phase === 'playing'}
            aria-label="Rời bàn"
          >
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <div className="muted-sm" style={{ marginBottom: 10 }}>
            Số dư ví: <strong className="mono-num text-jade">{formatVND(cash)}</strong>
          </div>

          {phase === 'betting' ? (
            <div>
              <p className="event-modal-prompt" style={{ marginBottom: 10 }}>
                Chọn phỉnh cược cho ván bài (Xì Dách 21 tự nhiên ăn x1.5):
              </p>
              <div className="bet-chips-grid">
                {betOptions.map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    className={`bet-chip-btn mono-num ${bet === amt ? 'chip-selected' : ''}`}
                    disabled={cash < amt}
                    onClick={() => setBet(amt)}
                  >
                    {formatVND(amt)}
                  </button>
                ))}
              </div>
              <button
                type="button"
                className="primary-jade-cta"
                disabled={cash < bet}
                onClick={startDeal}
              >
                🃏 Chia Bài Ngay ({formatVND(bet)})
              </button>
            </div>
          ) : (
            <div>
              <div className="bj-table">
                <div className="bj-zone">
                  <div className="muted-sm">
                    Nhà cái:{' '}
                    <strong className="mono-num">
                      {phase === 'done' ? `${handTotal(dealerHand)} điểm` : '?'}
                    </strong>
                  </div>
                  <div className="cards-row">
                    {dealerHand.map((c, idx) =>
                      renderCard(c, phase === 'playing' && idx === 1, idx),
                    )}
                  </div>
                </div>

                <div className="bj-zone" style={{ marginTop: 12 }}>
                  <div className="muted-sm">
                    Bài của bạn: <strong className="mono-num">{handTotal(playerHand)} điểm</strong>
                  </div>
                  <div className="cards-row">
                    {playerHand.map((c, idx) => renderCard(c, false, idx))}
                  </div>
                </div>
              </div>

              {banner && <div className="bj-banner">{banner}</div>}

              {phase === 'playing' ? (
                <div className="btn-row-three" style={{ marginTop: 12 }}>
                  <button type="button" className="small-solid-btn" onClick={handleHit}>
                    Rút bài
                  </button>
                  <button type="button" className="small-outline-btn" onClick={handleStand}>
                    Dằn bài
                  </button>
                  <button
                    type="button"
                    className="small-solid-btn"
                    disabled={playerHand.length !== 2 || cash < bet * 2}
                    onClick={handleDouble}
                  >
                    Gấp đôi
                  </button>
                </div>
              ) : (
                <div className="btn-row-two" style={{ marginTop: 12 }}>
                  <button
                    type="button"
                    className="small-solid-btn"
                    onClick={() => {
                      if (cash < bet) setBet(betOptions[0]);
                      setPhase('betting');
                    }}
                  >
                    Ván tiếp theo
                  </button>
                  <button type="button" className="small-outline-btn" onClick={onClose}>
                    Rời sòng bạc
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ======================== 2. MILITARY 5x5 MINESWEEPER DEPLOYMENT ========================

interface MinesweeperModalProps {
  branchName: string;
  onComplete: (succeeded: boolean) => void;
}

interface MineCell {
  isMine: boolean;
  revealed: boolean;
  flagged: boolean;
  adjacent: number;
}

function generateMinefield(safeIndex: number): MineCell[] {
  const cells: MineCell[] = Array.from({ length: 25 }, () => ({
    isMine: false,
    revealed: false,
    flagged: false,
    adjacent: 0,
  }));

  let placed = 0;
  while (placed < 4) {
    const idx = Math.floor(Math.random() * 25);
    if (idx !== safeIndex && !cells[idx].isMine) {
      cells[idx].isMine = true;
      placed += 1;
    }
  }

  for (let i = 0; i < 25; i++) {
    const r = Math.floor(i / 5);
    const c = i % 5;
    let count = 0;
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        const nr = r + dr;
        const nc = c + dc;
        if (nr >= 0 && nr < 5 && nc >= 0 && nc < 5 && cells[nr * 5 + nc].isMine) {
          count += 1;
        }
      }
    }
    cells[i].adjacent = count;
  }

  return cells;
}

export const MinesweeperModal: React.FC<MinesweeperModalProps> = ({
  branchName,
  onComplete,
}) => {
  const [board, setBoard] = useState<MineCell[] | null>(null);
  const [flagMode, setFlagMode] = useState<boolean>(false);
  const [ended, setEnded] = useState<boolean>(false);

  const revealFlood = (grid: MineCell[], startIdx: number) => {
    const stack = [startIdx];
    while (stack.length > 0) {
      const idx = stack.pop()!;
      if (grid[idx].revealed || grid[idx].flagged) continue;
      grid[idx].revealed = true;
      if (grid[idx].adjacent === 0 && !grid[idx].isMine) {
        const r = Math.floor(idx / 5);
        const c = idx % 5;
        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) {
            const nr = r + dr;
            const nc = c + dc;
            if (nr >= 0 && nr < 5 && nc >= 0 && nc < 5) {
              stack.push(nr * 5 + nc);
            }
          }
        }
      }
    }
  };

  const handleCellClick = (idx: number) => {
    if (ended) return;

    if (!board) {
      soundFX.playPop();
      const fresh = generateMinefield(idx);
      revealFlood(fresh, idx);
      setBoard(fresh);
      const safeLeft = fresh.filter((c) => !c.isMine && !c.revealed).length;
      if (safeLeft === 0) {
        setEnded(true);
        soundFX.playSuccess();
        setTimeout(() => onComplete(true), 420);
      }
      return;
    }

    const next = board.map((c) => ({ ...c }));
    if (flagMode) {
      if (next[idx].revealed) return;
      soundFX.playPop();
      next[idx].flagged = !next[idx].flagged;
      setBoard(next);
      return;
    }

    if (next[idx].flagged || next[idx].revealed) return;

    if (next[idx].isMine) {
      next.forEach((c) => {
        if (c.isMine) c.revealed = true;
      });
      setBoard(next);
      setEnded(true);
      soundFX.playDanger();
      setTimeout(() => onComplete(false), 550);
      return;
    }

    soundFX.playPop();
    revealFlood(next, idx);
    setBoard(next);

    const safeRemaining = next.filter((c) => !c.isMine && !c.revealed).length;
    if (safeRemaining === 0) {
      setEnded(true);
      soundFX.playSuccess();
      setTimeout(() => onComplete(true), 420);
    }
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-card">
        <div className="modal-stamp stamp-jade">
          <Bomb size={15} />
          <span>Chiến dịch Công binh • {branchName}</span>
        </div>

        <div className="modal-body">
          <h3 style={{ margin: '0 0 4px' }}>Dò sạch 21 ô an toàn (Có 4 quả mìn ẩn!)</h3>
          <p className="muted-sm" style={{ marginBottom: 10 }}>
            Ô đầu tiên bạn bấm luôn an toàn. Con số trên ô báo số quả mìn trong 8 ô xung quanh.
          </p>

          <div className="segmented-two" style={{ marginBottom: 12 }}>
            <button
              type="button"
              className={!flagMode ? 'seg-active' : ''}
              onClick={() => setFlagMode(false)}
            >
              ⛏️ Chế độ Đào mở ô
            </button>
            <button
              type="button"
              className={flagMode ? 'seg-active' : ''}
              onClick={() => setFlagMode(true)}
            >
              <Flag size={13} style={{ verticalAlign: 'middle' }} /> Cắm cờ đánh dấu mìn
            </button>
          </div>

          <div className="mine-grid">
            {Array.from({ length: 25 }, (_, idx) => {
              const cell = board ? board[idx] : null;
              const revealed = cell?.revealed ?? false;
              return (
                <button
                  key={idx}
                  type="button"
                  className={`mine-cell mono-num ${revealed ? 'mine-open' : ''} ${revealed && cell?.isMine ? 'mine-boom' : ''}`}
                  onClick={() => handleCellClick(idx)}
                >
                  {revealed
                    ? cell?.isMine
                      ? '💣'
                      : cell && cell.adjacent > 0
                        ? cell.adjacent
                        : ''
                    : cell?.flagged
                      ? '🚩'
                      : ''}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

// ======================== 3. DRIVER'S LICENSE EXAM MODAL ========================

interface DriverTestModalProps {
  onResult: (passed: boolean) => void;
  onClose: () => void;
}

export const DriverTestModal: React.FC<DriverTestModalProps> = ({ onResult, onClose }) => {
  const question = useMemo(
    () =>
      DRIVER_TEST_QUESTIONS[
        Math.floor(Math.random() * DRIVER_TEST_QUESTIONS.length)
      ],
    [],
  );

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-card">
        <div className="modal-stamp stamp-cobalt">
          <Car size={16} />
          <span>Trung tâm Sát hạch Lái xe Quốc gia (Lệ phí 1,5 tr ₫)</span>
          <button type="button" className="icon-close-btn" onClick={onClose} aria-label="Đóng">
            <X size={18} />
          </button>
        </div>
        <div className="modal-body">
          <h2 className="event-modal-title">Câu hỏi Điểm Liệt Luật Giao thông</h2>
          <p className="event-modal-prompt">{question.prompt}</p>
          <div className="choice-stack">
            {question.options.map((opt, idx) => (
              <button
                key={idx}
                type="button"
                className="choice-btn"
                onClick={() => {
                  const ok = idx === question.correctIndex;
                  if (ok) soundFX.playSuccess();
                  else soundFX.playDanger();
                  onResult(ok);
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

// ======================== 4. ATTIC HEIRLOOM REVEAL MODAL ========================

interface HeirloomRevealModalProps {
  heirloom: HeirloomItem;
  onKeep: () => void;
  onSellNow: (uid: string) => void;
}

const RARITY_LABELS: Record<HeirloomRarity, { text: string; color: string }> = {
  common: { text: 'Kỷ Vật Phổ Thông', color: '#475569' },
  rare: { text: 'Cổ Vật Quý Hiếm', color: '#2463b5' },
  epic: { text: 'Bảo Vật Sử Thi', color: '#d83b66' },
  mythic: { text: 'Quốc Bảo Thần Thoại', color: '#c88719' },
};

export const HeirloomRevealModal: React.FC<HeirloomRevealModalProps> = ({
  heirloom,
  onKeep,
  onSellNow,
}) => {
  const badge = RARITY_LABELS[heirloom.rarity];
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-card">
        <div className="modal-stamp stamp-gold">
          <Sparkles size={15} />
          <span>Khám Phá Kho Gác Xép Gia Tộc</span>
        </div>
        <div className="modal-body" style={{ textAlign: 'center' }}>
          <span
            className="ribbon-pill"
            style={{ backgroundColor: badge.color }}
          >
            {badge.text}
          </span>
          <div style={{ fontSize: '3.2rem', margin: '6px 0' }}>{heirloom.emoji}</div>
          <h2 className="event-modal-title">{heirloom.name}</h2>
          <p className="muted-sm" style={{ marginBottom: 10 }}>
            "{heirloom.lore}"
          </p>
          <div className="networth-big mono-num" style={{ marginBottom: 14 }}>
            Định giá: {formatVND(heirloom.currentValue)}
          </div>

          <div className="btn-row-two">
            <button type="button" className="small-solid-btn" onClick={onKeep}>
              Trưng bày giữ Gia bảo
            </button>
            <button
              type="button"
              className="small-outline-btn"
              onClick={() => {
                soundFX.playCash();
                onSellNow(heirloom.uid);
              }}
            >
              Đấu giá bán ngay
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ======================== 5. GOD MODE MODAL (MIỄN PHÍ 100%) ========================

interface GodModeModalProps {
  life: LifeState;
  onApply: (patch: GodModePatch) => void;
  onClose: () => void;
}

export const GodModeModal: React.FC<GodModeModalProps> = ({ life, onApply, onClose }) => {
  const [patch, setPatch] = useState<GodModePatch>({
    happiness: life.happiness,
    health: life.health,
    smarts: life.smarts,
    looks: life.looks,
    fame: life.fame,
    karma: life.karma,
    stress: life.stress,
    bonusCash: 0,
    cureAll: false,
  });

  const sliders: { key: keyof Omit<GodModePatch, 'bonusCash' | 'cureAll'>; label: string }[] = [
    { key: 'happiness', label: '😊 Hạnh phúc' },
    { key: 'health', label: '❤️ Sức khỏe' },
    { key: 'smarts', label: '🧠 Trí tuệ' },
    { key: 'looks', label: '✨ Nhan sắc' },
    { key: 'fame', label: '🌟 Danh tiếng' },
    { key: 'karma', label: '☯️ Nghiệp quả (Karma)' },
    { key: 'stress', label: '🔥 Áp lực (Stress)' },
  ];

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-card modal-wide">
        <div className="modal-stamp stamp-gold">
          <Zap size={15} />
          <span>Chế Độ Thần Thánh (God Mode — Mở khóa Đặc quyền)</span>
          <button type="button" className="icon-close-btn" onClick={onClose} aria-label="Đóng">
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <div className="god-sliders">
            {sliders.map((s) => (
              <label key={s.key} className="god-slider-row">
                <div className="progress-inline">
                  <span>{s.label}</span>
                  <strong className="mono-num">{patch[s.key]}%</strong>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={patch[s.key]}
                  onChange={(e) =>
                    setPatch({ ...patch, [s.key]: Number(e.target.value) })
                  }
                />
              </label>
            ))}
          </div>

          <div style={{ marginTop: 12 }}>
            <div className="muted-sm" style={{ fontWeight: 700, marginBottom: 6 }}>
              Bơm ngân khố tức thì: <strong className="mono-num text-jade">+{formatVND(patch.bonusCash)}</strong>
            </div>
            <div className="btn-row-three">
              <button
                type="button"
                className="small-outline-btn mono-num"
                onClick={() => setPatch({ ...patch, bonusCash: patch.bonusCash + 200_000_000 })}
              >
                +200 tr ₫
              </button>
              <button
                type="button"
                className="small-outline-btn mono-num"
                onClick={() => setPatch({ ...patch, bonusCash: patch.bonusCash + 5_000_000_000 })}
              >
                +5 tỷ ₫
              </button>
              <button
                type="button"
                className="small-outline-btn mono-num"
                onClick={() => setPatch({ ...patch, bonusCash: patch.bonusCash + 50_000_000_000 })}
              >
                +50 tỷ ₫
              </button>
            </div>
          </div>

          <label className="god-checkbox-row">
            <input
              type="checkbox"
              checked={patch.cureAll}
              onChange={(e) => setPatch({ ...patch, cureAll: e.target.checked })}
            />
            <span>Xóa bỏ toàn bộ Bệnh tật & Cơn nghiện hiện tại</span>
          </label>

          <button
            type="button"
            className="primary-jade-cta"
            onClick={() => {
              soundFX.playSuccess();
              onApply(patch);
            }}
          >
            <Zap size={17} />
            <span>Ban Phép Xoay Chuyển Vận Mệnh</span>
          </button>
        </div>
      </div>
    </div>
  );
};

// ======================== 6. CHALLENGES TROPHY MODAL ========================

interface ChallengesModalProps {
  life: LifeState;
  completedIds: string[];
  onClose: () => void;
}

export const ChallengesModal: React.FC<ChallengesModalProps> = ({ life, completedIds, onClose }) => {
  const [subTab, setSubTab] = useState<'quests' | 'trophies'>('quests');
  const quests = useMemo(() => evaluateThematicQuests(life), [life]);
  const questsDone = quests.filter((q) => q.isComplete).length;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="modal-card modal-wide" onClick={(e) => e.stopPropagation()}>
        <div className="modal-stamp stamp-cobalt">
          <Trophy size={15} />
          <span>
            Thử Thách & Bảng Vàng ({questsDone}/{quests.length} Nhiệm vụ • {completedIds.length}/{LIFE_CHALLENGES.length} Cúp)
          </span>
          <button type="button" className="icon-close-btn" onClick={onClose} aria-label="Đóng">
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <div className="segmented-two" style={{ marginBottom: 12 }}>
            <button
              type="button"
              className={subTab === 'quests' ? 'seg-active' : ''}
              onClick={() => setSubTab('quests')}
            >
              🎯 Nhiệm Vụ Chủ Đề ({questsDone}/{quests.length})
            </button>
            <button
              type="button"
              className={subTab === 'trophies' ? 'seg-active' : ''}
              onClick={() => setSubTab('trophies')}
            >
              🏆 Cúp Huyền Thoại ({completedIds.length}/{LIFE_CHALLENGES.length})
            </button>
          </div>

          {subTab === 'quests' ? (
            <div className="list-stack">
              {quests.map((q) => {
                const pct = Math.round((q.completedCount / q.steps.length) * 100);
                return (
                  <div
                    key={q.id}
                    className={`panel-box ${q.isComplete ? 'panel-highlight' : ''}`}
                  >
                    <div className="panel-box-head" style={{ justifyContent: 'space-between' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span style={{ fontSize: '1.25rem' }}>{q.emoji}</span>
                        <strong>{q.title}</strong>
                      </div>
                      <span className={`pill-tag ${q.isComplete ? 'tag-money' : ''}`}>
                        {q.isComplete
                          ? '✅ Hoàn thành!'
                          : `${q.difficulty} • ${q.completedCount}/${q.steps.length}`}
                      </span>
                    </div>
                    <div className="quest-progress-track">
                      <div className="quest-progress-fill" style={{ width: `${pct}%` }} />
                    </div>
                    <ul className="quest-checklist">
                      {q.steps.map((st, idx) => (
                        <li key={idx} className={st.done ? 'quest-step-done' : ''}>
                          <span>{st.done ? '✅' : '⬜'}</span>
                          <span>{st.label}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="list-stack">
              {LIFE_CHALLENGES.map((ch) => {
                const done = completedIds.includes(ch.id);
                return (
                  <div
                    key={ch.id}
                    className={`panel-box ${done ? 'panel-highlight' : ''}`}
                  >
                    <div className="panel-box-head" style={{ justifyContent: 'space-between' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span style={{ fontSize: '1.3rem' }}>{ch.emoji}</span>
                        <strong>{ch.title}</strong>
                      </div>
                      {done ? (
                        <span className="pill-tag tag-money">
                          <CheckCircle2 size={13} style={{ verticalAlign: 'middle' }} /> Đã chinh phục
                        </span>
                      ) : (
                        <span className="pill-tag">Đang mở</span>
                      )}
                    </div>
                    <p className="muted-sm" style={{ margin: '0 0 6px' }}>
                      {ch.description}
                    </p>
                    <ul className="challenge-steps">
                      {ch.steps.map((st, idx) => (
                        <li key={idx}>{st}</li>
                      ))}
                    </ul>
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

// ======================== 7. MOBILE DYNASTY PROFILE & 1-TAP SHARE MODAL ========================

export async function shareLifeSummary(title: string, summaryText: string): Promise<'shared' | 'copied'> {
  const url = typeof window !== 'undefined' ? window.location.href : '';
  const fullText = `${summaryText}\n👉 Vào sống thử một kiếp người tại: ${url}`;

  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share({ title, text: summaryText, url });
      return 'shared';
    } catch {
      // Fall back to clipboard if user cancelled or share unsupported
    }
  }

  if (typeof navigator !== 'undefined' && navigator.clipboard) {
    try {
      await navigator.clipboard.writeText(fullText);
    } catch {
      // Ignore clipboard permission errors
    }
  }
  return 'copied';
}

interface ProfileShareModalProps {
  life: LifeState;
  subtitle: string;
  onSearchAttic: () => void;
  onReplaySameLife: () => void;
  onClose: () => void;
}

export const ProfileShareModal: React.FC<ProfileShareModalProps> = ({
  life,
  subtitle,
  onSearchAttic,
  onReplaySameLife,
  onClose,
}) => {
  const [copiedNotice, setCopiedNotice] = useState<string>('');
  const netWorth = computeFullNetWorth(life);
  const country =
    COUNTRIES_CATALOG.find((c) => c.id === life.currentCountryId) ?? COUNTRIES_CATALOG[0];

  const handleShare = async () => {
    soundFX.playSuccess();
    const summary = `🌟 [BiLife Việt Nam] Mình đang sống cuộc đời ${life.fullName} (${life.age} tuổi - ${subtitle}), Đời thứ ${life.generation} tại ${country.flag} ${country.name} với Tổng tài sản ${formatVND(netWorth)} (${life.properties.length} Sổ đỏ, ${life.heirlooms.length + (life.auctionVault?.length ?? 0)} Cổ vật)!`;
    const res = await shareLifeSummary('BiLife Việt Nam — Mô Phỏng Kiếp Người', summary);
    setCopiedNotice(
      res === 'shared'
        ? 'Đã mở bảng chia sẻ!'
        : 'Đã sao chép chiến tích + link game! Dán gửi bạn bè ngay nhé!',
    );
  };

  const handleExportPoster = async () => {
    soundFX.playSuccess();
    const res = await exportLifePosterPng(life, subtitle, 'profile');
    setCopiedNotice(
      res === 'shared'
        ? '🖼️ Đã mở bảng chia sẻ ảnh Poster chiến tích!'
        : res === 'downloaded'
          ? '🖼️ Đã tải xuống ảnh Poster PNG (1080×1350) siêu nét để khoe Zalo/Facebook!'
          : 'Không thể xuất ảnh trên trình duyệt này.',
    );
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-card modal-wide">
        <div className="modal-stamp stamp-jade">
          <FileText size={15} />
          <span>Sổ Hộ Khẩu & Hồ Sơ Gia Tộc</span>
          <button type="button" className="icon-close-btn" onClick={onClose} aria-label="Đóng">
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <div className="panel-box panel-highlight" style={{ marginBottom: 12 }}>
            <div style={{ fontWeight: 800, fontSize: '1.05rem' }}>
              {life.fullName} ({life.age} tuổi)
            </div>
            <div className="muted-sm">{subtitle}</div>
            <div className="networth-big mono-num" style={{ marginTop: 6 }}>
              Tổng tài sản: {formatVND(netWorth)}
            </div>
          </div>

          <div className="panel-box" style={{ padding: '8px 14px' }}>
            <div className="ledger-kv">
              <span>Gia tộc • Thế hệ</span>
              <strong>
                {life.dynastyName} (Đời {life.generation})
              </strong>
            </div>
            <div className="ledger-kv">
              <span>Nơi cư trú</span>
              <strong>
                {country.flag} {life.currentCountryId === 'vn' ? life.hometown : country.name}
              </strong>
            </div>
            <div className="ledger-kv">
              <span>Xuất thân</span>
              <strong>{FAMILY_WEALTH_CATALOG[life.familyWealth].name}</strong>
            </div>
            <div className="ledger-kv">
              <span>Thiên phú</span>
              <strong>
                {TALENT_CATALOG[life.talent].emoji} {TALENT_CATALOG[life.talent].name}
              </strong>
            </div>
            <div className="ledger-kv">
              <span>Sổ đỏ • Kỷ vật Gia bảo</span>
              <strong className="mono-num">
                {life.properties.length} BĐS • {life.heirlooms.length} Cổ vật
              </strong>
            </div>
            <div className="ledger-kv">
              <span>Thú cưng • Mạng xã hội</span>
              <strong className="mono-num">
                {life.pets.length} bé • {life.socialFollowers.toLocaleString('vi-VN')} Sub
              </strong>
            </div>
            <div className="ledger-kv">
              <span>Võ thuật • Bằng lái</span>
              <strong>
                {life.martialArtsBeltIndex > 0
                  ? MARTIAL_ARTS_BELTS[life.martialArtsBeltIndex - 1].name
                      .split(' ')
                      .slice(0, 3)
                      .join(' ')
                  : 'Chưa học võ'}{' '}
                • {life.hasDriverLicense ? '🚗 Có bằng' : 'Chưa có'}
              </strong>
            </div>
            <div className="ledger-kv">
              <span>Bằng Đại học</span>
              <strong>
                {life.degrees.length > 0
                  ? life.degrees.map((d) => UNIVERSITY_MAJORS[d].name).join(', ')
                  : 'Chưa có'}
              </strong>
            </div>
            <div className="ledger-kv">
              <span>Nghiệp quả • Án tích</span>
              <strong className="mono-num">
                {life.karma}/100 • {life.criminalRecord} án tích
              </strong>
            </div>
          </div>

          {!life.atticSearchedThisYear && !life.inPrison && life.alive && (
            <button
              type="button"
              className="attic-quick-banner"
              style={{ width: '100%', marginTop: 10 }}
              onClick={() => {
                onClose();
                onSearchAttic();
              }}
            >
              <span>🔦 Gác Xép năm nay có đồ cổ chưa lục!</span>
              <strong>Mở ngay</strong>
            </button>
          )}

          {copiedNotice && (
            <div className="outcome-toast toast-good" style={{ margin: '10px 0 0' }}>
              <span>{copiedNotice}</span>
            </div>
          )}

          <div className="btn-row-two" style={{ marginTop: 12 }}>
            <button type="button" className="small-solid-btn" onClick={() => void handleExportPoster()}>
              <ImageIcon size={15} />
              <span>Xuất Ảnh Poster PNG</span>
            </button>
            <button type="button" className="small-outline-btn" onClick={() => void handleShare()}>
              <Share2 size={15} />
              <span>Chép Link Khoe</span>
            </button>
          </div>

          <button
            type="button"
            className="small-outline-btn"
            style={{ width: '100%', justifyContent: 'center', marginTop: 8 }}
            onClick={() => {
              soundFX.playPop();
              onClose();
              onReplaySameLife();
            }}
          >
            <RotateCcw size={14} />
            <span>🔄 Sống Lại Đúng Kiếp "{life.originBlueprint?.fullName ?? life.fullName}" Từ 0 Tuổi</span>
          </button>
        </div>
      </div>
    </div>
  );
};
