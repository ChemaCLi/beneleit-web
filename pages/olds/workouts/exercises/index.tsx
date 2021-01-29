import React, { useEffect, useState } from 'react'
import { Space, Table, Tag } from 'antd'
import { PageContainer } from '@ant-design/pro-layout'
import { Extras } from "./components"
import { Section } from "@/components/shared"
import { ExerciseModalContext, ExerciseModalProvider } from "@/contexts";
import * as services from "@/services";
import { Exercise } from '@/types'
import { useUpdateState } from '@/hooks'
import { genders, getReadableValue, routineTypes } from '@/utils'

const TableList: React.FC = () => {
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
  }, []);

  const getExercises = async (filterString?: string) => {
    updateState({ loading: true });

    const exercises = await services.exercises.getAll(filterString);

    updateState({
      exercises,
      loading: false
    })
  };

  const onFilter = (filterString?: string) => {
    getExercises(filterString);
  };

  return (
    <ExerciseModalProvider onRefetch={getExercises}>
      <ExerciseModalContext.Consumer>
        {({ openModal }) => (
          <PageContainer>
            <Section extra={<Extras onFilter={onFilter} />}>
              <Table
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
                      <a onClick={() => openModal && openModal({ id }) }>
                        Editar
                      </a>
                      <a
                        style={{ color: "#b00" }}
                        onClick={() => openModal && openModal({ id }) }>
                        Eliminar
                      </a>
                    </Space>);
                  }} />
              </Table>
            </Section>
          </PageContainer>
        )}
      </ExerciseModalContext.Consumer>
    </ExerciseModalProvider>
  )
}

export default TableList
