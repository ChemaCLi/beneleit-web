import React from "react";
import { Input, Typography } from "antd";
import { TasteBuilderProps } from "./types";
import { MealsInput } from "./meals-input";

export function TasteBuilder(props: TasteBuilderProps) {
  const { taste } = props;

  return (
    <>
      <label htmlFor="tasteNotes">Notas:</label>
      <Input id="tasteNotes" title="Notas" placeholder="Notas sobre la muestra" />
      <MealsInput />
    </>
  );
}
