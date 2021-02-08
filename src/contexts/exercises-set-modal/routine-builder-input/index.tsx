import React, { useState } from "react";
import { Button, Space, List } from "antd";
import * as uid from "uuid";
import { PlusCircleOutlined } from "@ant-design/icons";
import { RoutineItem } from "./routine-item";
import { BlockType, Exercise, ExerciseItem } from "@/types";

type RoutineExerciseItem =  ExerciseItem & { type: BlockType }

export function RoutineBuilderInput({
  onChange,
  value,
  exercises
}: {  onChange?: any, value?: any, exercises: Exercise[] }) {
  const [state, setState] = useState<{
    routineItems:  RoutineExerciseItem[]
  }>({
    routineItems: []
  });

  const onAddItem = (type: BlockType) => {
    setState(prevState => {
      prevState.routineItems.push({ id: uid.v4(), type });
      onChange && onChange({ id: "hello you" })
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
        renderItem={(routineItem) =>
          <RoutineItem
            type={routineItem.type}
            exercises={exercises} />
        } />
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
