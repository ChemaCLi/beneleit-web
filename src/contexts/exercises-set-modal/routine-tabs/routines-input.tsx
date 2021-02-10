/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect } from "react";
import { Form, Tabs } from "antd";
import * as uid from "uuid";
import { RoutineBuilderInput } from "../routine-builder-input";
import { Exercise, GenderType, Routine } from "@/types";

export function RoutinesInput(props: {
  onChange?: any,
  value?: Routine[],
  exercises: Exercise[],
  gender: GenderType
}) {  
  const [form] = Form.useForm();

  useEffect(() => {
    console.log("performing the effect of the male routine input");
    const gymRoutine = props.value?.find(routine => routine?.type === "GYM")
      || { id: uid.v4(), type: "GYM", gender: props.gender };
    const functionalRoutine = props.value?.find(routine => routine?.type === "FUNCTIONAL")
      || { id: uid.v4(), type: "FUNCTIONAL", gender: props.gender };
    const homeRoutine = props.value?.find(routine => routine?.type === "HOME")
      || { id: uid.v4(), type: "HOME", gender: props.gender };

    form.setFieldsValue({
      gymRoutine,
      functionalRoutine,
      homeRoutine
    });
  }, [props.value]);

  const onFormValuesChange = (_: any, allValues: any) => {
    let routines: Routine[] = [];

    if (allValues.gymRoutine)
      routines.push(allValues.gymRoutine);

    if (allValues.functionalRoutine)
      routines.push(allValues.functionalRoutine);

    if (allValues.homeRoutine)
      routines.push(allValues.homeRoutine);

    routines = routines.map(routine => {
      routine.gender = props.gender;
      return routine;
    });

    console.log("routines-input => ", allValues);
    props.onChange && props.onChange(routines);
  };

  return (
    <Form
      form={form}
      onValuesChange={onFormValuesChange}
      layout="vertical">
      <Tabs tabPosition="top">
        <Tabs.TabPane tab="Rutina para Gym" key="GYM">
          <Form.Item name="gymRoutine">
            <RoutineBuilderInput
              exercises={props.exercises}
              routineType="GYM" />
          </Form.Item>
        </Tabs.TabPane>
        <Tabs.TabPane tab="Rutina Funcional" key="FUNCTIONAL">
          <Form.Item name="functionalRoutine">
            <RoutineBuilderInput
              exercises={props.exercises}
              routineType="FUNCTIONAL" />
          </Form.Item>
        </Tabs.TabPane>
        <Tabs.TabPane tab="Rutina en Casa" key="HOME">
          <Form.Item name="homeRoutine">
            <RoutineBuilderInput
              exercises={props.exercises}
              routineType="HOME" />
          </Form.Item>
        </Tabs.TabPane>
      </Tabs>
    </Form>
  );
}
