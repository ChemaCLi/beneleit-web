import React from "react";
import { Button, Space, Select } from "antd";
import { Searchbar } from "@/components/shared";
import { debounce } from "lodash";
import { Link } from "react-router-dom";

export function Extras({ onFilter }: { onFilter?: any }) {

  const handleOnSearch = debounce((value: any) => {
    onFilter && onFilter(value);
  }, 500);

  return (
    <Space style={{ overflow: "auto" }}>
      <Link to="/plans/09">
        <a>
          <Button type="primary">
            Nuevo
          </Button>
        </a>
      </Link>
      <Select placeholder="Nivel" style={{ width: "150px" }} />
      <Select placeholder="Tipo" style={{ width: "150px" }} />
      <Searchbar onChange={(e: any) => handleOnSearch(e.target.value)} />
    </Space>
  );
}
