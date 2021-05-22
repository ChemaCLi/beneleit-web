import React, { useEffect, useState } from "react";
import { Input } from "antd";
import { TasteBuilderProps } from "./types";
import { MealsInput } from "./meals-input";
import { Meal } from "@/types";

export function TasteBuilder(props: TasteBuilderProps) {
  const [notes, setNotes] = useState<string>("");
  const [meals, setMeals] = useState<Partial<Meal>[]>([]);

  const { taste = {} } = props;

  useEffect(() => {
    if (props.taste?.notes)
      setNotes(props.taste.notes)
    if (props.taste?.meals)
      setMeals(props.taste.meals)
  }, [props.taste]);

  const handleOnChangeNotes = (notes: string) => {
    taste.notes = notes;
    setNotes(notes);
    props.onChange(props.idx || 0, taste);
  };

  const handleOnMealsChange = (meals: Partial<Meal>[]) => {
    taste.meals = meals as Meal[];
    setMeals(meals);
    props.onChange(props.idx || 0, taste);
  };

  return (
    <div>
      <label>Notas:</label>
      <Input
        value={notes}
        onChange={((e) => handleOnChangeNotes(e.target.value))}
        id="tasteNotes"
        title="Notas"
        placeholder="Notas sobre la muestra" />
      <label>Comidas:</label>
      <MealsInput
        value={meals}
        onChange={handleOnMealsChange} />
    </div>
  );
}
