import { Button } from "antd";
import React, { useState } from "react";
import { Meal } from "@/types"
import { MealItem } from "./meal-item";

interface MealsInputProps {
  onChange?: (meals: Partial<Meal>[]) => any
}

export function MealsInput(props: MealsInputProps) {
  const [meals, setMeals] = useState<Partial<Meal>[]>([])

  function onAddMeal() {
    setMeals(meals => {
      const updatedMeals = Array.from(meals);
      updatedMeals.push({})
      return updatedMeals;
    })
  }

  function onRemoveMeal(index: number) {
    setMeals(meals => {
      return meals.filter((_meal, idx) => idx !== index);
    })
  }

  return (
    <div>
      {meals.map((meal, idx) => {
        return (
          <div>
            <MealItem
              meal={meal}
              idx={idx}
              onRemoveMeal={onRemoveMeal} />
          </div>
        );
      })}
      <Button
        style={{ marginTop: "1rem" }}
        onClick={onAddMeal}>Agregar comida</Button>
    </div>
  )
}
