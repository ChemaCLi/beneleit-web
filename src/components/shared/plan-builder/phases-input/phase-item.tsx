import React, { useState } from "react";
import { Button, Form, Input, List, Typography } from "antd";
import { PlusCircleOutlined } from "@ant-design/icons";
import { Session } from "@/types";
import { SessionItem } from "./session-item";

export function PhaseItem() {
  const [state, setState] = useState<{
    sessions: Session[]
  }>({
    sessions: []
  })

  const onAddSession = () => {
    setState(s => {
      s.sessions.push({ id: `mock-id-session-${state.sessions.length.toString()}` })
      return ({
        ...s,
        sessions: s.sessions
      });
    });
  };

  const [form2] = Form.useForm();

  return (
    <>
      <Form name="form2" form={form2} layout="vertical">
        <Form.Item
          label="Título de la fase"
          name="name">
          <Input placeholder="Ingresa un título de la fase..." />
        </Form.Item>
        <Form.Item
          label="Subtítulo"
          name="tinyDescription">
          <Input placeholder="Ingresa un subtítulo..." />
        </Form.Item>
        <Form.Item
          label="Descripción"
          name="description">
          <Input.TextArea
            placeholder="Ingresa la descripción de la fase..."
            rows={4} />
        </Form.Item>
      </Form>
      <Typography.Title level={5}>
        Sesiones
      </Typography.Title>
      <List
        locale={{ emptyText: "Esta fase no tiene sesiones" }}
        dataSource={state.sessions}
        renderItem={(session, idx) => <SessionItem idx={idx} />} />
        <Button
          onClick={onAddSession}
          style={{ width: "100%" }}
          icon={<PlusCircleOutlined />}
          type="ghost">
          Agregar sesión
        </Button>
    </>
  );
}
