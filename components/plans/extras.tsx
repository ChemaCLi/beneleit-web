import React from "react";
import { Button, Space, Select } from "antd";
import { Searchbar } from "@/components/shared";
import { debounce } from "lodash";

export function Extras({ onFilter }: { onFilter?: any }) {

  const handleOnSearch = debounce((value: any) => {
    onFilter && onFilter(value);
  }, 500);

  return (
    <Space style={{ overflow: "auto" }}>
      <Button
        type="primary"
        onClick={() => window.location.href = "/plans/new"}>
        Nuevo
      </Button>
      <Select placeholder="Nivel" style={{ width: "150px" }} />
      <Select placeholder="Tipo" style={{ width: "150px" }} />
      <Searchbar onChange={(e: any) => handleOnSearch(e.target.value)} />
    </Space>
  );
}
