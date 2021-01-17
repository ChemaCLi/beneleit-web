import React, { useContext, useState } from "react";
import { Card, Input, Typography, Form, Button, List, Space, Collapse } from "antd";
import { PlusCircleOutlined, ThunderboltOutlined, UpOutlined, DownOutlined } from '@ant-design/icons';
import { Session } from "@/types";
import { ExercisesSetModalContext } from "@/contexts";
import styles from "./index.less";

export function PlanBuilder({ planId }: { planId?: string }) {
  const [state, setState] = useState<{ sessions: Session[] }>({
    sessions: []
  });

  const {
    openModal: openExercisesModal
  } = useContext(ExercisesSetModalContext);

  if (!planId) {
    return (
      <div>
        Agrega la información básica del plan para empezar a configurarlo
      </div>
    );
  }

  return (
    <Card
      headStyle={{ backgroundColor: "#001529", color: "#fff" }}
      title="Configuración del plan">
      <Collapse defaultActiveKey={["1"]}>

        <Collapse.Panel
          key={"1"}
          className={styles.phaseContainer}
          header={"Fase 1"}>
          <Form layout="vertical">
            <Form.Item
              label="Título de la fase"
              name="name">
              <Input placeholder="Ingresa un título de la fase..." />
            </Form.Item>
            <Form.Item
              label="Subtítulo"
              name="tinyDescription">
              <Input placeholder="Ingresa un subtítulo..." />
            </Form.Item>
            <Form.Item
              label="Descripción"
              name="description">
              <Input.TextArea
                placeholder="Ingresa la descripción de la fase..."
                rows={4} />
            </Form.Item>
          </Form>
          <Typography.Title level={5}>
            Sesiones
          </Typography.Title>
          <List
            locale={{ emptyText: "Esta fase no tiene sesiones" }}
            dataSource={state.sessions}
            renderItem={(session, idx) =>
              <Card
                style={{
                  margin: "10pt",
                  borderColor: "#aaa",
                  borderLeft: "5px solid #3199A5"
                }}>
                <Space
                  style={{ alignItems: "baseline", justifyContent: "space-between", width: "100%" }}
                  direction="horizontal">
                  <Typography.Paragraph>
                    <ThunderboltOutlined /> {`Sesión ${idx + 1}` }
                  </Typography.Paragraph>
                  <Space>
                    <Button
                      type="text"
                      icon={<PlusCircleOutlined />}>
                      Calentamiento
                    </Button>
                    <Button
                      onClick={() => openExercisesModal && openExercisesModal()}
                      type="text"
                      icon={<PlusCircleOutlined />}>
                      Set de ejercicio
                    </Button>
                    <Button type="text" icon={<PlusCircleOutlined />}>
                      Descanso
                    </Button>
                    <Button type="dashed" icon={<UpOutlined />}></Button>
                    <Button type="dashed" icon={<DownOutlined />}></Button>
                  </Space>
                </Space>
                <List
                  locale={{ emptyText: "Esta sesión no tiene ejercicios" }} />
              </Card>
            } />
            <Button
            onClick={() => setState(s => {
                s.sessions.push({ id: "" })
                return ({ sessions: s.sessions });
              }
            )}
            style={{ width: "100%" }}
            icon={<PlusCircleOutlined />}
            type="ghost">
            Agregar sesión
          </Button>
        </Collapse.Panel>


      </Collapse>
    </Card>
  );
}
