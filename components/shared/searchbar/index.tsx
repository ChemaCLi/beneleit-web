import React from "react";
import { Input } from "antd";
import { SearchOutlined } from "@ant-design/icons";

export function Searchbar({
  onChange,
  ...props
}: { onChange?: any }) {
  return (
    <Input
      style={{minWidth: "500px"}}
      prefix={<SearchOutlined />}
      onChange={onChange}
      placeholder="Buscar"
      {...props} />
  );
}
