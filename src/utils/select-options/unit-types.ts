import { UnitType } from "@/types";

export const unitTypes: {
  label: string,
  value: UnitType,
  color?: string
}[] = [
  { label: "Repeticiones", value: "REPETITIONS", color: "cyan" },
  { label: "Segundos", value: "SECONDS", color: "gold" }
];
