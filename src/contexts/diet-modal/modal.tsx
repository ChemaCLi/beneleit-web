/* eslint-disable react-hooks/exhaustive-deps */
import React, { useContext, useEffect } from "react";
import { Modal, Form, Input } from "antd";
import { DietModalContext } from "@/contexts";
import { Diet } from "@/types";
import { TastesInput } from "./tastes-input";

export function DietModal() {
  const {
    onCancel,
    isOpen,
    onSave,
    loading,
    data
  } = useContext(DietModalContext);

  const [form] = Form.useForm();

  useEffect(() => {
    if (data) {
      form.setFieldsValue({
        ...data,
      });
    }
  }, [data]);

  const handleOnOk = async () => {
    try {
      await form.validateFields();
      let values = form.getFieldsValue();

      console.log({ onChangeValues: values })
  
      if (data)
        values = Object.assign(data, values);
  
      onSave && await onSave(values as Diet);
    } catch (e) {
      console.error(e);
    } finally {
      form.resetFields();
    }
  };

  const handleOnCancel = () => {
    form.resetFields();
    onCancel && onCancel();
  }

  return (
    <Modal
      title={data ? "Editar dieta" : "Agregar dieta"}
      okButtonProps={{ loading }}
      okText={"Guardar"}
      cancelText={"Cancelar"}
      onOk={handleOnOk}
      onCancel={handleOnCancel}
      visible={isOpen}>
      <Form form={form} layout="vertical">
        <Form.Item
          rules={[{ required: true }]}
          name="kcal"
          label="Calorías">
          <Input placeholder="Calorías" />
        </Form.Item>
        <Form.Item
          rules={[{ required: true }]}
          name="tastes"
          label="Muestras">
          <TastesInput />
        </Form.Item>
      </Form>
    </Modal>
  );
}
