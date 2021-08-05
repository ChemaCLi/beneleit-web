import React, { useState, useEffect } from "react";
import { Breadcrumb, Table, Space, Button, message, Modal } from "antd";
import { PanelLayout, Section } from "@/components/shared";
import { User } from "@/types";
import { useUpdateState } from "@/hooks";
import * as services from "@/services";
import { WarningOutlined } from "@ant-design/icons";

export default function UsersPage() {
  const [state, setState] = useState<{
    users: User[],
    loading: boolean
  }>({
    users: [],
    loading: false
  });

  const { updateState } = useUpdateState(setState);

  useEffect(() => {
    getUsers();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const getUsers = async (filterString?: string) => {
    updateState({ loading: true });

    const users = await services.users.getAll(filterString);

    updateState({
      users,
      loading: false
    });
  };

  const resetPassword = async (email: string) => {
    const dismissLoader = message.loading("Restableciendo...");

    try {
      await services.users.resetPassword(email);
      message.success("Se ha enviado correo para restablecer contraseña 👍")
    } catch (error) {
      console.error(error);
      message.error("Ocurrió un error.");
    } finally {
      dismissLoader();
    }
  };

  const onResetPassword = async (email: string) => {
    Modal.confirm({
      icon: <WarningOutlined />,
      title: "Restablecer contraseña",
      content: "Se enviará un correo con un link para restablecer la contraseña\
        ¿Deseas enviarlo?",
      okText: "Enviar correo",
      cancelText: "Cancelar",
      onOk: () => resetPassword(email)
    });
  };

  return (
    <PanelLayout
      selectedKeys={["admin", "users"]}
      breadcrumbs={
        <Breadcrumb style={{ margin: '16px 0' }}>
          <Breadcrumb.Item>Usuarios</Breadcrumb.Item>
        </Breadcrumb>
      }>
      <Section>
        <Table
          rowKey={exercise => exercise.id}
          dataSource={state.users}
          loading={state.loading}>
          <Table.Column
            dataIndex="displayName"
            title="Nombre completo" />
          <Table.Column
            dataIndex="email"
            title="E-mail" />
          <Table.Column
            dataIndex="email"
            title="Opciones"
            render={(email) => {
              return (
              <Space size="middle">
                <Button
                  type="dashed"
                  onClick={() => onResetPassword(email)}>
                  Restablecer contraseña
                </Button>
              </Space>);
            }} />
        </Table>
      </Section>
    </PanelLayout>
  );
}
