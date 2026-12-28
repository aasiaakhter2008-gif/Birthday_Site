import { useState } from "react";
import { CONFIG } from "../config";

export default function PasswordGate({ onSuccess }) {
  const [password, setPassword] = useState("");
  const [showHint, setShowHint] = useState(false);
  const [error, setError] = useState("");

  const checkPassword = () => {
    if (password === String(CONFIG.password)) {
      setError("");
      onSuccess();
    } else {
      setError("Oops! That's not the right year. Try again ❤️");
    }
  };

  return (
    <div className="center-screen">
      <p className="eyebrow">AIK CHOTA SA SECRET</p>

      <h1>Only you can enter this universe.</h1>

      <p>Some things are meant just for you.</p>

      <input
        type="password"
        inputMode="numeric"
        autoComplete="off"
        maxLength={4}
        placeholder="Enter your birth year"
        aria-label="Enter your birth year"
        aria-invalid={Boolean(error)}
        value={password}
        onChange={(event) => {
          setPassword(event.target.value.replace(/\D/g, ""));
          setError("");
        }}
        onKeyDown={(event) => {
          if (event.key === "Enter") checkPassword();
        }}
      />

      <button type="button" onClick={checkPassword}>
        Unlock Your universe ✨
      </button>

      <button
        type="button"
        className="text-button"
        aria-expanded={showHint}
        onClick={() => setShowHint((value) => !value)}
      >
        Need a hint?
      </button>

      {showHint && (
        <p className="muted" role="status">
          The year you first entered this world. ❤️
        </p>
      )}

      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
