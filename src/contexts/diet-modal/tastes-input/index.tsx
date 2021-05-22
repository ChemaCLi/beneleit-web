import React, { useState, useEffect } from "react";
import { Tabs } from "antd";
import { Taste } from "@/types";
import { TasteBuilder } from "./taste-builder";

interface TastesInputProps {
  onChange?: (tastes: Partial<Taste>[]) => any
  value?: Partial<Taste>[]
  defaultValue?: Partial<Taste>[]
}

export function TastesInput(props: TastesInputProps) {
  const [tastes, setTastes] = useState<Partial<Taste>[]>([{}, {}, {}]);

  useEffect(() => {
    setTastes(props.value || [])
  }, [props.value])

  function updateTaste(index: number, taste: Partial<Taste>) {
    console.log({ index, taste })
    setTastes(tastes => {
      const updatedTastes = Array.from(tastes);
      updatedTastes[index] = taste

      if (props.onChange) props.onChange(updatedTastes)

      return updatedTastes
    })
  }

  return (
    <Tabs tabPosition="top">
      <Tabs.TabPane tab="Muestra 1" key="taste-1">
        <TasteBuilder
          idx={0}
          taste={tastes[0]}
          onChange={updateTaste} />
      </Tabs.TabPane>
      <Tabs.TabPane tab="Muestra 2" key="taste-2">
        <TasteBuilder
          idx={1}
          taste={tastes[1]}
          onChange={updateTaste} />
      </Tabs.TabPane>
      <Tabs.TabPane tab="Muestra 3" key="taste-3">
        <TasteBuilder
          idx={2}
          taste={tastes[2]}
          onChange={updateTaste} />
      </Tabs.TabPane>
    </Tabs>
  );
}
