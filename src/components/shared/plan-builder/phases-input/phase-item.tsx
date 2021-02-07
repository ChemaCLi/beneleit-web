/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect } from "react";
import { Form, Input, Typography } from "antd";
import { SessionsInput } from "./sessions-input";
import { Phase } from "@/types";

export function PhaseItem({ onChange, phase }
  : { onChange?: (phase: Phase) => any, phase: Phase }) {

  const [form] = Form.useForm();

  useEffect(() => {
    form.setFieldsValue(phase);
  }, [])

  const onValuesChange = (changedValues: any = {}, values: any) => {
    const updatedPhase = Object.assign(phase, changedValues);
    onChange && onChange(updatedPhase as Phase)
  };

  return (
    <>
      <Form
        onValuesChange={onValuesChange}
        form={form}
        layout="vertical">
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
