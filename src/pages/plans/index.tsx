
import React, { useState, useEffect } from "react";
import { Breadcrumb, List } from "antd";
import { useHistory } from "react-router-dom";
import { PanelLayout, Section } from "@/components/shared";
import { Extras, ListItem } from "@/components/plans";
import { grid } from "@/components/plans/grid";
import { Plan } from "@/types";
import { useUpdateState } from "@/hooks";
import * as services from "@/services";
import { ExerciseModalProvider } from "@/contexts";

export default function PlansPage() {
  const [state, setState] = useState<{
    plans: Plan[],
    loading: boolean
  }>({
    plans: [],
    loading: false
  });

  const { updateState } = useUpdateState(setState);
  const history = useHistory();

  useEffect(() => {
    getPlans();
  // eslint-disable-next-line react-hooks/exhaustive-deps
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

  const onClickItem = ({ id }: { id: string }) => {
    history.push(`/plans/${id}`);
  };

  return (
    <PanelLayout
      selectedKeys={["plans"]}
      breadcrumbs={
        <Breadcrumb style={{ margin: '16px 0' }}>
          <Breadcrumb.Item>Planes</Breadcrumb.Item>
        </Breadcrumb>
      }>
      <ExerciseModalProvider onRefetch={getPlans}>
        <Section extra={<Extras onFilter={onFilter} />}>
          <List
            loading={state.loading}
            loadMore={<div style={{ margin: "auto" }}>Load more</div>}
            grid={grid}
            dataSource={state.plans}
            renderItem={(plan) =>
              <ListItem
                onClick={onClickItem}
                plan={plan} />} />
        </Section>
      </ExerciseModalProvider>
    </PanelLayout>
  );
}
