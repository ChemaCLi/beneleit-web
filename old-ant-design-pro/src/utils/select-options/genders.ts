import { GenderType } from "@/types";

export const genders: {
  label: string,
  value: GenderType,
  color?: string
}[] = [
  { label: "Hombre", value: "MALE", color: "blue" },
  { label: "Mujer", value: "FEMALE", color: "pink" },
  { label: "Otro", value: "OTHER" },
];
