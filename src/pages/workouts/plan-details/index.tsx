import React, { useEffect, useState } from 'react'
import { List } from "antd";
import { PageContainer } from "@ant-design/pro-layout";
import { PlanBuilder, Section } from "@/components";

const PlanDetails: React.FC = () => {
  return (
    <PageContainer>
      <Section>
        <PlanBuilder planId={"a"} />
      </Section>
    </PageContainer>
  );
}

export default PlanDetails;
