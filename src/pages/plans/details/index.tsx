import React, { useEffect, useState } from "react";
import { Breadcrumb, Button, Form } from "antd";
import { useParams } from 'react-router-dom'
import { Link } from "react-router-dom";
import { PanelLayout, Section, PlanBuilder } from "@/components/shared";
import { ExercisesSetModalProvider} from "@/contexts";
import { PlanBuilderContext, PlanBuilderProvider } from "@/contexts/plan-builder";
import * as services from "@/services";
import { Plan } from "@/types";

export default function PlanDetailsPage() {
  const params = useParams() as any;
  const [plan, setPlan] =  useState<Plan | undefined>(undefined);
  const [loading, setLoading] = useState<boolean>(false);

  const [form] = Form.useForm();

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

  const onSave = (saveChanges?: (plan: Plan) => any) => {
    const updatedPlanData = form.getFieldsValue();
    updatedPlanData.id = plan?.id;

    saveChanges && saveChanges(updatedPlanData)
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
                <Breadcrumb.Item>{plan?.name}</Breadcrumb.Item>
              </Breadcrumb>
            }>
            <Section
              loading={loading}
              title="Plan"
              extra={<Button
                onClick={() => onSave(actions?.saveChanges)}
                type="primary">
                Guardar
              </Button>}>
              <ExercisesSetModalProvider>
                <PlanBuilder form={form} plan={plan} />
              </ExercisesSetModalProvider>
            </Section>
          </PanelLayout>);
        }}
      </PlanBuilderContext.Consumer>
    </PlanBuilderProvider>
  );
}
