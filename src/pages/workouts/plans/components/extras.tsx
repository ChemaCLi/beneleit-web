import React, { useContext } from "react";
import { Button, Space, Select } from "antd";
import { ExerciseModalContext } from "@/contexts";
import { Searchbar } from "@/components";
import { debounce } from "lodash";

export function Extras({ onFilter }: { onFilter?: any }) {
  const { openModal } = useContext(ExerciseModalContext);

  const handleOnSearch = debounce((value: any) => {
    onFilter && onFilter(value);
  }, 500);

  return (
    <Space style={{ overflow: "auto" }}>
      <Button
        type="primary"
        onClick={() => openModal && openModal()}>
        Nuevo
      </Button>
      <Select placeholder="Nivel" style={{ width: "150px" }} />
      <Select placeholder="Tipo" style={{ width: "150px" }} />
      <Searchbar onChange={(e: any) => handleOnSearch(e.target.value)} />
    </Space>
  );
}
