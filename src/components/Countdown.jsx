import { useEffect, useState } from "react";
import { CONFIG } from "../config";
import { formatBirthday } from "../utils/text";

const getRemaining = () => {
  const target = new Date(CONFIG.birthday).getTime();

  if (Number.isNaN(target)) {
    return 0;
  }

  return Math.max(0, target - Date.now());
};

export default function Countdown({ onUnlock }) {
  const [remaining, setRemaining] = useState(null);

  useEffect(() => {
    const update = () => {
      const next = getRemaining();

      setRemaining(next);

      if (next === 0) {
        onUnlock();
      }
    };

    update();

    const timer = setInterval(update, 1000);

    return () => clearInterval(timer);
  }, [onUnlock]);

  const value = remaining ?? 0;
  const days = Math.floor(value / 86400000);
  const hours = Math.floor(value / 3600000) % 24;
  const minutes = Math.floor(value / 60000) % 60;
  const seconds = Math.floor(value / 1000) % 60;

  const birthdayLabel = formatBirthday(CONFIG.birthday, CONFIG.timezone);

  return (
    <div className="countdown">
      <p className="eyebrow">THE UNIVERSE IS WAITING FOR YOU</p>

      <h1>Something magical is coming...</h1>

      <div className="timer" role="timer" aria-live="off">
        {[
          ["Days", days],
          ["Hours", hours],
          ["Minutes", minutes],
          ["Seconds", seconds]
        ].map(([label, amount]) => (
          <div className="time-unit" key={label}>
            <strong>{String(amount).padStart(2, "0")}</strong>
            <small>{label}</small>
          </div>
        ))}
      </div>

      {birthdayLabel && <p className="muted">{birthdayLabel}</p>}

      <p className="muted">
        Every star is waiting for your special day ✨
      </p>
    </div>
  );
}
