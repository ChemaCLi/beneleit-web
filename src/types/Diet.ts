import { Entity } from "./Entity";

export interface Diet extends Entity {
  kcal: string;
  tastes: Taste[];
}

export interface Taste {
  notes?: string;
  meals: Meal[];
}

export interface Meal {
  name: string;
  foods: Food[]
}

export interface Food {
  description: string;
}
