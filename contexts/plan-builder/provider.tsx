import React, { useState } from "react";
import { PlanBuilderContext } from "./context";
import { PlanBuilderProviderState, PlanBuilderProviderType } from "./types";
import { usePhaseActions, usePlanActions } from "./hooks";

export function PlanBuilderProvider(props: PlanBuilderProviderType) {
  const [state, setState] = useState<PlanBuilderProviderState>();

  const planActions = usePlanActions(setState);
  const phaseActions = usePhaseActions(setState);
  
  return (
    <PlanBuilderContext.Provider value={{
      plan: state?.plan,
      actions: {
        ...phaseActions,
        ...planActions
      }
    }}>
      {props.children}
    </PlanBuilderContext.Provider>
  );
}
