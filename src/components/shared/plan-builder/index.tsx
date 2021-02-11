import React, { useState } from "react";
import { Card, Button, Collapse, Form, Input } from "antd";
import { PlusCircleOutlined } from '@ant-design/icons';
import { Phase, Session } from "@/types";
import styles from "../../planbuilder.module.css";
import { PhaseItem } from "./phase-item";

export function PlanBuilder({ planId }: { planId?: string }) {
  const [state, setState] = useState<{
    sessions: Session[],
    phases: Phase[]
  }>({
    sessions: [],
    phases: []
  });

  if (!planId) {
    return (
      <div>
        Agrega la información básica del plan para empezar a configurarlo
      </div>
    );
  }

  const onAddPhase = () => {
    setState(s => {
      s.phases.push({ id: `mock-id-phase-${state.phases.length.toString()}` })
      return ({
        ...s,
        phases: s.phases
      });
    });
  };

  return (
    <>
    <Form layout="vertical">
      <Form.Item
        label="Título del plan"
        name="name">
        <Input placeholder="Ingresa un título..." />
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
          placeholder="Ingresa la descripción..."
          rows={4} />
      </Form.Item>
    </Form>
      <Card
        headStyle={{ backgroundColor: "#001529", color: "#fff" }}
        title="Configuración del plan">
        <Collapse accordion defaultActiveKey={["1"]}>
          {state.phases.map((phase, idx) => (
            <Collapse.Panel
              key={phase.id}
              className={styles.phaseContainer}
              header={`Fase ${idx + 1}`}>
              <PhaseItem />
            </Collapse.Panel>
          ))}
        </Collapse>
        <Button
          onClick={onAddPhase}
          style={{ width: "100%", marginTop: "20px" }}
          icon={<PlusCircleOutlined />}
          type="ghost">
          Agregar fase
        </Button>
      </Card>
    </>
  );
}
