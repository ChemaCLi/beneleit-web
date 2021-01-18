import React from "react";
import { Button, List, Space } from "antd";
import { ExerciseField } from "./exercise-field";
import Avatar from "antd/lib/avatar/avatar";
import {
  DeleteOutlined,
  DownOutlined,
  UpOutlined
} from "@ant-design/icons";

export function RoutineItem() {
  const typeColors = {
    GYM: "#000",
    FUNCTIONAL: "#d00",
    HOME: "#0d0"
  }

  return (
    <List.Item>
      <Space direction="horizontal">
        <Avatar size="large"></Avatar>
        <ExerciseField type="FUNCTIONAL" exercises={[]} />
        <Button type="dashed" icon={<DeleteOutlined />}></Button>
        <Button type="dashed" icon={<UpOutlined />}></Button>
        <Button type="dashed" icon={<DownOutlined />}></Button>
      </Space>
    </List.Item>
  );
}
