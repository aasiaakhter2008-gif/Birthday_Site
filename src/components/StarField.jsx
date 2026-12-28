import { useMemo, useRef } from "react";
import { StarFieldContext, useStarField } from "./starFieldContext";

const STAR_COUNT = 120;

// Holds the ref to the single star field so scenes can animate its stars.
export function StarFieldProvider({ children }) {
  const fieldRef = useRef(null);
  const value = useMemo(() => ({ fieldRef }), []);

  return (
    <StarFieldContext.Provider value={value}>
      {children}
    </StarFieldContext.Provider>
  );
}

export default function StarField() {
  const { fieldRef } = useStarField();

  return (
    <div className="star-field" ref={fieldRef} aria-hidden="true">
      {Array.from({ length: STAR_COUNT }, (_, index) => (
        <i
          key={index}
          style={{
            left: `${(index * 37.13) % 100}%`,
            top: `${(index * 61.7) % 100}%`,
            "--delay": `${(index % 9) * 0.4}s`,
            "--size": `${1 + (index % 3)}px`
          }}
        />
      ))}
    </div>
  );
}
