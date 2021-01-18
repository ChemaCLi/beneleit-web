import { Exercise } from "@/types";

export interface ExercisesSetModalProviderState {
  isOpen: boolean;
  loading: boolean;
  fetching: boolean;
  data?: Partial<Exercise>;
}
