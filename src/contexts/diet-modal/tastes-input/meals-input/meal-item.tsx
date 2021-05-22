import React from "react"
import { Button, Input, Select } from "antd";
import { Meal } from "@/types";

interface MealItemProps {
  meal?: Partial<Meal>
  idx: number
  onRemoveMeal?: (index: number) => any
}

export function MealItem(props: MealItemProps) {
  const onRemove = () => {
    if (props.onRemoveMeal) props.onRemoveMeal(props.idx)
  }
  return (
    <div>
      <Button onClick={onRemove}>Eliminar</Button>
      <span>Comida:</span>
      <Select>
        <Select.Option value="breakfast">Desayuno</Select.Option>
        <Select.Option value="snack">Almuerzo</Select.Option>
        <Select.Option value="lunch">Comida</Select.Option>
        <Select.Option value="tea-time">Merienda</Select.Option>
        <Select.Option value="dinner">Cena</Select.Option>
      </Select>
      <Input.TextArea
        placeholder="Ingresa los platillos en forma de lista..."
        rows={6} />
    </div>
  );
}