import React from 'react'
import { Table } from 'antd'
import { PageContainer } from '@ant-design/pro-layout'
import { Extras } from "./components"
import { Section } from "../../../components"
import { ExerciseModalProvider } from "../../../contexts";

const TableList: React.FC = () => {
  return (
    <ExerciseModalProvider>
      <PageContainer>
        <Section extra={<Extras />}>
          <Table>
            <Table.Column title="Nombre" />
            <Table.Column title="Tipo" />
            <Table.Column title="Opciones" />
          </Table>
        </Section>
      </PageContainer>
    </ExerciseModalProvider>
  )
}

export default TableList
