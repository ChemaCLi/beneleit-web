import React, { useState } from "react";
import { message } from "antd";
import { DietModalContext } from "./context";
import { DietModal } from "./modal";
import { ExerciseModalProviderState } from "./types";
import * as services from "@/services";
import { Diet } from "@/types";
import { useUpdateState } from "@/hooks";

export function DietModalProvider({ children, onRefetch }: any) {
  const [state, setState] = useState<ExerciseModalProviderState>({
    isOpen: false,
    loading: false,
    fetching: false,
    data: undefined
  });

  const { updateState } = useUpdateState(setState);

  const openModal = async (diet?: Partial<Diet>) => {
    updateState({ fetching: true });

    let dietData = undefined;

    if (diet)
      dietData = await services.diets.getById(diet?.id || "");

    updateState({
      isOpen: true,
      fetching: false,
      data: dietData
    });
  };

  const closeModal = () => {
    updateState({
      isOpen: false,
      data: undefined,
      fetching: false,
      loading: false
    });
  };

  const onCancel = () => {
    closeModal();
  };

  const onSave = async (diet: Partial<Diet>) => {
    const dismissLoading = message.loading("Guardando...");
    
    try {
      updateState({ loading: true });

      await services.diets.upsert(diet);
      closeModal && closeModal();
  
      updateState({ loading: false });
      message.success("Dieta guardada 👍");

      onRefetch();
    } catch (e) {
      console.error(e);
      message.error("Ocurrió un error");
    } finally {
      dismissLoading();
    }
  };

  return (
    <DietModalContext.Provider
      value={{
        isOpen: state.isOpen,
        openModal,
        onCancel,
        closeModal,
        onSave,
        loading: state.loading,
        fetching: state.fetching,
        data: state.data
      }}>
      <DietModal />
      {children}
    </DietModalContext.Provider>
  );
}
