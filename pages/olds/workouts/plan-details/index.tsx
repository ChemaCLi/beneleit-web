import React from 'react'
import { PageContainer } from "@ant-design/pro-layout";
import { PlanBuilder, Section } from "@/components/shared";
import { ExercisesSetModalProvider } from '@/contexts';
import { Button, Form, Input } from 'antd';

const PlanDetails: React.FC = () => {
  return (
    <PageContainer>
      <Section
        title="Plan"
        extra={<Button type="primary">Guardar</Button>}>
        <ExercisesSetModalProvider>
          <Form layout="vertical">
            <Form.Item
              label="Título del plan"
              name="name">
              <Input placeholder="Ingresa un título..." />
            </Form.Item>
            <Form.Item
              label="Subtítulo"
              name="tinyDescription">
              <Input placeholder="Ingresa un subtítulo..." />
            </Form.Item>
            <Form.Item
              label="Descripción"
              name="description">
              <Input.TextArea
                placeholder="Ingresa la descripción..."
                rows={4} />
            </Form.Item>
          </Form>
          <PlanBuilder planId={"a"} />
        </ExercisesSetModalProvider>
      </Section>
    </PageContainer>
  );
}

export default PlanDetails;
