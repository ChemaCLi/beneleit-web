import React, { useContext, useEffect, useState } from "react";
import { Modal, Form, Divider } from "antd";
import { Exercise } from "@/types";
import { ExercisesSetModalContext } from "./context";
import { ExerciseField } from "./exercise-field";
import { ExerciseModalContext, ExerciseModalProvider } from "../exercise-modal";
import { useUpdateState } from "@/hooks";
import * as services from "@/services";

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

  const fetchExercises = () => {
    alert("Refetching...")
  };

  return (
    <ExerciseModalProvider onRefetch={fetchExercises}>
      <ExerciseModalContext.Consumer>
        {({ }) => {
          return (
            <Modal
              width={1000}
              title={"Set de ejercicios"}
              okButtonProps={{ loading }}
              okText={"Guardar"}
              cancelText={"Cancelar"}
              onOk={handleOnOk}
              onCancel={handleOnCancel}
              visible={isOpen}>
              <Form
                name="the-parent-form"
                form={form}
                layout="vertical">
                <Divider orientation="left">Hombre</Divider>
                  <ExerciseField type="GYM" exercises={state.exercises} />
                  <ExerciseField type="FUNCTIONAL" exercises={state.exercises} />
                  <ExerciseField type="HOME" exercises={state.exercises} />
                <Divider orientation="left">Mujer</Divider>
                  <ExerciseField type="GYM" exercises={state.exercises} />
                  <ExerciseField type="FUNCTIONAL" exercises={state.exercises} />
                  <ExerciseField type="HOME" exercises={state.exercises} />
              </Form>
            </Modal>
          );
      }}
      </ExerciseModalContext.Consumer>
    </ExerciseModalProvider>
  );
}
