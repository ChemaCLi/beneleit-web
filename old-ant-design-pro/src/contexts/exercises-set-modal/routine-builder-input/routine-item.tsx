import React from "react";
import { Button, List, Space, Row, Col } from "antd";
import { ExerciseField } from "./exercise-field";
import Avatar from "antd/lib/avatar/avatar";
import {
  DeleteOutlined,
  DownOutlined,
  UpOutlined
} from "@ant-design/icons";
import { BlockType, Exercise } from "@/types";

export function RoutineItem(
  { type, exercises }: {
    type: BlockType
    exercises: Exercise[]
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

  return (
    <List.Item>
      <Row gutter={16} align="middle" style={{ width: "100%" }}>
        <Col span={2}>
          <Avatar
            style={{ backgroundColor: typeColors[type] }}
            size="large">
            {initials[type]}
          </Avatar>
        </Col>
        <Col span={18}>
          <ExerciseField type={type} exercises={exercises} />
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
