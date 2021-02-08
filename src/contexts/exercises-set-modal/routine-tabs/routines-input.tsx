import React from "react";
import { Form, Tabs } from "antd";
import { RoutineBuilderInput } from "../routine-builder-input";
import { Exercise } from "@/types";

export function RoutinesInput(props: { onChange?: any, value?: any, exercises: Exercise[] }) {  
  const [form] = Form.useForm();

  console.log({ routines: props.value })

  const onFormValuesChange = (changedValues: any, allValues: any) => {
    console.log(allValues)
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
