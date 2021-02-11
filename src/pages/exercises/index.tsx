import React, { useState, useEffect } from "react";
import { Breadcrumb, Table, Tag, Space, Button } from "antd";
import { PanelLayout, Section } from "@/components/shared";
import { Extras } from "@/components/exercises";
import { Exercise } from "@/types";
import { useUpdateState } from "@/hooks";
import * as services from "@/services";
import { ExerciseModalProvider, ExerciseModalContext } from "@/contexts";
import { genders, getReadableValue, routineTypes } from '@/utils';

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
            <Section extra={<Extras onFilter={onFilter} />}>
              <Table
                rowKey={exercise => exercise.id}
                dataSource={state.exercises}
                loading={state.loading}>
                <Table.Column
                  dataIndex="name"
                  title="Nombre" />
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
                        type="link"
                        onClick={() => openModal && openModal({ id }) }>
                        Editar
                      </Button>
                      <Button
                        type="link"
                        style={{ color: "#b00" }}
                        onClick={() => openModal && openModal({ id }) }>
                        Eliminar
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
