import React from 'react'
import { PageContainer } from "@ant-design/pro-layout";
import { PlanBuilder, Section } from "@/components";
import { ExercisesSetModalProvider } from '@/contexts';

const PlanDetails: React.FC = () => {
  return (
    <PageContainer>
      <Section>
        <ExercisesSetModalProvider>
          <PlanBuilder planId={"a"} />
        </ExercisesSetModalProvider>
      </Section>
    </PageContainer>
  );
}

export default PlanDetails;
