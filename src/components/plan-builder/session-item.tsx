import { DownOutlined, EditOutlined, ThunderboltOutlined, UpOutlined } from "@ant-design/icons";
import { Button, Card, List, Space, Typography } from "antd";
import React, { useContext } from "react";
import { ExercisesSetModalContext } from "@/contexts";

export function SessionItem({ idx }: { idx: number }) {

  const {
    openModal: openExercisesSetModal
  } = useContext(ExercisesSetModalContext);

  return (
    <Card
      style={{
        margin: "10pt",
        borderColor: "#aaa",
        borderLeft: "5px solid #3199A5"
      }}>
      <Space
        direction="horizontal"
        style={{
          alignItems: "baseline",
          justifyContent: "space-between",
          width: "100%"
        }}>
        <Typography.Paragraph>
          <ThunderboltOutlined /> {`Sesión ${idx + 1}` }
        </Typography.Paragraph>
        <Space
          style={{
            alignItems: "baseline",
            justifyContent: "flex-start",
            width: "100%"
          }}>
          <Button
            onClick={() => openExercisesSetModal && openExercisesSetModal()}
            type="text"
            icon={<EditOutlined />}>
            Editar
          </Button>
          <Button type="dashed" icon={<UpOutlined />}></Button>
          <Button type="dashed" icon={<DownOutlined />}></Button>
        </Space>
      </Space>
      <List
        locale={{ emptyText: "Esta sesión no tiene ejercicios" }} />
    </Card>
  );
}
