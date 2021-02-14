/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from "react";
import { Button, Space, List, message } from "antd";
import { cloneDeep } from "lodash";
import * as uid from "uuid";
import { PlusCircleOutlined } from "@ant-design/icons";
import { RoutineItem } from "./routine-item";
import { Block, BlockType, Exercise, ExerciseItem, Routine, RoutineType } from "@/types";
import { arrayMove, purgeValues } from "@/utils";

export type RoutineExerciseItemType =  ExerciseItem & { type?: BlockType }

export function RoutineBuilderInput({
  onChange,
  value,
  exercises, // are used to fill the datasource of exercises list
  routineType
}: {  onChange?: any, value?: Routine, exercises: Exercise[], routineType: RoutineType }) {
  const [routine, setRoutine] = useState<Routine | undefined>(undefined);
  const [items, setItems] = useState<RoutineExerciseItemType[]>([]);

  useEffect(() => {
    const items = convertBlocksIntoItems(value?.blocks ?? []);

    setRoutine(value);
    setItems(items);
  }, [value]);

  const onAddItem = (type: BlockType) => {
    const updatedItems = Array.from(items);
    updatedItems.push({ id: uid.v4(), type });

    setItems(updatedItems);
    handleOnRoutineChange(updatedItems);
  };

  const onItemChange = (routineExerciseItem: RoutineExerciseItemType) => {
    const itemsCopy = Array.from(items);
    const updatedItems = itemsCopy.map(item => {
      if (item.id === routineExerciseItem.id) {
        item = routineExerciseItem;
      }
      return item;
    });

    setItems(updatedItems);
    handleOnRoutineChange(updatedItems);
  };

  const convertBlocksIntoItems = (blocks: Block[]) => {
    const items = blocks.reduce((items: RoutineExerciseItemType[], block) => {
      block.exercises?.forEach(exercise => {
        items.push({
          ...exercise,
          type: block.type,
        });
      });

      return items;
    }, []);

    return items;
  };

  const convertItemsIntoBlocks = (items: RoutineExerciseItemType[]) => {
    let blocks = items.reduce((blocks: Block[], item) => {
      const lastBlocksIndex = blocks.length > 0 ? blocks.length - 1 : 0;
      const lastBlock = blocks[lastBlocksIndex];

      const newExerciseItem: ExerciseItem = { ...item };
      delete (newExerciseItem as any).type;

      if (item.type !== lastBlock?.type) {
        const newBlock: Block = {
          id: uid.v4(),
          type: item.type,
          exercises: [{...newExerciseItem}]
        }

        blocks.push(newBlock);
      } else {
        lastBlock.exercises?.push(newExerciseItem)
        blocks.splice(lastBlocksIndex, 1, lastBlock)
      }

      return blocks;
    }, []);

    return blocks;
  };

  const handleOnRoutineChange = (updatedItems: RoutineExerciseItemType[]) => {
    const blocks = convertItemsIntoBlocks(purgeValues(updatedItems));
    const routineCopy = { ...routine } as Routine;

    if (routineCopy)
      routineCopy.blocks = blocks;

    setRoutine(routineCopy);
    onChange && onChange(routineCopy);
  };

  const moveItemUp = (idx: number) => {
    const updatedItems = arrayMove(items, idx, idx - 1);
    setItems(updatedItems);

    handleOnRoutineChange(updatedItems);
    message.info("El elemento ha sido reposicionado arriba 🔼");
  };

  const moveItemDown = (idx: number) => {
    const updatedItems = arrayMove(items, idx, idx + 1);
    setItems(updatedItems);

    handleOnRoutineChange(updatedItems);
    message.info("El elemento ha sido reposicionado abajo 🔽");
  };

  const removeItem = (idx: number) => {
    const newItems = Array.from(items).filter((it, i) => i !== idx);

    setItems(newItems);
    handleOnRoutineChange(newItems);
  };

  const copySelectedItemBelow = (item: RoutineExerciseItemType, idx: number) => {
    item = cloneDeep(item);
    item.id = uid.v4(); // use a different id for the copied item

    const newItems = Array.from(items);
    newItems.splice(idx + 1, 0, item);

    setItems(newItems);
    handleOnRoutineChange(newItems);
    message.info("Elemento copiado debajo 📑");
  };

  return (
    <div style={{ width: "100%" }}>
      <List
        rowKey={item => item.id}
        locale={{ emptyText: "Esta rutina no tiene elementos" }}
        dataSource={items}
        renderItem={(item, idx) =>
          <RoutineItem
            copySelectedItemBelow={() => copySelectedItemBelow(item, idx)}
            moveUp={() => moveItemUp(idx)}
            moveDown={() => moveItemDown(idx)}
            remove={() => removeItem(idx)}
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
