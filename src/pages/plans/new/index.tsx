import React, { useState } from "react";
import { Breadcrumb, Button, Form } from "antd";
import { PanelLayout, Section, PlanBuilder } from "@/components/shared";
import { ExercisesSetModalProvider} from "@/contexts";
import { Link, useHistory } from "react-router-dom";
import { PlanBuilderContext, PlanBuilderProvider } from "@/contexts/plan-builder";
import { Plan } from "@/types";
import { SaveOutlined } from "@ant-design/icons";

export default function NewPlanPage() {
  const [loading, setLoading] = useState<boolean>(false);

  const history = useHistory();
  const [form] = Form.useForm();

  const onSave = async (saveChanges?: (plan: Plan) => any) => {
    setLoading(true);
    try {
      const updatedPlanData = form.getFieldsValue();

      if (saveChanges) {
        const plan: Plan | undefined = await saveChanges(updatedPlanData);
  
        if (plan?.id) {
          history.push(`/plans/${plan.id}`)
        }
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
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
                title="Crear nuevo plan"
                extra={<Button
                  disabled={loading}
                  icon={<SaveOutlined />}
                  onClick={() => onSave(actions?.saveChanges)}
                  type="primary">Guardar nuevo plan</Button>}>
                <ExercisesSetModalProvider>
                  <PlanBuilder form={form} />
                </ExercisesSetModalProvider>
                <div
                  style={{ width: "100%", textAlign: "right" }}>
                  <Button
                    disabled={loading}
                    icon={<SaveOutlined />}
                    onClick={() => onSave(actions?.saveChanges)}
                    type="primary">
                    Guardar nuevo plan
                  </Button>
                </div>
              </Section>
            </PanelLayout>

          );
        }}
      </PlanBuilderContext.Consumer>
    </PlanBuilderProvider>
  );
}
