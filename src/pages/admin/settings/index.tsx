import React from "react";
import { Breadcrumb, List, Typography } from "antd";
import { PanelLayout, Section } from "@/components/shared";

export default function SettingsPage() {

  return (
    <PanelLayout
      selectedKeys={["admin", "settings"]}
      breadcrumbs={
        <Breadcrumb style={{ margin: '16px 0' }}>
          <Breadcrumb.Item>Configuraciones</Breadcrumb.Item>
        </Breadcrumb>
      }>
      <Section>
        <List>
          <List.Item className="hoverableListItem" style={{ padding: "10px" }}>
            <Typography.Title level={5}>
              Re-indexar buscador de ejercicios
            </Typography.Title>
          </List.Item>
        </List>
      </Section>
    </PanelLayout>
  );
}
