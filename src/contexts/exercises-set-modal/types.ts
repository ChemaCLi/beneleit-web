import { Routine } from "@/types";

export interface ExercisesSetModalProviderState {
  isOpen: boolean;
  loading: boolean;
  fetching: boolean;
  routines?: Routine[];
}
