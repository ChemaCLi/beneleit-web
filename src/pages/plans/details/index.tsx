/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from "react";
import { Breadcrumb, Button, Form } from "antd";
import { SaveOutlined, DeleteOutlined } from "@ant-design/icons";
import { useParams } from 'react-router-dom'
import { Link } from "react-router-dom";
import { PanelLayout, Section, PlanBuilder, Visibility } from "@/components/shared";
import { PlanBuilderContext, PlanBuilderProvider } from "@/contexts/plan-builder";
import * as services from "@/services";
import { Plan } from "@/types";

export default function PlanDetailsPage() {
  const params = useParams() as any;
  const [plan, setPlan] =  useState<Plan | undefined>(undefined);
  const [loading, setLoading] = useState<boolean>(false);
  const [busy, setBusy] = useState<boolean>(false);

  const [form] = Form.useForm();

  useEffect(() => {
    loadPlanData();
  }, []);

  const loadPlanData = async () => {
    setLoading(true);

    try {
      const planData = await services.plans.getPlanData(params?.id);
      setPlan(planData as any);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const onSave = async (saveChanges?: (plan: Plan) => any) => {
    setBusy(true);

    try {
      const updatedPlanData = form.getFieldsValue();
      updatedPlanData.id = plan?.id;
  
      saveChanges && await saveChanges(updatedPlanData)
    } catch(error) {
      console.error(error);
    } finally {
      setBusy(false);
    }    
  };

  const onDelete = async (deletePlan?: (id: string) => Promise<any>) => {
    deletePlan && await deletePlan(plan?.id || "");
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
              title="Detalles del plan"
              extra={
                <Visibility visible={!!plan?.id}>
                  <Button
                    loading={busy}
                    style={{ marginRight: "12px" }}
                    icon={<SaveOutlined />}
                    onClick={() => onSave(actions?.saveChanges)}
                    type="primary">
                    Guardar cambios
                  </Button>
                  <Button
                    disabled={busy}
                    icon={<DeleteOutlined />}
                    onClick={() => onDelete(actions?.deletePlan)}
                    color="red">
                    Eliminar
                  </Button>
                </Visibility>}>
              <PlanBuilder form={form} plan={plan} />
              <div style={{ width: "100%", textAlign: "right" }}>
                <Visibility visible={!!plan?.id}>
                  <Button
                    loading={busy}
                    style={{ marginRight: "12px" }}
                    icon={<SaveOutlined />}
                    onClick={() => onSave(actions?.saveChanges)}
                    type="primary">
                    Guardar cambios
                  </Button>
                  <Button
                    disabled={busy}
                    icon={<DeleteOutlined />}
                    onClick={() => onDelete(actions?.deletePlan)}
                    color="red">
                    Eliminar
                  </Button>
                </Visibility>
              </div>
            </Section>
          </PanelLayout>);
        }}
      </PlanBuilderContext.Consumer>
    </PlanBuilderProvider>
  );
}
