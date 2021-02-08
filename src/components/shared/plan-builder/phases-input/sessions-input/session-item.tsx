/* eslint-disable react-hooks/exhaustive-deps */
import React, { useContext, useEffect, useState } from "react";
import { Button, Card, Space, Typography } from "antd";
import { DownOutlined, EditOutlined, ThunderboltOutlined, UpOutlined, DeleteOutlined } from "@ant-design/icons";
import { ExercisesSetModalContext } from "@/contexts";
import { Routine, Session } from "@/types";

export function SessionItem(props: { session: Session, onChange: (session: Session) => any, idx: number }) {
  const [session, setSession] = useState<Session | undefined>(undefined);

  const {
    openModal: openExercisesSetModal,
    setSaveCallback
  } = useContext(ExercisesSetModalContext);

  const onRemoveSession = () => {

  };

  const onRoutinesModalSave = (routines: Routine[]) => {
    setSession(updatedSession => {
      const session = (updatedSession || {}) as Session;
      session.routines = routines;

      props.onChange && props.onChange(session);

      return updatedSession;
    });
  };

  setSaveCallback && setSaveCallback(onRoutinesModalSave);

  useEffect(() => {
    setSession(props.session);
  }, [props.session]);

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
          <ThunderboltOutlined /> {`Sesión ${props.idx + 1}` }
        </Typography.Paragraph>
        <Space
          style={{
            alignItems: "baseline",
            justifyContent: "flex-start",
            width: "100%"
          }}>
          <Button
            onClick={() =>
              openExercisesSetModal && openExercisesSetModal(session?.routines)}
            type="text"
            icon={<EditOutlined />}>
            Editar
          </Button>
          <Button type="dashed" icon={<UpOutlined />}></Button>
          <Button type="dashed" icon={<DownOutlined />}></Button>
          <Button
            type="dashed"
            onChange={onRemoveSession}
            icon={<DeleteOutlined />}>
          </Button>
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
