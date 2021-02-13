import React, { useEffect, useState } from "react";
import { Breadcrumb, Button, Form } from "antd";
import { PanelLayout, Section, PlanBuilder } from "@/components/shared";
import { ExercisesSetModalProvider} from "@/contexts";
import { Link, useHistory } from "react-router-dom";
import { PlanBuilderContext, PlanBuilderProvider } from "@/contexts/plan-builder";
import { Plan } from "@/types";

export default function NewPlanPage() {
  const [plan, setPlan] =  useState<Plan | undefined>(undefined);
  const history = useHistory();

  useEffect(() => {
    // loadPlanData();
  }, []);

  // const loadPlanData = async () => {
  //   const data = await services.plans.getPlanData("SysqEasds5C6oTHEpjPw");
  //   console.log({ data });
  // };

  const [form] = Form.useForm();

  const onSave = async (saveChanges?: (plan: Plan) => any) => {
    const updatedPlanData = form.getFieldsValue();

    if (saveChanges) {
      const plan: Plan | undefined = await saveChanges(updatedPlanData);
      // console.log(plan)

      if (plan?.id) {
        history.push(`/plans/${plan.id}`)
      }
    }
  };

  return (
    <PlanBuilderProvider>
      <PlanBuilderContext.Consumer>
        {({ actions }) => {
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
                extra={<Button
                  onClick={() => onSave(actions?.saveChanges)}
                  type="primary">Guardar</Button>}>
                <ExercisesSetModalProvider>
                    <PlanBuilder form={form} />
                </ExercisesSetModalProvider>
              </Section>
            </PanelLayout>

          );
        }}
      </PlanBuilderContext.Consumer>
    </PlanBuilderProvider>
  );
}
