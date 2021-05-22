import { Button, Typography } from "antd";
import React, { useState, useEffect } from "react";
import { Meal } from "@/types"
import { MealItem } from "./meal-item";
import { v4 as uuid } from "uuid"
import { Visibility } from "@/components/shared";
import { PlusOutlined } from "@ant-design/icons";

interface MealsInputProps {
  onChange?: (meals: Partial<Meal>[]) => any
  value: Partial<Meal>[]
}

export function MealsInput(props: MealsInputProps) {
  const [meals, setMeals] = useState<Partial<Meal>[]>([]);

  useEffect(() => {
    setMeals(props.value)
  }, [props.value])

  function onAddMeal() {
    setMeals(meals => {
      const updatedMeals = Array.from(meals);
      updatedMeals.push({
        uid: uuid(),
      })

      if (props.onChange) props.onChange(updatedMeals)

      return updatedMeals;
    })
  }

  function onRemoveMeal(index: number) {
    setMeals(meals => {
      const updatedMeals = meals.filter((_meal, idx) => idx !== index);

      if (props.onChange) props.onChange(updatedMeals);
      return updatedMeals;
    })
  }

  function onChangeMealItem(meal: Partial<Meal>, idx: number) {
    const updatedMeals = props.value
      ?.map((m, index) =>  index === idx ? meal : m)

    setMeals(updatedMeals);
    if (props.onChange) props.onChange(updatedMeals)
  }

  return (
    <div>
      {meals.map((meal, idx) => {
        return (
          <div key={meal.uid}>
            <MealItem
              onChange={onChangeMealItem}
              meal={meal}
              idx={idx}
              onRemoveMeal={onRemoveMeal} />
          </div>
        );
      })}
      <Visibility visible={meals.length === 0}>
        <Typography.Text
          type="secondary"
          style={{ textAlign: "center", display: "block" }}>
          Esta muestra no tiene comidas aún...
        </Typography.Text>
      </Visibility>
      <Button
        icon={<PlusOutlined />}
        type="primary"
        style={{ marginTop: "1rem", width: "100%" }}
        onClick={onAddMeal}>
        Agregar comida
      </Button>
    </div>
  )
}
