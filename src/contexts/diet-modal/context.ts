import { createContext } from "react";
import { Diet } from "@/types";

export const DietModalContext = createContext
  <ExerciseModalContextValue>({ });
interface ExerciseModalContextValue {
  loading?: boolean;
  fetching?: boolean;
  data?: Partial<Diet>;
  openModal?: (diet?: Partial<Diet>) => any;
  isOpen?: boolean;
  onCancel?: () => any;
  closeModal?: () => any;
  onSave?: (diet: Partial<Diet>) => Promise<any>;
}
