import React, { useEffect, useState } from "react";
import { Button, Space, List } from "antd";
import * as uid from "uuid";
import { PlusCircleOutlined } from "@ant-design/icons";
import { RoutineItem } from "./routine-item";
import { Block, BlockType, Exercise, ExerciseItem, Routine, RoutineType } from "@/types";

export type RoutineExerciseItemType =  ExerciseItem & { type: BlockType }

export function RoutineBuilderInput({
  onChange,
  value,
  exercises, // are used to fill the datasource of exercises list
  routineType
}: {  onChange?: any, value?: Routine, exercises: Exercise[], routineType: RoutineType }) {
  const [routine, setRoutine] = useState<Routine | undefined>(undefined);
  const [items, setItems] = useState<RoutineExerciseItemType[]>([]);

  useEffect(() => {
    setRoutine(value);
  }, [value]);

  useEffect(() => {
    console.log("routine-builder-input: items updated => ", items);
    console.log("routine-builder-input: we should convert these items into blocks to update the routine blocks")
    const blocks = convertItemsIntoBlocks(items);

    const routineCopy = routine;

    if (routineCopy)
      routineCopy.blocks = blocks;

    setRoutine(routineCopy);
    onChange && onChange(routineCopy);

  }, [items]);

  const onAddItem = (type: BlockType) => {
    console.log("onAddItem fired => ", type)
    setItems(items => {
      const updatedItems = Array.from(items);
      updatedItems.push({ id: uid.v4(), type });

      return updatedItems;
    });
  };

  const convertItemsIntoBlocks = (items: RoutineExerciseItemType[]) => {
    // TODO: Implement conversion
    //let blocks: Block[] = [];

    console.log("ITEMS::::::::::: ", items);

    let blocks = items.reduce((blocks: Block[], item) => {
      console.log("ITEM ::::::::::::", item);
      const lastBlocksIndex = blocks.length > 0 ? blocks.length - 1 : 0;
      const lastBlock = blocks[lastBlocksIndex];
      
      const newExerciseItem: ExerciseItem = { ...item };
      delete (newExerciseItem as any).type;

      if (item.type !== lastBlock?.type) {
        // push new block and and push exercise item to it
        const newBlock: Block = {
          id: uid.v4(),
          type: item.type,
          exercises: [{...newExerciseItem}]
        }

        blocks.push(newBlock);
      } else {
        lastBlock.exercises?.push(newExerciseItem)
        blocks.splice(lastBlocksIndex, 1, lastBlock)
        // push exercise item to the last block
      }

      return blocks;
    }, []);

    return blocks;

    // return [] as Block[];
  };

  const onItemChange = (routineExerciseItem: RoutineExerciseItemType) => {
    setItems(items => {
      const itemsCopy = Array.from(items);
      const updatedItems = itemsCopy.map(item => {
        if (item.id === routineExerciseItem.id) {
          item = routineExerciseItem;
        }
        return item;
      });

      return updatedItems;
    });

    console.log("routine-item => ", routineExerciseItem);
  };

  return (
    <div style={{ width: "100%" }}>
      <List
        locale={{ emptyText: "Esta rutina no tiene elementos" }}
        dataSource={items}
        renderItem={(item) =>
          <RoutineItem
            item={item}
            onChange={onItemChange}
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
