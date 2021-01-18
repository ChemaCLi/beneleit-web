import React, { useState } from "react";
import { Button, Space, List } from "antd";
import { PlusCircleOutlined } from "@ant-design/icons";
import { RoutineItem } from "./routine-item";
import { BlockType, Exercise, ExerciseItem } from "@/types";

export function RoutineBuilderInput({
  onChange,
  value,
  exercises
}: {  onChange?: any, value?: any, exercises: Exercise[] }) {
  const [state, setState] = useState<{
    routineItems: ExerciseItem[]
  }>({
    routineItems: []
  });

  const onAddItem = (type: BlockType) => {
    setState(prevState => {
      prevState.routineItems.push({ id: "" });

      return {
        ...prevState,
        routineItems: prevState.routineItems
      };
    });
  };

  return (
    <div style={{ width: "100%" }}>
      <List
        locale={{ emptyText: "Esta rutina no tiene elementos" }}
        dataSource={state.routineItems}
        renderItem={() => <RoutineItem type="REST" exercises={exercises} /> } />
      <Space style={{ justifyContent: "flex-end", width: "100%" }}>
        <Button
          onClick={() => onAddItem("WARMUP")}
          type="text"
          icon={<PlusCircleOutlined />}>
          Calentamiento
        </Button>
        <Button
          onClick={() => onAddItem("WORKOUT")}
          type="text"
          icon={<PlusCircleOutlined />}>
          Ejercicio
        </Button>
        <Button
          onClick={() => onAddItem("REST")}
          type="text"
          icon={<PlusCircleOutlined />}>
          Descanso
        </Button>  
      </Space>
    </div>
  );
}
