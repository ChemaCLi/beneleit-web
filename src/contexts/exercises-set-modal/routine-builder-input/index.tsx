import React, { useState } from "react";
import { Button, Space, List } from "antd";
import * as uid from "uuid";
import { PlusCircleOutlined } from "@ant-design/icons";
import { RoutineItem } from "./routine-item";
import { BlockType, Exercise, ExerciseItem, Routine, RoutineType } from "@/types";

type RoutineExerciseItem =  ExerciseItem & { type: BlockType }

export function RoutineBuilderInput({
  onChange,
  value,
  exercises,
  routineType
}: {  onChange?: any, value?: any, exercises: Exercise[], routineType: RoutineType }) {
  const [state, setState] = useState<{
    routineItems:  RoutineExerciseItem[]
  }>({
    routineItems: []
  });

  const onAddItem = (type: BlockType) => {
    setState(prevState => {
      const newRoutine: Routine = { id: uid.v4(), type: routineType };
      prevState.routineItems.push({ ...newRoutine, type: type });
      onChange && onChange(newRoutine);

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
