import React, { useContext, useEffect } from "react";
import { Modal, Form, Input } from "antd";
import { ExerciseModalContext } from "../../contexts";
import { Exercise } from "../../types";

export function ExerciseModal() {
  const {
    onCancel,
    isOpen,
    onSave,
    loading,
    data
  } = useContext(ExerciseModalContext);

  const [form] = Form.useForm();

  useEffect(() => {
    if (data) {
      form.setFieldsValue(data);
    }
  }, [data]);

  const handleOnOk = async () => {
    await form.validateFields();
    const values = form.getFieldsValue();
    data && Object.assign(values, data);
    onSave && await onSave(values as Exercise);
  };

  return (
    <Modal
      okButtonProps={{ loading }}
      okText={"Guardar"}
      cancelText={"Cancelar"}
      onOk={handleOnOk}
      onCancel={onCancel}
      visible={isOpen}>
      <Form form={form} layout="vertical">
        <Form.Item
          rules={[{ required: true }]}
          name="name"
          label="Nombre">
          <Input placeholder="Nombre del ejercicio" />
        </Form.Item>
        <Form.Item name="videoUrl" label="URL del video">
          <Input placeholder="URL del video" />
        </Form.Item>
        <Form.Item name="thumbnailUrl" label="URL del thumbnail">
          <Input placeholder="URL del thumbnail" />
        </Form.Item>
        <Form.Item name="description" label="Descripción">
          <Input.TextArea placeholder="Descripción" />
        </Form.Item>
      </Form>
    </Modal>
  );
}
