import { RoutineType } from "@/types";

export const routineTypes: {
  label: string,
  value: RoutineType,
  color?: string
}[] = [
  { label: "Gym", value: "GYM", color: "cyan" },
  { label: "Funcional", value: "FUNCTIONAL", color: "gold" },
  { label: "En casa", value: "HOME", color: "green" },
];
