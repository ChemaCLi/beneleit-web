import { Taste } from "@/types";

export interface TasteBuilderProps {
  onChange: (index: number, taste: Partial<Taste>) => any
  taste: Partial<Taste>,
  idx?: number
}
