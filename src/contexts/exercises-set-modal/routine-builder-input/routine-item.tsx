import React from "react";
import { Button, List, Space, Row, Col } from "antd";
import { ExerciseField } from "./exercise-field";
import Avatar from "antd/lib/avatar/avatar";
import {
  DeleteOutlined,
  DownOutlined,
  UpOutlined
} from "@ant-design/icons";
import { Exercise, ExerciseItem } from "@/types";
import { RoutineExerciseItemType } from  "./index";

export function RoutineItem(
  { exercises, onChange, item }: {
    item: RoutineExerciseItemType,
    exercises: Exercise[],
    onChange: (routineExerciseItem: RoutineExerciseItemType) => any
  }) {

  const initials = {
    WARMUP: "C",
    WORKOUT: "E",
    REST: "D"
  };

  const typeColors = {
    WARMUP: "#d00",
    WORKOUT: "#00a2ae",
    REST: "#87d068"
  }

  const onExerciseFieldChange = (exerciseItem: ExerciseItem) => {
    console.log("exercise-field => ", exerciseItem)
    onChange && onChange({ ...exerciseItem, type: item.type });
  };

  return (
    <List.Item>
      <Row gutter={16} align="middle" style={{ width: "100%" }}>
        <Col span={2}>
          <Avatar
            style={{ backgroundColor: typeColors[item.type] }}
            size="large">
            {initials[item.type]}
          </Avatar>
        </Col>
        <Col span={18}>
          <ExerciseField
            value={item}
            onChange={onExerciseFieldChange}
            type={item.type}
            exercises={exercises} />
        </Col>
        <Col span={4}>
          <Button type="dashed" icon={<DeleteOutlined />}></Button>
          <Button type="dashed" icon={<UpOutlined />}></Button>
          <Button type="dashed" icon={<DownOutlined />}></Button>
        </Col>
      </Row>
    </List.Item>
  );
}
