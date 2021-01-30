import React from "react";
import { Form, Tabs} from "antd";
import  { RoutineBuilderInput } from "../routine-builder-input";
import { Exercise } from "@/types";

export function RoutineTabs({
  form,
  exercises
}: { form: any, exercises: Exercise[] }) {
  return (
    <Tabs tabPosition="top">
      <Tabs.TabPane tab="Rutina para Gym" key="GYM">
        <Form
          name="the-parent-form"
          form={form}
          layout="vertical">
          <Form.Item>
            <RoutineBuilderInput exercises={exercises} />
          </Form.Item>
        </Form>
      </Tabs.TabPane>
      <Tabs.TabPane tab="Rutina Funcional" key="FUNCTIONAL">
        <Form
          name="the-parent-form"
          form={form}
          layout="vertical">
          <Form.Item>
            <RoutineBuilderInput exercises={exercises} />
          </Form.Item>
        </Form>
      </Tabs.TabPane>
      <Tabs.TabPane tab="Rutina en Casa" key="HOME">
        <Form
          name="the-parent-form"
          form={form}
          layout="vertical">
          <Form.Item>
            <RoutineBuilderInput exercises={exercises} />
          </Form.Item>
        </Form>
      </Tabs.TabPane>
    </Tabs>
  );
}
