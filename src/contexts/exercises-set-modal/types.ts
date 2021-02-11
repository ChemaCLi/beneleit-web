import { Routine } from "@/types";

export interface ExercisesSetModalProviderState {
  isOpen: boolean;
  maleRoutines?: Routine[];
  femaleRoutines?: Routine[];
}
