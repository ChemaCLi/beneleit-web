/* eslint-disable react-hooks/exhaustive-deps */
import React, { useContext, useEffect, useState } from "react";
import { Modal, Form, message, Tabs } from "antd";
import { Exercise, Routine } from "@/types";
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
    femaleRoutines,
    maleRoutines
  } = useContext(ExercisesSetModalContext);

  const [femaleRoutinesForm] = Form.useForm();
  const [maleRoutinesForm] = Form.useForm();

  const [state, setState] = useState<{
    routines: Routine[],
    exercises: Exercise[],
    loading: boolean
  }>({
    routines: [],
    loading: false,
    exercises: []
  });

  const { updateState } = useUpdateState(setState);

  useEffect(() => {
    getExercises();
  }, []);

  useEffect(() => {
    if (femaleRoutines) {
      femaleRoutinesForm.setFieldsValue({ routines: femaleRoutines });
    }

    if (maleRoutines) {
      maleRoutinesForm.setFieldsValue({ routines: maleRoutines });
    }
  }, [femaleRoutines, maleRoutines]);

  const handleOnOk = async () => {
    try {
      await femaleRoutinesForm.validateFields();
      await maleRoutinesForm.validateFields();

      let fRoutines: Routine[] = femaleRoutinesForm.getFieldValue("routines") || femaleRoutines;
      let mRoutines: Routine[] = maleRoutinesForm.getFieldValue("routines") || maleRoutinesForm;

      const sessionRoutines = fRoutines.concat(mRoutines)

      onSave && onSave(sessionRoutines);
    } catch (e) {
      console.error(e);
    } finally {
      femaleRoutinesForm.resetFields();
      maleRoutinesForm.resetFields();
    }
  };

  const handleOnCancel = () => {
    femaleRoutinesForm.resetFields();
    maleRoutinesForm.resetFields();
    onCancel && onCancel();
  }

  const getExercises = async (filterString?: string) => {
    updateState({ loading: true });

    const exercises = await services.exercises.getAll(filterString);

    updateState({
      exercises,
      loading: false
    })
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
        title={"Configuración de las rutinas"}
        okText={"Guardar"}
        cancelText={"Cancelar"}
        onOk={handleOnOk}
        onCancel={handleOnCancel}
        visible={isOpen}>
        <Tabs tabPosition="left">
          <Tabs.TabPane tab="Hombre" key="MALE">
            <RoutineTabs
              gender="MALE"
              form={maleRoutinesForm}
              exercises={state.exercises} />
          </Tabs.TabPane>
          <Tabs.TabPane tab="Mujer" key="FEMALE">
            <RoutineTabs
              gender="FEMALE"
              form={femaleRoutinesForm}
              exercises={state.exercises} />
          </Tabs.TabPane>
        </Tabs>
      </Modal>
    </ExerciseModalProvider>
  );
}
