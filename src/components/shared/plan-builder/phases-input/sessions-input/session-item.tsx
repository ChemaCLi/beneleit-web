/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from "react";
import { Button, Card, Space, Typography } from "antd";
import { DownOutlined, EyeOutlined, ThunderboltOutlined, UpOutlined, DeleteOutlined } from "@ant-design/icons";
import { ExercisesSetModalContext, ExercisesSetModalProvider } from "@/contexts";
import { Routine, Session } from "@/types";

export function SessionItem(props: {
  session: Session,
  onChange: (session: Session) => any,
  idx: number,
  moveUp: any,
  moveDown: any,
  removeItem: any
}) {
  const [session, setSession] = useState<Session | undefined>(undefined);

  const onRoutinesModalSave = (routines: Routine[]) => {
    setSession(updatedSession => {
      const session = (updatedSession || {}) as Session;
      session.routines = routines;

      return session;
    });
  };

  useEffect(() => {
    setSession(props.session);
  }, [props.session]);

  const onEditSessionRoutines = (openModal?: (routines: Routine[]) => any) => {
    openModal && openModal(session?.routines || [])
  }

  return (
    <ExercisesSetModalProvider>
      <ExercisesSetModalContext.Consumer>
        {({ setSaveCallback, openModal }) => {
          // must set before render process finish
          setSaveCallback && setSaveCallback(onRoutinesModalSave);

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
                    onClick={() => onEditSessionRoutines(openModal)}
                    type="dashed"
                    icon={<EyeOutlined />}>
                  </Button>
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
                    type="dashed"
                    onClick={props.removeItem}
                    icon={<DeleteOutlined />}>
                  </Button>
                </Space>
              </Space>
              {session?.routines?.length ?
                <Typography.Text>
                  Has click en el botón <EyeOutlined /> para ver
                  las rutinas de la sesión
                </Typography.Text>
                : <Typography.Text type="secondary">
                  Esta sesión no tiene rutinas aún
                </Typography.Text>}
            </Card>
          );
        }}
      </ExercisesSetModalContext.Consumer>
    </ExercisesSetModalProvider>
  );
}
