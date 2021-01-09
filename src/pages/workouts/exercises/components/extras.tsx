import React, { useContext } from "react";
import { Button } from "antd";
import { ExerciseModalContext } from "../../../../contexts";

export function Extras() {
  const { openModal } = useContext(ExerciseModalContext);

  return (
    <div>
      <Button
        type="primary"
        onClick={() => openModal && openModal()}>
        Nuevo
      </Button>
    </div>
  );
}
