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
    maleRoutines: [],
    femaleRoutines: [],
  });

  const { updateState } = useUpdateState(setState);

  let saveCallback: (args: Routine[]) => any | undefined | null;

  const setSaveCallback = (callback: (args: Routine[]) => any) => {
    saveCallback = callback;
  };

  const openModal = async (routines?: Routine[]) => {
    routines = routines ?? [];

    try {
      const femaleRoutines = routines
        .filter(routine => routine.gender === "FEMALE");
      const maleRoutines = routines
        .filter(routine => routine.gender === "MALE");

      updateState({
        isOpen: true,
        femaleRoutines,
        maleRoutines,
      });
    } catch (e) {
      message.error("Error al cargar datos de la modal");
    }
  };

  const closeModal = () => {
    updateState({
      isOpen: false,
      routines: undefined,
    });
  };

  const onCancel = () => {
    closeModal();
  };

  /**
   * Pass all the routines of the session to the saveCallback
   * @param routines Male and female routines (gym, functional, and home)
   */
  const onSave = (routines?: Routine[]) => {
    routines = routines ?? []; // prevent falsy values

    try {
      updateState({ loading: true });
      closeModal && closeModal();
  
      saveCallback && saveCallback(routines || []);

      message.info("Sesión actualizada. No olvides guardar los cambios.");

      onRefetch && onRefetch();
    } catch (e) {
      console.error(e);
      message.error("Ocurrió un error");
    } finally {
      updateState({ loading: false });
      return routines;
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
        maleRoutines: state.maleRoutines,
        femaleRoutines: state.femaleRoutines,
        setSaveCallback
      }}>
      <ExerciseModal />
      {children}
    </ExercisesSetModalContext.Provider>
  );
}
