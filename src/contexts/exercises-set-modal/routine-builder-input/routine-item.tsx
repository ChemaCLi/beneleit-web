import React from "react";
import { Button, List, Row, Col, Space } from "antd";
import { ExerciseField } from "./exercise-field";
import Avatar from "antd/lib/avatar/avatar";
import {
  DeleteOutlined,
  DownOutlined,
  UpOutlined,
  CopyOutlined,
} from "@ant-design/icons";
import { Exercise, ExerciseItem } from "@/types";
import { RoutineExerciseItemType } from  "./index";

export function RoutineItem(
  { exercises, onChange, item, ...props }: {
    item: RoutineExerciseItemType,
    exercises: Exercise[],
    onChange: (routineExerciseItem: RoutineExerciseItemType) => any,
    remove: any,
    moveUp: any,
    moveDown: any,
    copySelectedItemBelow: any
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
    onChange && onChange({ ...exerciseItem, type: item.type });
  };

  return (
    <List.Item>
      <Row gutter={16} align="middle" style={{ width: "100%" }}>
        <Col span={2}>
          <Avatar
            style={{ backgroundColor: item?.type && typeColors[item.type] }}
            size="large">
            {item?.type && initials[item.type]}
          </Avatar>
        </Col>
        <Col span={17}>
          <ExerciseField
            value={item}
            onChange={onExerciseFieldChange}
            type={item.type}
            exercises={exercises} />
        </Col>
        <Col span={5}>
          <Space direction="horizontal" size="small">
            <Button
              onClick={props.moveUp}
              type="dashed"
              icon={<UpOutlined />}>
            </Button>
            <Button
              onClick={props.moveDown}
              type="dashed"
              icon={<DownOutlined />}>
            </Button>
            <Button
              onClick={props.copySelectedItemBelow}
              type="dashed"
              icon={<CopyOutlined />}>
            </Button>
            <Button
              onClick={props.remove}
              type="dashed"
              icon={<DeleteOutlined />}>
            </Button>
          </Space>
        </Col>
      </Row>
    </List.Item>
  );
}
