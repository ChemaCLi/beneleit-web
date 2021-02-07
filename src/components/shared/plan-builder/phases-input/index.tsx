import React, { useEffect, useState } from "react";
import { Button, Card, Collapse, Space } from "antd";
import { PlusCircleOutlined } from '@ant-design/icons';
import * as uid from "uuid";
import { Phase } from "@/types";
import { PhaseItem } from "./phase-item";
import styles from "../../../planbuilder.module.css";
import { PhasesInputProps } from "./types";
import { CompositeField } from "../../composite-field";

export function PhasesInput(props: PhasesInputProps) {
  const [phases, setPhases] = useState<Phase[]>([]);

  useEffect(() => {
    setPhases(props.value ?? []);
  }, [props.value]);

  const onAddPhase = () => {
    setPhases(phases => {
      const updatedPhases = Array.from(phases);
      updatedPhases.push({ id: uid.v4() })

      return updatedPhases;
    });
  };

  const onChange = (updatedPhases: Phase[]) => {
    console.log("phases...", updatedPhases);
    props.onChange && props.onChange(updatedPhases);
  };

  return (
    <Card
      headStyle={{ backgroundColor: "#001529", color: "#fff" }}
      title="Configuración del plan">
      <CompositeField
        value={props.value}
        isAddDisabled={true}
        onChange={onChange}>
        {({ items, addNew, removeItem, replaceItemAtIndex }: any) => {
          return (
            <div style={{ width: "100%" }}>
              <Collapse accordion defaultActiveKey={["1"]}>
                {items.map((phase: Phase, idx: number) => (
                  <Collapse.Panel
                    key={phase.id}
                    className={styles.phaseContainer}
                    header={`Fase ${idx + 1}`}>
                    <PhaseItem
                      phase={phase}
                      onChange={(phase: Phase) =>
                        replaceItemAtIndex(idx, phase)} />
                  </Collapse.Panel>
                ))}
              </Collapse>
              <Button
                onClick={() => addNew({ id: uid.v4() })}
                style={{ width: "100%", marginTop: "20px" }}
                icon={<PlusCircleOutlined />}
                type="ghost">
                Agregar fase
              </Button>
            </div>
          );
        }}
      </CompositeField>
    </Card>
  );
}
