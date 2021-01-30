import { Plan } from "@/types";
import { PlanBuilderProviderState } from "../types";

export function usePlanActions(
  setState: React.Dispatch<React.SetStateAction<any>>
) {
  const updatePlan = (plan: Partial<Plan>) => {
    setState((prevState: PlanBuilderProviderState) => {
      return ({
        ...prevState,
        plan
      });
    });
  };

  const saveChanges = () => {
    console.log("Lets save the plan data to the db...");
    console.log("This method should be able to create or\
      update regard the received data");
  };

  return {
    updatePlan,
    saveChanges
  }
};
