import { createContext } from "react";
import { Exercise } from "@/types";

export const ExerciseModalContext = createContext
  <ExerciseModalContextValue>({ });
interface ExerciseModalContextValue {
  loading?: boolean;
  openModal?: (exercise?: Partial<Exercise>) => any;
  isOpen?: boolean;
  onCancel?: () => any;
  closeModal?: () => any;
  onSave?: (exercise: Partial<Exercise>) => Promise<any>;
}
