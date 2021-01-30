import React, { useEffect } from "react";
import { Breadcrumb, Button } from "antd";
import { PanelLayout, Section, PlanBuilder } from "@/components/shared";
import { ExercisesSetModalProvider} from "@/contexts";
import Link from 'next/link';
import { PlanBuilderProvider } from "@/contexts/plan-builder";

export default function NewPlanPage() {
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
            <Link href="/plans">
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
