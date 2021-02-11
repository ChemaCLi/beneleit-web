import { createContext } from "react";
import { Exercise } from "@/types";

export const ExercisesSetModalContext = createContext
  <ExerciseModalContextValue>({ });
interface ExerciseModalContextValue {
  loading?: boolean;
  fetching?: boolean;
  data?: Partial<Exercise>;
  openModal?: (exercise?: Partial<Exercise>) => any;
  isOpen?: boolean;
  onCancel?: () => any;
  closeModal?: () => any;
  onSave?: (exercise: Partial<Exercise>) => Promise<any>;
}
