import React from "react";
import { Form} from "antd";
import { Exercise, GenderType } from "@/types";
import { RoutinesInput } from "./routines-input";

export function RoutineTabs({
  form,
  exercises,
  gender
}: { form: any, exercises: Exercise[], gender: GenderType}) {
  return (
    <Form
      form={form}
      layout="vertical">
      <Form.Item name="routines">
        <RoutinesInput gender={gender} exercises={exercises} />
      </Form.Item>
    </Form>
  );
}


