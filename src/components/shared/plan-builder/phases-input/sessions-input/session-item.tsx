import React, { useContext, useState } from "react";
import { Button, Card, Space, Typography } from "antd";
import { DownOutlined, EditOutlined, ThunderboltOutlined, UpOutlined } from "@ant-design/icons";
import { ExercisesSetModalContext } from "@/contexts";
import { Session } from "@/types";

export function SessionItem({ idx }: { idx: number }) {
  const [session, setSession] = useState<Session | undefined>(undefined);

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
      {session?.routines?.length ?
        <Typography.Text>
          Has click en el botón <EditOutlined /> para ver
          las rutinas de la sesión
        </Typography.Text>
        : <Typography.Text type="secondary">
          Esta sesión no tiene rutinas aún
        </Typography.Text>}
    </Card>
  );
}
