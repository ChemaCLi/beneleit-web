import { Plan } from "@/types";
import * as services from "@/services";
import { PlanBuilderProviderState } from "../types";
import { message } from "antd";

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

  const saveChanges = async (plan: Partial<Plan>) => {
    console.log({ plan });
    return await savePlan(plan);
  };

  // const storePlan = (plan: Partial<Plan>) => {
  //   localStorage.setItem("plan", JSON.stringify(plan));
  // };

  const savePlan = async (plan:  Partial<Plan>) => {
    const dismissLoader = message.loading("Guardando el plan...")

    try {
      // storePlan(plan);
      const result = await services.plans.upsert(plan);

      message.success("Datos guardados 👍");
      // return;
      return result;
    } catch (error) {
      console.error(error);
      message.error("No se pudieron guardar los datos del plan.");
    } finally {
      dismissLoader();
    }
  };

  return {
    updatePlan,
    saveChanges
  }
};
