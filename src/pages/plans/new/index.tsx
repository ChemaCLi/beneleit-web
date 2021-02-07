import React, { useEffect } from "react";
import { Breadcrumb, Button, Form } from "antd";
import { PanelLayout, Section, PlanBuilder } from "@/components/shared";
import { ExercisesSetModalProvider} from "@/contexts";
import { Link } from "react-router-dom";
import { PlanBuilderProvider } from "@/contexts/plan-builder";

export default function NewPlanPage() {
  useEffect(() => {
    // loadPlanData();
  }, []);

  // const loadPlanData = async () => {
  //   const data = await services.plans.getPlanData("SysqEasds5C6oTHEpjPw");
  //   console.log({ data });
  // };

  const [form] = Form.useForm();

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
          <Breadcrumb.Item>Nuevo</Breadcrumb.Item>
        </Breadcrumb>
      }>
      <Section
        title="Plan"
        extra={<Button type="primary">Guardar</Button>}>
        <ExercisesSetModalProvider>
          <PlanBuilderProvider>
            <PlanBuilder form={form} />
          </PlanBuilderProvider>
        </ExercisesSetModalProvider>
      </Section>
    </PanelLayout>
  );
}
