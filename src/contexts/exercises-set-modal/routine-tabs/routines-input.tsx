import React from "react";
import { Form, Tabs } from "antd";
import { RoutineBuilderInput } from "../routine-builder-input";
import { Exercise } from "@/types";

export function RoutinesInput(props: { onChange?: any, value?: any, exercises: Exercise[] }) {  
  const [form] = Form.useForm();

  const onFormValuesChange = (changedValues: any, allValues: any) => {
    const routines = [];

    if (allValues.gymRoutine)
      routines.push(allValues.gymRoutine);

    if (allValues.functionalRoutine)
      routines.push(allValues.functionalRoutine);

    if (allValues.homeRoutine)
      routines.push(allValues.homeRoutine);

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
            <RoutineBuilderInput exercises={props.exercises} />
          </Form.Item>
        </Tabs.TabPane>
        <Tabs.TabPane tab="Rutina Funcional" key="FUNCTIONAL">
          <Form.Item name="functionalRoutine">
            <RoutineBuilderInput exercises={props.exercises} />
          </Form.Item>
        </Tabs.TabPane>
        <Tabs.TabPane tab="Rutina en Casa" key="HOME">
          <Form.Item name="homeRoutine">
            <RoutineBuilderInput exercises={props.exercises} />
          </Form.Item>
        </Tabs.TabPane>
      </Tabs>
    </Form>
  );
}
