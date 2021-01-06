import { createContext } from "react";

export const ExerciseModalContext = createContext
  <ExerciseModalContextValue>({});

interface ExerciseModalContextValue {
  openModal?: () => any;
  isOpen?: boolean;
  onCancel?: () => any;
  closeModal?: () => any;
}
