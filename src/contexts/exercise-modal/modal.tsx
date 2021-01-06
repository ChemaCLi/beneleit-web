import React, { useContext, useState } from "react";
import { Modal, Form, Input, message } from "antd";
import { ExerciseModalContext } from "../../contexts";
import * as services from "../../services";

export function ExerciseModal() {
  const { onCancel, isOpen, closeModal } = useContext(ExerciseModalContext);

  const [state, setState] = useState<{ loading: boolean }>({
    loading: false
  });

  const [form] = Form.useForm();

  const onSave = async () => {
    await form.validateFields();
    const dismissLoading = message.loading("Guardando...");
    
    try {
      setState({ loading: true });

      await services.exercises.create();
      closeModal && closeModal();
  
      setState({ loading: false });
      message.success("Ejercicio guardado");
    } catch (e) {
      console.error(e);
      message.error("Ocurrió un error");
    } finally {
      dismissLoading();
    }
  };

  return (
    <Modal
      okText={"Guardar"}
      cancelText={"Cancelar"}
      confirmLoading={state.loading}
      onOk={onSave}
      onCancel={onCancel}
      visible={isOpen}>
      <Form form={form} layout="vertical">
        <Form.Item label="Nombre">
          <Input placeholder="Nombre del ejercicio" />
        </Form.Item>
        <Form.Item label="URL del video">
          <Input placeholder="URL del video" />
        </Form.Item>
        <Form.Item label="URL del thumbnail">
          <Input placeholder="URL del thumbnail" />
        </Form.Item>
        <Form.Item label="Descripción">
          <Input.TextArea placeholder="Descripción" />
        </Form.Item>
      </Form>
    </Modal>
  );
}
