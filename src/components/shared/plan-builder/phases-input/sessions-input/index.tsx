import React, { useState } from "react";
import { Button, List } from "antd";
import { PlusCircleOutlined } from "@ant-design/icons";
import { Session } from "@/types";
import { SessionItem } from "./session-item";

export function SessionsInput() {
  const [sessions, setSessions] = useState<Session[]>([]);

  const onAddSession = () => {
    setSessions(sessions => {
      const updatedSessions = Array.from(sessions);
      updatedSessions.push({ id: `mock-id-session-${sessions.length.toString()}` })
      return updatedSessions;
    });
  };

  return (
    <>
      <List
        locale={{ emptyText: "Esta fase no tiene sesiones" }}
        dataSource={sessions}
        renderItem={(session, idx) => <SessionItem idx={idx} />} />
      <Button
        onClick={onAddSession}
        style={{ width: "100%" }}
        icon={<PlusCircleOutlined />}
        type="ghost">
        Agregar sesión
      </Button>
    </>
  );
}
