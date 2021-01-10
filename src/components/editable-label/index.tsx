import React, { useState, useEffect, useRef } from "react";
import { Typography, Input } from "antd";

export function EditableLabel({ defaultValue, onChange, level = 1 }: any) {
  const [state, setState] = useState<any>({
    editable: false
  });

  const inputRef = useRef(null);

  useEffect(() => {
    if (state.editable)
      (inputRef.current as any)?.focus();
  }, [state.editable])

  const toggleEditable = async () => {
    setState((prevState: any) => ({
        ...prevState,
        editable: !prevState.editable
    }));
  };

  if (!state.editable) {
    return (
      <div onClick={toggleEditable} style={{ width: "100%", margin: "0px", padding: "0px" }}>
        <Typography.Title level={level}>
          {defaultValue}
        </Typography.Title>
      </div>
    );
  }

  return (
    <Input
      ref={inputRef}
      onChange={onChange}
      onBlur={toggleEditable}
      defaultValue={defaultValue} />
  );
}
