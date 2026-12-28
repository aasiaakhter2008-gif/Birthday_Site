import { createContext, useContext } from "react";

// Lets an opening scene borrow the shared background star field.
export const StarFieldContext = createContext(null);

export function useStarField() {
  return useContext(StarFieldContext);
}
