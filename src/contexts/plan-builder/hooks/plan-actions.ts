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
    // return await savePlanBasicData(plan);
  };

  const savePlanBasicData = async (plan:  Partial<Plan>) => {
    // const { name, tinyDescription, description, coverUrl, id } = plan;
    // const dataToSave = { name, tinyDescription, description, coverUrl, id };

    const dismissLoader = message.loading("Guardando el plan...")

    try {
      const result = await services.plans.upsert(plan);
      message.success("Datos guardados.");
      return result;
    } catch (error) {
      message.error("No se pudieron guardar los datos básicos.");
    } finally {
      dismissLoader();
    }
  };

  return {
    updatePlan,
    saveChanges
  }
};
