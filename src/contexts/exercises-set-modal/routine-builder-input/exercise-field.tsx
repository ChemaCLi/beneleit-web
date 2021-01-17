import React, { useContext, useCallback } from "react";
import { Exercise, ExerciseItem, RoutineType } from "@/types";
import { Button, Col, Form, Row, Select } from "antd";
import { getReadableValue, routineTypes } from "@/utils";
import { PlusOutlined } from '@ant-design/icons';
import { ExerciseModalContext } from "@/contexts";

export function ExerciseField({ type, exercises = [], onChange, value }: {
  onChange?: any,
  value?: ExerciseItem,
  type: RoutineType,
  exercises: Exercise[]
}) {
  const { openModal } = useContext(ExerciseModalContext);
  const [form] = Form.useForm();
  console.log({ value, exercises });

  const exerciseOptions = exercises.map(
    useCallback(exercise => ({
      label: exercise?.name,
      value: exercise?.id
    } as { label: string, value: string }),
  [exercises]));

  console.log({ exerciseOptions })


  return (
    <Form name="another-form" form={form}>
      <Row gutter={16} align="middle">
        <Col span={3}>
          {getReadableValue(routineTypes, type)}
        </Col>
        <Col span={10}>
          <Form.Item name="exercise" rules={[{ required: true }]}>
            <Select
              showSearch
              allowClear
              optionFilterProp="label"
              options={exerciseOptions}
              placeholder="Ejercicio"
              dropdownRender={menu => (
                <>
                  {menu}
                  <div style={{ width: "100%", textAlign: "center" }}>
                    <Button
                      onClick={() => openModal && openModal()}
                      style={{ margin: "5px", marginTop: "20px", width: "90%" }}
                      icon={<PlusOutlined />}
                      type="primary">
                      Agregar nuevo ejercicio
                    </Button>
                  </div>
                </>
              )} />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item name="repetitionsType" rules={[{ required: true }]}>
            <Select
              allowClear
              options={[]}
              placeholder="Tipo de repeticiones" />
          </Form.Item>
        </Col>
        <Col span={5}>
          <Form.Item name="quantity" rules={[{ required: true }]}>
            <Select allowClear options={[]} placeholder="Cantidad" />
          </Form.Item>
        </Col>
      </Row>
    </Form>
  )
}
