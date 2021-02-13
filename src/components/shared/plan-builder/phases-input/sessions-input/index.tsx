/* eslint-disable no-multi-str */
import React, { useState, useEffect } from "react";
import { Button, List, Modal } from "antd";
import { PlusCircleOutlined, WarningOutlined } from "@ant-design/icons";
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

  const handleOnRemoveSession = (removeItemCallback: any, idx: number) => {
    Modal.confirm({
      okText: "Eliminar sesión",
      cancelText: "Cancelar",
      title: "Eliminar sesión",
      icon: <WarningOutlined />,
      content: "¿Deseas eliminar esta sesión? \
        Se perderán todos los datos de la sesión.",
      onOk: () => {
        const remove = removeItemCallback(idx);
        remove();
      }
    });
  };

  return (
    <>
      <CompositeField
        value={sessions}
        isAddDisabled={true}
        onChange={onChange}>
        {({ items: sessions, addNew, removeItem, replaceItemAtIndex, moveItemDown, moveItemUp }: any) => {
          return (
            <>
              <List
                rowKey={session => session.id}
                locale={{ emptyText: "Esta fase no tiene sesiones aún" }}
                dataSource={sessions as Session[]}
                renderItem={(session, idx) =>
                  <SessionItem
                    removeItem={() => handleOnRemoveSession(removeItem, idx)}
                    moveDown={() => moveItemDown(idx)}
                    moveUp={() => moveItemUp(idx)}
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
