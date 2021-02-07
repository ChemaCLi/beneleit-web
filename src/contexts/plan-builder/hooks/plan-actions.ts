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
    console.log("Lets save the plan data to the db...");
    console.log("This method should be able to create or update regard the received data");
    await savePlanBasicData(plan);
    console.log({ plan });
  };

  const savePlanBasicData = async (plan:  Partial<Plan>) => {
    const { name, tinyDescription, description, coverUrl, id } = plan;
    const dataToSave = { name, tinyDescription, description, coverUrl, id };

    const dismissLoader = message.loading("Guardando datos básicos del plan...")

    try {
      await services.plans.upsert(dataToSave);
      message.success("Datos básicos guardados.");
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
