import React, { useState, useEffect } from "react";
import { Breadcrumb, Table, Space, Button, message, Modal } from "antd";
import { PanelLayout, Section } from "@/components/shared";
import { Extras } from "@/components/exercises";
import { Diet } from "@/types";
import { useUpdateState } from "@/hooks";
import * as services from "@/services";
import { DietModalContext, DietModalProvider } from "@/contexts";
import { DeleteOutlined, EyeOutlined, WarningOutlined } from "@ant-design/icons";

export default function DietsPage() {
  const [state, setState] = useState<{
    diets: Diet[],
    loading: boolean
  }>({
    diets: [],
    loading: false
  });

  const { updateState } = useUpdateState(setState);

  useEffect(() => {
    getDiets();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const getDiets = async (filterString?: string) => {
    updateState({ loading: true });

    const diets = await services.diets.getAll(filterString);

    updateState({
      diets,
      loading: false
    });
  };

  const onFilter = (filterString?: string) => {
    getDiets(filterString);
  };


  const deleteDiet = async (id: string) => {
    const dismissLoader = message.loading("Eliminando dieta...");

    try {
      await services.diets.remove(id);
      message.success("La dieta ha sido eliminada 👍")
    } catch (error) {
      console.error(error);
    } finally {
      await getDiets();
      dismissLoader();
    }
  };

  const onDeleteDiet = async (id: string) => {
    Modal.confirm({
      icon: <WarningOutlined />,
      title: "Eliminar dieta",
      content: "¿Deseas eliminar la dieta seleccionada?",
      okText: "Eliminar dieta",
      cancelText: "Cancelar",
      onOk: () => deleteDiet(id)
    });
  };

  return (
    <PanelLayout
      selectedKeys={["diets"]}
      breadcrumbs={
        <Breadcrumb style={{ margin: '16px 0' }}>
          <Breadcrumb.Item>Dietas</Breadcrumb.Item>
        </Breadcrumb>
      }>
      <DietModalProvider onRefetch={getDiets}>
        <DietModalContext.Consumer>
          {({ openModal }) => (
            <Section extra={<Extras onFilter={onFilter} />}>
              <Table
                rowKey={diet => diet.id}
                dataSource={state.diets}
                loading={state.loading}>
                <Table.Column
                  dataIndex="kcal"
                  title="Calorías"
                  render={(value) => <span>{value} kcals</span>
                } />
                <Table.Column
                  dataIndex="id"
                  title="Opciones"
                  render={(id) => {
                    return (
                    <Space size="middle">
                      <Button
                        icon={<EyeOutlined />}
                        type="dashed"
                        onClick={() => openModal && openModal({ id }) }>
                      </Button>
                      <Button
                        icon={<DeleteOutlined />}
                        type="dashed"
                        onClick={() => onDeleteDiet(id)}>
                      </Button>
                    </Space>);
                  }} />
              </Table>
            </Section>
          )}
        </DietModalContext.Consumer>
      </DietModalProvider>
    </PanelLayout>
  );
}
