import { Phase } from "@/types";

export interface PhasesInputProps {
  value?: Phase[];
  onChange?: (phases:  Phase[]) => Phase[];
}
