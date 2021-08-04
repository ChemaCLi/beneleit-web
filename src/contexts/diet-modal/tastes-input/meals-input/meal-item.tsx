import React, { useState, useEffect } from "react"
import { Row, Col, Input, Select } from "antd";
import { Meal } from "@/types";
import { CloseCircleOutlined } from "@ant-design/icons";

interface MealItemProps {
  onChange?: (meal: Partial<Meal>, idx: number) => any
  meal?: Partial<Meal>
  idx: number
  onRemoveMeal?: (index: number) => any
}

export function MealItem(props: MealItemProps) {
  const [meal, setMeal] = useState<Partial<Meal>>({});

  useEffect(() => {
    if (props.meal) setMeal(props.meal)
  }, [props.meal])

  const onRemove = () => {
    if (props.onRemoveMeal) props.onRemoveMeal(props.idx)
  }

  function onNameChanges(name: string) {
    meal.name = name;
    setMeal(meal);
    if (props.onChange) props.onChange(meal, props.idx);
  }

  function onFoodsChange(foods: string) {
    meal.foods = foods.split("\n").map((description) => ({ description }));
    setMeal(meal);
    if (props.onChange) props.onChange(meal, props.idx);
  }

  return (
    <div className="mealCard">
      <Row gutter={2} style={{ width: "100%" }}>
        <Col span={1}>
          <CloseCircleOutlined onClick={onRemove} />
        </Col>
        <Col span={23}>
          <label htmlFor="mealItem">Comida:</label>
          <Select
            id="mealItem"
            style={{ marginBottom: "1rem" }}
            value={meal.name}
            placeholder="Tipo de comida"
            onChange={(name) => onNameChanges(name as string)}>
            <Select.Option value="breakfast">Desayuno</Select.Option>
            <Select.Option value="snack">Almuerzo</Select.Option>
            <Select.Option value="lunch">Comida</Select.Option>
            <Select.Option value="tea-time">Merienda</Select.Option>
            <Select.Option value="dinner">Cena</Select.Option>
          </Select>
          <label htmlFor="food">Alimentos:</label>
          <Input.TextArea
            id="food"
            value={meal.foods?.map(({ description }) => description).join("\n")}
            onChange={({ target: { value } }) => onFoodsChange(value)}
            placeholder="Ingresa los platillos en forma de lista..."
            rows={6} />
        </Col>
      </Row>
    </div>
  );
}