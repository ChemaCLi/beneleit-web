import React, { useContext, useCallback } from "react";
import { BlockType, Exercise, ExerciseItem } from "@/types";
import { Button, Col, Form, Input, Row, Select } from "antd";
import { PlusOutlined } from '@ant-design/icons';
import { ExerciseModalContext } from "@/contexts";
import { unitTypes } from "@/utils/select-options";

export function ExerciseField({ exercises = [], onChange, value, type }: {
  onChange?: any,
  value?: ExerciseItem,
  exercises: Exercise[],
  type: BlockType
}) {
  const { openModal } = useContext(ExerciseModalContext);
  const [form] = Form.useForm();

  const exerciseOptions = exercises.map(
    useCallback(exercise => ({
      label: exercise?.name,
      value: exercise?.id
    } as { label: string, value: string }),
  [exercises]));

  return (
    <Form name="another-form" form={form}>
      <Row gutter={16} align="middle" style={{ width: "100%" }}>
        { type === "REST" ?
          <Col span={24}>
            <Form.Item
              style={{ margin: "0px" }}
              name="quantity"
              rules={[{ required: true }]}>
              <Input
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
              <Form.Item
                style={{ margin: "0px" }}
                name="repetitionsType"
                rules={[{ required: true }]}>
                <Select
                  allowClear
                  options={unitTypes}
                  placeholder="Tipo de repeticiones" />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item
                style={{ margin: "0px" }}
                name="quantity"
                rules={[{ required: true }]}>
                <Input type="number" placeholder="Cantidad" />
              </Form.Item>
            </Col>
          </>
        }
      </Row>
    </Form>
  )
}
