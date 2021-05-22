import { Button } from "antd";
import React, { useState } from "react";
import { Meal } from "@/types"
import { MealItem } from "./meal-item";
import { v4 as uuid } from "uuid"

interface MealsInputProps {
  onChange?: (meals: Partial<Meal>[]) => any
  value: Partial<Meal>[]
}

export function MealsInput(props: MealsInputProps) {
  console.log({ value: props.value })

  const [meals, setMeals] = useState<Partial<Meal>[]>([])

  function onAddMeal() {
    setMeals(meals => {
      const updatedMeals = Array.from(meals);
      updatedMeals.push({
        uid: uuid(),
      })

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
          <div key={meal.uid}>
            <MealItem
              meal={meal}
              idx={idx}
              onRemoveMeal={onRemoveMeal} />
          </div>
        );
      })}
      <Button
        style={{ marginTop: "1rem" }}
        onClick={onAddMeal}>
        Agregar comida
      </Button>
    </div>
  )
}
