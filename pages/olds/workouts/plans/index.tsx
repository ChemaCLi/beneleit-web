import React, { useEffect, useState } from 'react'
import { Space, Table, Tag, List } from "antd";
import { PageContainer } from "@ant-design/pro-layout";
import { Extras } from "../../../../components/plans";
import { Section } from "@/components/shared";
import { ExerciseModalContext, ExerciseModalProvider } from "@/contexts";
import * as services from "@/services";
import { Plan } from '@/types';
import { useUpdateState } from '@/hooks';
import { getReadableValue, routineTypes } from '@/utils';
import { ListItem } from "../../../../components/plans/list-item";
import { grid } from "../../../../components/plans/grid";

const PlansList: React.FC = () => {
  const [state, setState] = useState<{
    plans: Plan[],
    loading: boolean
  }>({
    plans: [],
    loading: false
  });

  const { updateState } = useUpdateState(setState);

  useEffect(() => {
    getPlans();
  }, []);

  const getPlans = async (filterString?: string) => {
    updateState({ loading: true });

    const plans = await services.plans.getAll(filterString);

    updateState({
      plans,
      loading: false
    })
  };

  const onFilter = (filterString?: string) => {
    getPlans(filterString);
  };

  return (
    <ExerciseModalProvider onRefetch={getPlans}>
      <ExerciseModalContext.Consumer>
        {({ openModal }) => (
          <PageContainer>
            <Section extra={<Extras onFilter={onFilter} />}>
              <List
                loading={state.loading}
                loadMore={<div style={{ margin: "auto" }}>Load more</div>}
                grid={grid}
                dataSource={state.plans}
                renderItem={(plan) => <ListItem plan={plan} />} />
            </Section>
          </PageContainer>
        )}
      </ExerciseModalContext.Consumer>
    </ExerciseModalProvider>
  )
}

export default PlansList;
