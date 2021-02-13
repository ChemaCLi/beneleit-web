/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from "react";
import { Breadcrumb, Button, Form } from "antd";
import { useParams } from 'react-router-dom'
import { Link } from "react-router-dom";
import { PanelLayout, Section, PlanBuilder } from "@/components/shared";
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
  }, []);

  // const storePlan = (plan: Plan) => {
  //   localStorage.setItem("plan", JSON.stringify(plan));
  // };

  // const getStoredPlan = () => {
  //   const planData = localStorage.getItem("plan");
  //   return planData ? JSON.parse(planData) as Plan : null;
  // };

  const loadPlanData = async () => {
    setLoading(true);
    // const storedPlan = getStoredPlan();
    const planData = await services.plans.getPlanData(params?.id);
    // planData && storePlan(planData);

    setPlan(planData as any);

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
              <PlanBuilder form={form} plan={plan} />
            </Section>
          </PanelLayout>);
        }}
      </PlanBuilderContext.Consumer>
    </PlanBuilderProvider>
  );
}
