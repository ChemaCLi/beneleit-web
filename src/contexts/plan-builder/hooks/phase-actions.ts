import * as uuid from "uuid";
import { Phase } from "@/types";
import { PlanBuilderProviderState } from "../types";

export function usePhaseActions(
  setState: React.Dispatch<React.SetStateAction<any>>
) {

  const addPhase = () => {
    setState((prevState: PlanBuilderProviderState) => {
      let plan = prevState?.plan ?? {};

      const phaseNumber = (plan.phases || []).length + 1;
      const emptyPhase: Phase = {
        id: uuid.v4(),
        number: phaseNumber
      };

      plan.phases?.push(emptyPhase);

      return ({
        ...prevState,
        plan
      });
    });
  };

  const updatePhase = () => {
    setState((prevState: PlanBuilderProviderState) => {
      // prevState?.plan?.phases?.[0]?.sessions?.[0]?.routines?.[0]?.blocks?.[0]?.exercises?.[0]?.exerciseRef
    });
  };

  return {
    addPhase,
    updatePhase
  }
};
