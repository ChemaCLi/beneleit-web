import { Session } from "@/types";

export interface SessionsInputProps {
  value?: Session[];
  onChange?: (sessions:  Session[]) => Session[];
}
