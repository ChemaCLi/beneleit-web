import React, { useState } from "react";
import { ExerciseModalContext } from "./context";
import { ExerciseModal } from "./modal";
import { ExerciseModalProviderState } from "./types";

export function ExerciseModalProvider({ children }: any) {
  const [state, setState] = useState<ExerciseModalProviderState>({
    isOpen: false
  });

  const updateState = (values: any) => {
    setState(prevState => ({
      ...prevState,
      ...values
    }));
  };

  const openModal = () => {
    updateState({ isOpen: true });
  };

  const closeModal = () => {
    updateState({ isOpen: false });
  };

  const onCancel = () => {
    closeModal();
  };

  return (
    <ExerciseModalContext.Provider
      value={{
        isOpen: state.isOpen,
        openModal,
        onCancel,
        closeModal
      }}>
      <ExerciseModal />
      {children}
    </ExerciseModalContext.Provider>
  );
}
