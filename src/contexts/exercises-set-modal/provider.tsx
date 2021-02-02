import React, { useState } from "react";
import { message } from "antd";
import { ExercisesSetModalContext } from "./context";
import { ExerciseModal } from "./modal";
import { ExercisesSetModalProviderState } from "./types";
import * as services from "@/services";
import { Exercise } from "@/types";
import { useUpdateState } from "@/hooks";

export function ExercisesSetModalProvider({ children, onRefetch }: any) {
  const [state, setState] = useState<ExercisesSetModalProviderState>({
    isOpen: false,
    loading: false,
    fetching: false,
    data: undefined
  });

  const { updateState } = useUpdateState(setState);

  const openModal = async (exercise?: Partial<Exercise>) => {
    try {
      updateState({ fetching: true });
  
      let exerciseData = undefined;
  
      if (exercise) {
        // exerciseData = await services.exercises.getById(exercise?.id || "");
      }
  
      updateState({
        isOpen: true,
        fetching: false,
        data: exerciseData
      });
    } catch (e) {
      message.error("Error al cargar datos de la modal");
    }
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

  const onSave = async (exercise: Partial<Exercise>) => {
    const dismissLoading = message.loading("Guardando...");
    
    try {
      updateState({ loading: true });

      await services.exercises.upsert(exercise);
      closeModal && closeModal();
  
      updateState({ loading: false });
      message.success("Ejercicio guardado");

      onRefetch();
    } catch (e) {
      console.error(e);
      message.error("Ocurrió un error");
    } finally {
      dismissLoading();
    }
  };

  return (
    <ExercisesSetModalContext.Provider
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
      <ExerciseModal />
      {children}
    </ExercisesSetModalContext.Provider>
  );
}
