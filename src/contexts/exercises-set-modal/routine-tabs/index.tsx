import React from "react";
import { Form} from "antd";
import { Exercise } from "@/types";
import { RoutinesInput } from "./routines-input";

export function RoutineTabs({ form, exercises }: { form: any, exercises: Exercise[]}) {
  return (
    <Form
      form={form}
      layout="vertical">
      <Form.Item name="routines">
        <RoutinesInput exercises={exercises} />
      </Form.Item>
    </Form>
  );
}


