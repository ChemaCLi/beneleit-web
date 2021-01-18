import React, { useContext, useEffect, useState } from "react";
import { Modal, Form, message, Tabs} from "antd";
import { Exercise } from "@/types";
import { ExercisesSetModalContext } from "./context";
import { ExerciseModalProvider } from "../exercise-modal";
import { useUpdateState } from "@/hooks";
import * as services from "@/services";
import  { RoutineBuilderInput } from "./routine-builder-input";

export function ExerciseModal() {
  const {
    onCancel,
    isOpen,
    onSave,
    loading,
    data
  } = useContext(ExercisesSetModalContext);

  const [form] = Form.useForm();

  const [state, setState] = useState<{
    exercises: Exercise[],
    loading: boolean
  }>({
    exercises: [],
    loading: false
  });

  const { updateState } = useUpdateState(setState);

  useEffect(() => {
    getExercises();
  }, []);

  useEffect(() => {
    if (data) {
      form.setFieldsValue(data);
    }
  }, [data]);

  const getExercises = async (filterString?: string) => {
    updateState({ loading: true });

    const exercises = await services.exercises.getAll(filterString);

    updateState({
      exercises,
      loading: false
    })
  }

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

  const onRefetch = () => {
    const dismissLoader = message
      .loading("Actualizando lista de ejercicios...");
    getExercises();

    dismissLoader();
  };

  return (
    <ExerciseModalProvider onRefetch={onRefetch}>
      <Modal
        width={1000}
        title={"Set de ejercicios"}
        okButtonProps={{ loading }}
        okText={"Guardar"}
        cancelText={"Cancelar"}
        onOk={handleOnOk}
        onCancel={handleOnCancel}
        visible={isOpen}>
          <Tabs tabPosition="top">
            <Tabs.TabPane tab="Rutina para Gym" key="GYM">
              <Form
                name="the-parent-form"
                form={form}
                layout="vertical">
                <Form.Item>
                  <RoutineBuilderInput exercises={state.exercises} />
                </Form.Item>
              </Form>
            </Tabs.TabPane>
            <Tabs.TabPane tab="Rutina Funcional" key="FUNCTIONAL">
              <Form
                name="the-parent-form"
                form={form}
                layout="vertical">
                <Form.Item>
                  <RoutineBuilderInput exercises={state.exercises} />
                </Form.Item>
              </Form>
            </Tabs.TabPane>
            <Tabs.TabPane tab="Rutina en Casa" key="HOME">
              <Form
                name="the-parent-form"
                form={form}
                layout="vertical">
                <Form.Item>
                  <RoutineBuilderInput exercises={state.exercises} />
                </Form.Item>
              </Form>
            </Tabs.TabPane>
          </Tabs>
      </Modal>
    </ExerciseModalProvider>
  );
}
