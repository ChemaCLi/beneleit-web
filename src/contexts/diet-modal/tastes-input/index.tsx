import React, { useState } from "react";
import { Tabs } from "antd";
import { Taste } from "@/types";
import { TasteBuilder } from "./taste-builder";

export function TastesInput() {
  const [tastes, setTastes] = useState<Partial<Taste>[]>([{}, {}, {}]);

  function updateTaste(index: number, taste: Partial<Taste>) {
    setTastes(tastes => {
      const updatedTastes = Array.from(tastes);
      updatedTastes[index] = taste
      return updatedTastes
    })
  }

  return (
    <Tabs tabPosition="top">
      <Tabs.TabPane tab="Muestra 1" key="taste-1">
        <TasteBuilder taste={tastes[0]} onChange={updateTaste} />
      </Tabs.TabPane>
      <Tabs.TabPane tab="Muestra 2" key="taste-2">
        <TasteBuilder taste={tastes[0]} onChange={updateTaste} />
      </Tabs.TabPane>
      <Tabs.TabPane tab="Muestra 3" key="taste-3">
        <TasteBuilder taste={tastes[0]} onChange={updateTaste} />
      </Tabs.TabPane>
    </Tabs>
  );
}
