import React, { useEffect } from "react";
import { Breadcrumb, Button } from "antd";
import { PanelLayout, Section, PlanBuilder } from "@/components/shared";
import { ExercisesSetModalProvider} from "@/contexts";
import { Link } from "react-router-dom";
import { PlanBuilderProvider } from "@/contexts/plan-builder";
import { useParams } from 'react-router-dom'

export default function PlanDetailsPage() {
  const params = useParams() as any;

  console.log({
    id: params?.id
  });

  useEffect(() => {
    // loadPlanData();
  }, []);

  // const loadPlanData = async () => {
  //   const data = await services.plans.getPlanData("SysqEasds5C6oTHEpjPw");
  //   console.log({ data });
  // };

  return (
    <PanelLayout
      selectedKeys={["plans"]}
      breadcrumbs={
        <Breadcrumb style={{ margin: '16px 0' }}>
          <Breadcrumb.Item>
            <Link to="/plans">
              <a>Planes</a>
            </Link>
          </Breadcrumb.Item>
          <Breadcrumb.Item>Nuevo</Breadcrumb.Item>
        </Breadcrumb>
      }>
      <Section
        title="Plan"
        extra={<Button type="primary">Guardar</Button>}>
        <ExercisesSetModalProvider>
          <PlanBuilderProvider>
            <PlanBuilder planId={"a"} />
          </PlanBuilderProvider>
        </ExercisesSetModalProvider>
      </Section>
    </PanelLayout>
  );
}
