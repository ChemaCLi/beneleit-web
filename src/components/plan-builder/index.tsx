import React from "react";
import { Card, Typography } from "antd";

export function PlanBuilder({ planId }: { planId?: string }) {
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
      Agrega rutinas y así
    </Card>
  );
}
