import React from "react";
import { Button, Space } from "antd";
import { Searchbar } from "@/components/shared";
import { debounce } from "lodash";

export function TableToolbar({ onFilter, onAdd }: { onFilter?: any, onAdd?: any }) {

  const handleOnSearch = debounce((value: any) => {
    onFilter && onFilter(value);
  }, 500);

  return (
    <Space>
      <Button
        type="primary"
        onClick={() => onAdd && onAdd()}>
        Nuevo
      </Button>
      <Searchbar onChange={(e: any) => handleOnSearch(e.target.value)} />
    </Space>
  );
}
