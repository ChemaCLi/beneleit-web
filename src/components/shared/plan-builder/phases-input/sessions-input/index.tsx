import React, { useState, useEffect } from "react";
import { Button, List } from "antd";
import { PlusCircleOutlined } from "@ant-design/icons";
import * as uid from "uuid"
import { CompositeField } from "@/components/shared";
import { Session } from "@/types";
import { SessionItem } from "./session-item";
import { SessionsInputProps } from "./types";

export function SessionsInput(props: SessionsInputProps) {
  const [sessions, setSessions] = useState<Session[]>([]);

  useEffect(() => {
    setSessions(props.value ?? []);
  }, [props.value]);

  const onChange = (updatedSessions: Session[]) => {
    props.onChange && props.onChange(updatedSessions);
  };

  return (
    <>
      <CompositeField
        value={sessions}
        isAddDisabled={true}
        onChange={onChange}>
        {({ items: sessions, addNew, removeItem, replaceItemAtIndex }: any) => {
          return (
            <>
              <List
                rowKey={session => session.id}
                locale={{ emptyText: "Esta fase no tiene sesiones" }}
                dataSource={sessions as Session[]}
                renderItem={(session, idx) =>
                  <SessionItem
                    idx={idx}
                    onChange={(session: Session) =>
                      replaceItemAtIndex(idx, session)}
                    session={session} />} />
              <Button
                onClick={() => addNew({ id: uid.v4() })}
                style={{ width: "100%" }}
                icon={<PlusCircleOutlined />}
                type="ghost">
                Agregar sesión
              </Button>
            </>);
        }}
        </CompositeField>
    </>
  );
}
