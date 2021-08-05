import React from "react";
import { Breadcrumb, List, Typography, Modal } from "antd";
import { PanelLayout, Section } from "@/components/shared";
import { exercises } from "@/services";
import { WarningOutlined } from "@ant-design/icons";

export default function SettingsPage() {
  const onReindexSearch = async () => {
    Modal.confirm({
      icon: <WarningOutlined />,
      title: "Re-indexar ejercicios",
      content: "Esta operación tiene un costo por cada registro actualizado. \
        No abuses de esta opción y evita costos elevados.",
      okText: "Re-indexar",
      cancelText: "Cancelar",
      onOk: async () => await exercises.reindexSearch()
    });
  }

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
          <List.Item
            className="hoverableListItem"
            style={{ padding: "10px" }}
            onClick={onReindexSearch}>
            <Typography.Title level={5}>
              Re-indexar buscador de ejercicios
            </Typography.Title>
          </List.Item>
        </List>
      </Section>
    </PanelLayout>
  );
}
