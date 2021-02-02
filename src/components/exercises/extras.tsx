import React, { useContext } from "react";
import { Button, Space } from "antd";
import { ExerciseModalContext } from "@/contexts";
import { Searchbar } from "@/components/shared";
import { debounce } from "lodash";

export function Extras({ onFilter }: { onFilter?: any }) {
  const { openModal } = useContext(ExerciseModalContext);

  const handleOnSearch = debounce((value: any) => {
    onFilter && onFilter(value);
  }, 500);

  return (
    <Space>
      <Button
        type="primary"
        onClick={() => openModal && openModal()}>
        Nuevo
      </Button>
      <Searchbar onChange={(e: any) => handleOnSearch(e.target.value)} />
    </Space>
  );
}
