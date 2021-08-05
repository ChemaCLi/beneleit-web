import React from "react";
import { Breadcrumb } from "antd";
import { PanelLayout, Section } from "@/components/shared";

export default function SettingsPage() {

  return (
    <PanelLayout
      selectedKeys={["admin", "settings"]}
      breadcrumbs={
        <Breadcrumb style={{ margin: '16px 0' }}>
          <Breadcrumb.Item>Configuración</Breadcrumb.Item>
        </Breadcrumb>
      }>
      <Section>
      </Section>
    </PanelLayout>
  );
}
