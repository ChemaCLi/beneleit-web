import { Plan } from "@/types";
import { ReactNode } from "react";

export interface PlanBuilderContextType {
  plan?: Partial<Plan>;
  actions?: {
    // plan actions
    saveChanges: (plan: Plan) => Promise<any>;
    updatePlan: any;
    deletePlan: (id: string) => Promise<any>;
    // phase actions
    addPhase: any;
    updatePhase: any;
  }
}

export interface PlanBuilderProviderType {
  children?: ReactNode;
}

export interface PlanBuilderProviderState {
  plan: Partial<Plan>;
}
