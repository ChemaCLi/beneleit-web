import React from "react";
import { Form, Input, Typography } from "antd";
import { SessionsInput } from "./sessions-input";

export function PhaseItem() {

  const [form] = Form.useForm();

  return (
    <>
      <Form form={form} layout="vertical">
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
        <Typography.Title level={5}>
          Sesiones
        </Typography.Title>
        <Form.Item
          name="sessions">
          <SessionsInput />
        </Form.Item>
      </Form>
    </>
  );
}
