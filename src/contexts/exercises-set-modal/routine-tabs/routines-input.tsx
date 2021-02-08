import React from "react";
import { Form, Tabs } from "antd";
import { RoutineBuilderInput } from "../routine-builder-input";
import { Exercise, GenderType, Routine } from "@/types";

export function RoutinesInput(props: { onChange?: any, value?: any, exercises: Exercise[], gender: GenderType }) {  
  const [form] = Form.useForm();

  const onFormValuesChange = (changedValues: any, allValues: any) => {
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

    props.onChange && props.onChange(routines);
    // console.log(routines);
  };

  return (
    <Form
      form={form}
      onValuesChange={onFormValuesChange}
      layout="vertical">
      <Tabs tabPosition="top">
        <Tabs.TabPane tab="Rutina para Gym" key="GYM">
          <Form.Item name="gymRoutine">
            <RoutineBuilderInput exercises={props.exercises} routineType="GYM" />
          </Form.Item>
        </Tabs.TabPane>
        <Tabs.TabPane tab="Rutina Funcional" key="FUNCTIONAL">
          <Form.Item name="functionalRoutine">
            <RoutineBuilderInput exercises={props.exercises} routineType="FUNCTIONAL" />
          </Form.Item>
        </Tabs.TabPane>
        <Tabs.TabPane tab="Rutina en Casa" key="HOME">
          <Form.Item name="homeRoutine">
            <RoutineBuilderInput exercises={props.exercises} routineType="HOME" />
          </Form.Item>
        </Tabs.TabPane>
      </Tabs>
    </Form>
  );
}
