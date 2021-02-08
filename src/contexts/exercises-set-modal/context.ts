import { createContext } from "react";
import { Routine } from "@/types";

export const ExercisesSetModalContext = createContext
  <ExerciseModalContextValue>({ });
interface ExerciseModalContextValue {
  loading?: boolean;
  fetching?: boolean;
  openModal?: (routines?: Routine[]) => any;
  isOpen?: boolean;
  onCancel?: () => any;
  closeModal?: () => any;
  onSave?: () => Routine[];
  routines?: Routine[];
  setSaveCallback?: (callback: (routines: Routine[]) => any) => any;
}
