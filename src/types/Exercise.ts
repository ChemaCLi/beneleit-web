import { Entity } from "./Entity";

export type UnitType =
  | "REPETITIONS"
  | "SECONDS";

export interface Exercise extends Entity {
  description?: string
  name?: string;
  thumbnailUrl?: string;
  videoUrl?: string;
}

export interface ExerciseItem extends Entity {
  exerciseRef?: Exercise;
  number?: number;
  units?: number;
  unitsType?: UnitType;
}
