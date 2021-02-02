import React from "react";
import { List } from "antd";
import { Card } from "antd";
import { Plan } from "@/types";

const { Meta } = Card;

export function ListItem({ plan, onClick }: { plan: Plan, onClick?: any }) {
  return(
    <List.Item>
      <Card
        onClick={() => onClick && onClick({ id: plan.id })}
        hoverable
        cover={
          <div
            style={{
              backgroundImage: `url(${plan.coverUrl})`,
              backgroundRepeat: "no-repeat",
              backgroundSize: "cover",
              width: "100%",
              height: "150px"
            }}></div>}
            >
        <Meta
          title={plan.name}
          description={plan.description} />
      </Card>
    </List.Item>
  );
}
