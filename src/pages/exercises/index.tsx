import React, { useState, useEffect } from "react";
import { Breadcrumb, Table, Tag, Space, Button, message, Modal } from "antd";
import { PanelLayout, Section, TableToolbar } from "@/components/shared";
import { Exercise } from "@/types";
import { useUpdateState } from "@/hooks";
import * as services from "@/services";
import { ExerciseModalProvider, ExerciseModalContext } from "@/contexts";
import { genders, getReadableValue, routineTypes } from '@/utils';
import { DeleteOutlined, EyeOutlined, WarningOutlined } from "@ant-design/icons";

export default function ExercisesPage() {
  const [state, setState] = useState<{
    exercises: Exercise[],
    loading: boolean
  }>({
    exercises: [],
    loading: false
  });

  const { updateState } = useUpdateState(setState);

  useEffect(() => {
    getExercises();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const getExercises = async (filterString?: string) => {
    updateState({ loading: true });

    const exercises = await services.exercises.getAll(filterString);

    updateState({
      exercises,
      loading: false
    });
  };

  const onFilter = (filterString?: string) => {
    getExercises(filterString);
  };


  const deleteExercise = async (id: string) => {
    const dismissLoader = message.loading("Eliminando ejercicio...");

    try {
      await services.exercises.remove(id);
      message.success("El ejercicio ha sido eliminado 👍")
    } catch (error) {
      console.error(error);
    } finally {
      await getExercises();
      dismissLoader();
    }
  };

  const onDeleteExercise = async (id: string) => {
    Modal.confirm({
      icon: <WarningOutlined />,
      title: "Eliminad ejercicio",
      content: "¿Deseas eliminar el ejercicio seleccionado?",
      okText: "Eliminar ejercicio",
      cancelText: "Cancelar",
      onOk: () => deleteExercise(id)
    });
  };

  return (
    <PanelLayout
      selectedKeys={["exercises"]}
      breadcrumbs={
        <Breadcrumb style={{ margin: '16px 0' }}>
          <Breadcrumb.Item>Ejercicios</Breadcrumb.Item>
        </Breadcrumb>
      }>
      <ExerciseModalProvider onRefetch={getExercises}>
        <ExerciseModalContext.Consumer>
          {({ openModal }) => (
            <Section extra={<TableToolbar onAdd={openModal} onFilter={onFilter} />}>
              <Table
                rowKey={exercise => exercise.id}
                dataSource={state.exercises}
                loading={state.loading}>
                <Table.Column
                  dataIndex="name"
                  title="Nombre"
                  render={name => <div dangerouslySetInnerHTML={{ __html: name}} />} />
                <Table.Column
                  dataIndex="type"
                  title="Tipo"
                  render={(value) =>
                    <Tag
                      color={routineTypes.find(type => type.value === value)?.color}>
                      {getReadableValue(routineTypes, value)}
                    </Tag>
                } />
                <Table.Column
                  dataIndex="gender"
                  title="Género objetivo"
                  render={(gender) =>
                    <Tag
                      color={genders.find(type => type.value === gender)?.color}>
                      {getReadableValue(genders, gender)}
                    </Tag>
                } />
                <Table.Column
                  dataIndex="description"
                  title="Descripción" />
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
                        onClick={() => onDeleteExercise(id)}>
                      </Button>
                    </Space>);
                  }} />
              </Table>
            </Section>
          )}
        </ExerciseModalContext.Consumer>
      </ExerciseModalProvider>
    </PanelLayout>
  );
}
