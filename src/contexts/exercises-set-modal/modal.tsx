import React, { useContext, useEffect, useState } from "react";
import { Modal, Form, message, Tabs } from "antd";
import { Exercise } from "@/types";
import { ExercisesSetModalContext } from "./context";
import { ExerciseModalProvider } from "../exercise-modal";
import { useUpdateState } from "@/hooks";
import * as services from "@/services";
import { RoutineTabs } from "./routine-tabs";

export function ExerciseModal() {
  const {
    onCancel,
    isOpen,
    onSave,
    loading,
    routines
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
    if (routines) {
      form.setFieldsValue(routines);
    }
  }, [routines]);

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
  
      if (routines)
        values = Object.assign(routines, values);
  
      onSave && await onSave();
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
        <Tabs tabPosition="left">
          <Tabs.TabPane tab="Hombre" key="MALE">
            <RoutineTabs form={form} exercises={state.exercises} />
          </Tabs.TabPane>
          <Tabs.TabPane tab="Mujer" key="FEMALE">
            <RoutineTabs form={form} exercises={state.exercises} />
          </Tabs.TabPane>
        </Tabs>
      </Modal>
    </ExerciseModalProvider>
  );
}
