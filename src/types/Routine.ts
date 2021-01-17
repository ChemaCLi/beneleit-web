import { Entity } from "./Entity";
import { Block } from "./Block";

export type RoutineType =
 | "GYM"
 | "FUNCTIONAL"
 | "HOME";

export interface Routine extends Entity {
  type?: RoutineType;
  name?: string;
  blocks?: Block[];
}
