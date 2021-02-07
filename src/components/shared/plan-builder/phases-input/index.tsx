import React, { useEffect, useState } from "react";
import { Button, Card, Collapse } from "antd";
import { PlusCircleOutlined } from '@ant-design/icons';
import { Phase } from "@/types";
import * as uid from "uuid";
import { PhaseItem } from "./phase-item";
import styles from "../../../planbuilder.module.css";

export function PhaseInput(props: { phases?: Phase[] }) {
  const [phases, setPhases] = useState<Phase[]>([]);

  useEffect(() => {
    setPhases(props.phases ?? []);
  }, [props.phases]);

  const onAddPhase = () => {
    setPhases(phases => {
      phases.push({ id: uid.v4() })
      return (phases);
    });
  };

  return (
    <Card
        headStyle={{ backgroundColor: "#001529", color: "#fff" }}
        title="Configuración del plan">
        <Collapse accordion defaultActiveKey={["1"]}>
          {phases.map((phase, idx) => (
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
  );
}
