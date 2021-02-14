/* eslint-disable react-hooks/exhaustive-deps */
import React, { useContext, useCallback, useState, useEffect } from "react";
import { BlockType, Exercise, ExerciseItem } from "@/types";
import { Button, Col, Form, Input, Row, Select } from "antd";
import { PlusOutlined } from '@ant-design/icons';
import { ExerciseModalContext } from "@/contexts";
import { unitTypes } from "@/utils/select-options";

export function ExerciseField({ exercises = [], onChange, value, type }: {
  onChange?: (item: ExerciseItem) => any,
  value?: ExerciseItem,
  exercises: Exercise[],
  type?: BlockType
}) {
  const { openModal } = useContext(ExerciseModalContext);
  const [form] = Form.useForm();

  const [exerciseItem, setExerciseItem] = useState<ExerciseItem | undefined>(undefined);

  useEffect(() => {
    setExerciseItem(value);
  }, [value]);

  useEffect(() => {
    form.setFieldsValue({
      ...value,
      exercise: value?.exerciseRef?.id
    });
  }, []);

  const exerciseOptions = exercises.map(
    useCallback(exercise => ({
      label: exercise?.name,
      value: exercise?.id
    } as { label: string, value: string }),
  []));

  const onFormFieldsBlur =  async () => {
    const values = form.getFieldsValue();

    const updatedItem = {
      ...exerciseItem,
      ...values,
      exerciseRef: { id: values?.exercise || "" }
    };

    delete updatedItem.exercise;

    setExerciseItem(updatedItem);
    onChange && onChange(updatedItem);
  };

  return (
    <Form
      name="another-form"
      form={form}>
      <Row gutter={16} align="middle" style={{ width: "100%" }}>
        { type === "REST" ?
          <Col span={24}>
            <Form.Item
              initialValue={0}
              style={{ margin: "0px" }}
              name="units"
              rules={[{ required: true }]}>
              <Input
                onBlur={onFormFieldsBlur}
                addonAfter={"segundos"}
                type="number"
                placeholder="Cantidad en segundos" />
            </Form.Item>
          </Col>
          :
          <>
            <Col span={12}>
              <Form.Item
                style={{ margin: "0px" }}
                name="exercise"
                rules={[{ required: true }]}>
                <Select
                  onBlur={onFormFieldsBlur}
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
            <Col span={8}>
              <Form.Item
                initialValue="REPETITIONS"
                style={{ margin: "0px" }}
                name="unitsType"
                rules={[{ required: true }]}>
                <Select
                  onBlur={onFormFieldsBlur}
                  allowClear
                  options={unitTypes}
                  placeholder="Tipo de repeticiones" />
              </Form.Item>
            </Col>
            <Col span={4}>
              <Form.Item
                initialValue={0}
                style={{ margin: "0px" }}
                name="units"
                rules={[{ required: true }]}>
                <Input
                  min={0}
                  onBlur={onFormFieldsBlur}
                  type="number"
                  placeholder="Cantidad" />
              </Form.Item>
            </Col>
          </>
        }
      </Row>
    </Form>
  )
}
