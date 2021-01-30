
import React from "react";
import { Breadcrumb, Button, Form, Input } from "antd";
import { PanelLayout, Section, PlanBuilder } from "@/components/shared";
import { ExercisesSetModalProvider} from "@/contexts";
import Link from 'next/link';

export default function ExercisesPage() {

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
    </PanelLayout>
  );
}
