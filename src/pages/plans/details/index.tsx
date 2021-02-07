import React, { useEffect, useState } from "react";
import { Breadcrumb, Button } from "antd";
import { PanelLayout, Section, PlanBuilder } from "@/components/shared";
import { ExercisesSetModalProvider} from "@/contexts";
import { Link } from "react-router-dom";
import { PlanBuilderProvider } from "@/contexts/plan-builder";
import { useParams } from 'react-router-dom'
import * as services from "@/services";
import { Plan } from "@/types";

export default function PlanDetailsPage() {
  const params = useParams() as any;
  const [plan, setPlan] =  useState<Plan | undefined>(undefined);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    loadPlanData();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadPlanData = async () => {
    setLoading(true);
    const planData = await services.plans.getPlanData(params?.id);
    setPlan(planData);
    setLoading(false);
   };

  return (
    <PanelLayout
      selectedKeys={["plans"]}
      breadcrumbs={
        <Breadcrumb style={{ margin: '16px 0' }}>
          <Breadcrumb.Item>
            <Link to="/plans">
              Planes
            </Link>
          </Breadcrumb.Item>
          <Breadcrumb.Item>{plan?.name}</Breadcrumb.Item>
        </Breadcrumb>
      }>
      <Section
        loading={loading}
        title="Plan"
        extra={<Button type="primary">Guardar</Button>}>
        <ExercisesSetModalProvider>
          <PlanBuilderProvider>
            <PlanBuilder plan={plan} />
          </PlanBuilderProvider>
        </ExercisesSetModalProvider>
      </Section>
    </PanelLayout>
  );
}
