import { createContext } from "react";
import { Routine } from "@/types";

export const ExercisesSetModalContext = createContext
  <ExerciseModalContextValue>({ });
interface ExerciseModalContextValue {
  openModal?: (routines?: Routine[]) => any;
  isOpen?: boolean;
  onCancel?: () => any;
  closeModal?: () => any;
  onSave?: (...args: any) => Routine[];
  femaleRoutines?: Routine[];
  maleRoutines?: Routine[];
  setSaveCallback?: (callback: (routines: Routine[]) => any) => any;
}
