import { Exercise } from "@/types";
export interface ExerciseModalProviderState {
  isOpen: boolean;
  loading: boolean;
  fetching: boolean;
  data?: Partial<Exercise>;
}
