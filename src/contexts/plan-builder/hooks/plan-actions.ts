/* eslint-disable no-multi-str */
import { Plan } from "@/types";
import * as services from "@/services";
import { PlanBuilderProviderState } from "../types";
import { message, Modal } from "antd";
import { useHistory } from "react-router-dom";

export function usePlanActions(
  setState: React.Dispatch<React.SetStateAction<any>>
) {
  const history = useHistory();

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

  const savePlan = async (plan:  Partial<Plan>) => {
    const dismissLoader = message.loading("Guardando el plan...")

    try {
      const result = await services.plans.upsert(plan);
      message.success("Datos guardados 👍");

      return result;
    } catch (error) {
      console.error(error);
      message.error("No se pudieron guardar los datos del plan.");
    } finally {
      dismissLoader();
    }
  };

  const deletePlan = async (id: string) => {
    Modal.confirm({
      title: "Eliminar plan",
      content: "Estás a punto de eliminar todos los datos del \
        plan. ¿Deseas continuar?",
      okText: "Eliminar el plan",
      cancelText: "Cancelar",
      onOk: async () => {
        const dismissLoader = message.loading("Eliminando el plan...");
        try {
          const result = await services.plans.deletePlan(id);
          message.success("El plan ha sido eliminado 👍");

          history.push(`/plans`);
          return result;
        } catch (error) {
          console.error(error);
        } finally {
          dismissLoader();
        }
      }
    });
  };

  return {
    updatePlan,
    saveChanges,
    deletePlan
  }
};
