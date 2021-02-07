/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect } from "react";
import { Form, Input } from "antd";
import { Plan } from "@/types";
import { PhaseInput } from "./phases-input";

export function PlanBuilder({ plan }: { plan?: Plan }) {
  const [form] = Form.useForm();

  useEffect(() => {
    form.setFieldsValue(plan);
  }, [plan]);

  if (!plan?.id) {
    return (
      <div>
        Agrega la información básica del plan para empezar a configurarlo
      </div>
    );
  }

  return (
    <>
    <Form form={form} layout="vertical">
      <Form.Item
        label="Título del plan"
        name="name">
        <Input placeholder="Ingresa un título..." />
      </Form.Item>
      <Form.Item
        label="Subtítulo"
        name="tinyDescription">
        <Input placeholder="Ingresa un subtítulo..." />
      </Form.Item>
      <Form.Item
        label="URL del cover"
        name="coverUrl">
        <Input placeholder="Ingresa la url de la foto del cover..." />
      </Form.Item>
      <Form.Item
        label="Descripción"
        name="description">
        <Input.TextArea
          placeholder="Ingresa la descripción..."
          rows={4} />
      </Form.Item>
      <Form.Item
        name="phases">
        <PhaseInput phases={plan?.phases} />
      </Form.Item>
    </Form>
    </>
  );
}
