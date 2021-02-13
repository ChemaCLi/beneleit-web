/* eslint-disable react-hooks/exhaustive-deps */
import React, { useContext, useEffect } from "react";
import { Modal, Form, Input, Select } from "antd";
import { ExerciseModalContext } from "@/contexts";
import { Exercise } from "@/types";
import { routineTypes } from "@/utils/select-options";
import ReactPlayer from "react-player";
import { Visibility } from "@/components/shared/visibility";
import { genders } from "@/utils/select-options";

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
    try {
      await form.validateFields();
      let values = form.getFieldsValue();
  
      if (data)
        values = Object.assign(data, values);
  
      onSave && await onSave(values as Exercise);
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
      title={data ? "Editar ejercicio" : "Agregar ejercicio"}
      okButtonProps={{ loading }}
      okText={"Guardar"}
      cancelText={"Cancelar"}
      onOk={handleOnOk}
      onCancel={handleOnCancel}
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
        <Visibility visible={!!data?.videoUrl}>
          <Form.Item>
            <ReactPlayer
              controls
              width="400px"
              height="200px"
              style={{ margin: "auto" }}
              url={data?.videoUrl} />
          </Form.Item>
        </Visibility>
        <Form.Item name="thumbnailUrl" label="URL del thumbnail">
          <Input placeholder="URL del thumbnail" />
        </Form.Item>
        <Form.Item name="type" label="Tipo">
          <Select options={routineTypes} />
        </Form.Item>
        <Form.Item name="gender" label="Género objetivo">
          <Select options={genders} />
        </Form.Item>
        <Form.Item name="description" label="Descripción">
          <Input.TextArea placeholder="Descripción" />
        </Form.Item>
      </Form>
    </Modal>
  );
}
