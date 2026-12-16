import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Lock, ShieldAlert, X } from 'lucide-react';
import { soundFX } from '../engine/sound';

// ======================== 1. SAFE CRACKING MINI-GAME ========================

interface SafeCrackModalProps {
  onComplete: (cracked: boolean) => void;
  onCancel: () => void;
}

interface GuessFeedback {
  digits: number[];
  exact: number; // right digit, right position
  partial: number; // right digit, wrong position
}

export const SafeCrackModal: React.FC<SafeCrackModalProps> = ({ onComplete, onCancel }) => {
  const secret = useMemo<number[]>(() => {
    const pool = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
    const picked: number[] = [];
    for (let i = 0; i < 3; i++) {
      const idx = Math.floor(Math.random() * pool.length);
      picked.push(pool[idx]);
      pool.splice(idx, 1);
    }
    return picked;
  }, []);

  const maxAttempts = 5;
  const [currentInput, setCurrentInput] = useState<number[]>([]);
  const [history, setHistory] = useState<GuessFeedback[]>([]);

  const handleDigit = (d: number) => {
    if (currentInput.length >= 3 || currentInput.includes(d)) return;
    soundFX.playPop();
    const next = [...currentInput, d];
    setCurrentInput(next);

    if (next.length === 3) {
      let exact = 0;
      let partial = 0;
      next.forEach((val, idx) => {
        if (secret[idx] === val) exact += 1;
        else if (secret.includes(val)) partial += 1;
      });

      const updatedHistory = [...history, { digits: next, exact, partial }];
      setHistory(updatedHistory);
      setCurrentInput([]);

      if (exact === 3) {
        soundFX.playSuccess();
        setTimeout(() => onComplete(true), 350);
      } else if (updatedHistory.length >= maxAttempts) {
        soundFX.playDanger();
        setTimeout(() => onComplete(false), 450);
      }
    }
  };

  const handleBackspace = () => {
    if (currentInput.length === 0) return;
    soundFX.playPop();
    setCurrentInput(currentInput.slice(0, -1));
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-card">
        <div className="modal-stamp stamp-crime">
          <span className="stamp-dot" />
          <span>Phi vụ đêm khuya • Phá khóa két sắt</span>
          <button
            type="button"
            className="icon-close-btn"
            onClick={onCancel}
            aria-label="Rút lui trước khi cậy khóa"
            disabled={history.length > 0}
            title={history.length > 0 ? 'Đã chạm vào két không thể rút lui!' : 'Rút lui êm'}
          >
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <div className="minigame-header">
            <Lock size={22} className="text-danger" />
            <div>
              <h3>Giải mã Két Sắt 3 Số (Không trùng nhau)</h3>
              <p className="muted-sm">
                Còn <strong>{maxAttempts - history.length}</strong> lượt thử trước khi còi báo động hú vang!
              </p>
            </div>
          </div>

          <div className="safe-display">
            {[0, 1, 2].map((slot) => (
              <div key={slot} className="safe-slot mono-num">
                {currentInput[slot] !== undefined ? currentInput[slot] : '•'}
              </div>
            ))}
          </div>

          {history.length > 0 && (
            <div className="safe-history">
              {history.map((item, idx) => (
                <div key={idx} className="safe-history-row">
                  <span className="mono-num safe-guess-code">{item.digits.join(' - ')}</span>
                  <div className="safe-clues">
                    <span className="clue-badge clue-exact">{item.exact} đúng vị trí</span>
                    <span className="clue-badge clue-partial">{item.partial} sai vị trí</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="safe-keypad">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((num) => (
              <button
                key={num}
                type="button"
                className="keypad-btn mono-num"
                disabled={currentInput.includes(num)}
                onClick={() => handleDigit(num)}
              >
                {num}
              </button>
            ))}
            <button
              type="button"
              className="keypad-btn keypad-clear"
              onClick={handleBackspace}
              disabled={currentInput.length === 0}
            >
              Xóa
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ======================== 2. PRISON ESCAPE STEALTH GRID MINI-GAME ========================

interface PrisonEscapeModalProps {
  onComplete: (escaped: boolean) => void;
}

interface Coord {
  r: number;
  c: number;
}

// Blocked wall segments between adjacent cells: key "r1,c1-r2,c2"
function edgeKey(a: Coord, b: Coord): string {
  if (a.r < b.r || (a.r === b.r && a.c < b.c)) {
    return `${a.r},${a.c}-${b.r},${b.c}`;
  }
  return `${b.r},${b.c}-${a.r},${a.c}`;
}

// Solvable 5x5 tactical BitLife-style prison puzzle:
// Lure the guard from (2,1) rightward into the 3-sided security booth at (2,3),
// then sprint up column 4 to the exit gate at (0,4)!
const WALL_EDGES = new Set<string>([
  edgeKey({ r: 2, c: 1 }, { r: 3, c: 1 }),
  edgeKey({ r: 2, c: 2 }, { r: 3, c: 2 }),
  edgeKey({ r: 2, c: 3 }, { r: 3, c: 3 }),
  edgeKey({ r: 1, c: 3 }, { r: 2, c: 3 }),
  edgeKey({ r: 2, c: 3 }, { r: 2, c: 4 }),
]);

function canStep(from: Coord, to: Coord): boolean {
  if (to.r < 0 || to.r > 4 || to.c < 0 || to.c > 4) return false;
  if (Math.abs(from.r - to.r) + Math.abs(from.c - to.c) !== 1) return false;
  return !WALL_EDGES.has(edgeKey(from, to));
}

function advanceGuardOneStep(guard: Coord, player: Coord): Coord {
  // Classic BitLife/Theseus guard AI: always tries horizontal move toward player first, then vertical
  if (player.c !== guard.c) {
    const nextC = guard.c + (player.c > guard.c ? 1 : -1);
    const horiz = { r: guard.r, c: nextC };
    if (canStep(guard, horiz)) return horiz;
  }
  if (player.r !== guard.r) {
    const nextR = guard.r + (player.r > guard.r ? 1 : -1);
    const vert = { r: nextR, c: guard.c };
    if (canStep(guard, vert)) return vert;
  }
  return guard;
}

export const PrisonEscapeModal: React.FC<PrisonEscapeModalProps> = ({ onComplete }) => {
  const [player, setPlayer] = useState<Coord>({ r: 4, c: 0 });
  const [guard, setGuard] = useState<Coord>({ r: 2, c: 1 });
  const [finished, setFinished] = useState(false);
  const exitCell: Coord = { r: 0, c: 4 };

  const movePlayer = useCallback(
    (dr: number, dc: number) => {
      if (finished) return;
      const target: Coord = { r: player.r + dr, c: player.c + dc };
      if (!canStep(player, target)) return;

      soundFX.playPop();

      // Check immediate walk into guard
      if (target.r === guard.r && target.c === guard.c) {
        setPlayer(target);
        setFinished(true);
        soundFX.playDanger();
        setTimeout(() => onComplete(false), 320);
        return;
      }

      // Check exit reached!
      if (target.r === exitCell.r && target.c === exitCell.c) {
        setPlayer(target);
        setFinished(true);
        soundFX.playSuccess();
        setTimeout(() => onComplete(true), 320);
        return;
      }

      // Guard takes 2 steps
      let g1 = advanceGuardOneStep(guard, target);
      if (g1.r === target.r && g1.c === target.c) {
        setPlayer(target);
        setGuard(g1);
        setFinished(true);
        soundFX.playDanger();
        setTimeout(() => onComplete(false), 320);
        return;
      }

      let g2 = advanceGuardOneStep(g1, target);
      setPlayer(target);
      setGuard(g2);

      if (g2.r === target.r && g2.c === target.c) {
        setFinished(true);
        soundFX.playDanger();
        setTimeout(() => onComplete(false), 320);
      }
    },
    [finished, guard, onComplete, player],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowUp' || e.key === 'w') {
        e.preventDefault();
        movePlayer(-1, 0);
      } else if (e.key === 'ArrowDown' || e.key === 's') {
        e.preventDefault();
        movePlayer(1, 0);
      } else if (e.key === 'ArrowLeft' || e.key === 'a') {
        e.preventDefault();
        movePlayer(0, -1);
      } else if (e.key === 'ArrowRight' || e.key === 'd') {
        e.preventDefault();
        movePlayer(0, 1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [movePlayer]);

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-card">
        <div className="modal-stamp stamp-crime">
          <span className="stamp-dot" />
          <span>Sơ đồ trại giam • Vượt ngục trong đêm</span>
        </div>

        <div className="modal-body">
          <div className="minigame-header">
            <ShieldAlert size={22} className="text-danger" />
            <div>
              <h3>Lách mắt Quản giáo ra Cổng Thoát (🚪)</h3>
              <p className="muted-sm">
                Mỗi bước bạn đi, Quản giáo (👮) đi 2 bước (ưu tiên ngang trước dọc sau). Hãy gài hắn kẹt sau vách tường đậm!
              </p>
            </div>
          </div>

          <div className="escape-grid" role="grid" aria-label="Bản đồ vượt ngục 5x5">
            {Array.from({ length: 5 }, (_, r) =>
              Array.from({ length: 5 }, (__, c) => {
                const isPlayer = player.r === r && player.c === c;
                const isGuard = guard.r === r && guard.c === c;
                const isExit = exitCell.r === r && exitCell.c === c;

                const wallBottom = r < 4 && WALL_EDGES.has(edgeKey({ r, c }, { r: r + 1, c }));
                const wallRight = c < 4 && WALL_EDGES.has(edgeKey({ r, c }, { r, c: c + 1 }));

                return (
                  <div
                    key={`${r}-${c}`}
                    className={`escape-cell ${wallBottom ? 'wall-bottom' : ''} ${wallRight ? 'wall-right' : ''} ${isExit ? 'cell-exit' : ''}`}
                  >
                    {isGuard ? '👮' : isPlayer ? '🏃' : isExit ? '🚪' : ''}
                  </div>
                );
              }),
            )}
          </div>

          <div className="dpad-controls">
            <button
              type="button"
              className="dpad-btn dpad-up"
              onClick={() => movePlayer(-1, 0)}
              disabled={!canStep(player, { r: player.r - 1, c: player.c })}
            >
              ▲ Lên
            </button>
            <div className="dpad-mid-row">
              <button
                type="button"
                className="dpad-btn"
                onClick={() => movePlayer(0, -1)}
                disabled={!canStep(player, { r: player.r, c: player.c - 1 })}
              >
                ◀ Trái
              </button>
              <button
                type="button"
                className="dpad-btn"
                onClick={() => movePlayer(1, 0)}
                disabled={!canStep(player, { r: player.r + 1, c: player.c })}
              >
                ▼ Xuống
              </button>
              <button
                type="button"
                className="dpad-btn"
                onClick={() => movePlayer(0, 1)}
                disabled={!canStep(player, { r: player.r, c: player.c + 1 })}
              >
                Phải ▶
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
