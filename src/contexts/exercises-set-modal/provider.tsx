import React, { useState } from "react";
import { message } from "antd";
import { ExercisesSetModalContext } from "./context";
import { ExerciseModal } from "./modal";
import { ExercisesSetModalProviderState } from "./types";
import { Routine } from "@/types";
import { useUpdateState } from "@/hooks";

export function ExercisesSetModalProvider({ children, onRefetch }: any) {
  const [state, setState] = useState<ExercisesSetModalProviderState>({
    isOpen: false,
    loading: false,
    fetching: false,
    routines: []
  });

  const { updateState } = useUpdateState(setState);

  let saveCallback: (args: Routine[]) => any | undefined | null;

  const setSaveCallback = (callback: (args: Routine[]) => any) => {
    saveCallback = callback;
  };

  const openModal = async (routines?: Routine[]) => {
    try {
      updateState({ fetching: true });
  
      updateState({
        isOpen: true,
        fetching: false,
        routines,
      });
    } catch (e) {
      message.error("Error al cargar datos de la modal");
    }
  };

  const closeModal = () => {
    updateState({
      isOpen: false,
      routines: undefined,
      fetching: false,
      loading: false
    });
  };

  const onCancel = () => {
    closeModal();
  };

  const onSave = () => {    
    try {
      updateState({ loading: true });

      closeModal && closeModal();
  
      updateState({ loading: false });
      saveCallback && saveCallback(state.routines || []);

      message.info("Configuración actualizada. No olvides guardar los cambios.");
      onRefetch && onRefetch();
    } catch (e) {
      console.error(e);
      message.error("Ocurrió un error");
    } finally {
      return state.routines || []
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
        routines: state.routines,
        setSaveCallback
      }}>
      <ExerciseModal />
      {children}
    </ExercisesSetModalContext.Provider>
  );
}
