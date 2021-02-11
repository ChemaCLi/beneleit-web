/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect } from "react"
import { Button } from "antd"
import { PlusOutlined } from "@ant-design/icons"
import { v4 as uuid } from "uuid"
import { Visibility } from "../visibility";
import { CompositeFiledProps } from "./types";

export function CompositeField({
  children,
  onChange,
  onClickAdd,
  addLabel,
  value = [],
  maxItems,
  isAddDisabled=false,
  addButton,
  ...props
}: CompositeFiledProps) {
  const genUuid = (i: any) => {
    i.uuid = uuid()
    return i
  };

  const [state, setState] = useState({
    items: Array.from(value).map(genUuid),
    maxReached: maxItems && (value.length >= maxItems)
  });

  useEffect(() => {
    if(value) {
      setState({
        ...state,
        items: [
          ...Array.from(value).map(genUuid)
        ]
      })
    }
  }, [value])

  const handleMaxReached = (items: any[]) => {
    if(typeof maxItems !== "undefined") {
      if(items.length >= maxItems) {
        setState({ ...state, maxReached: true })
        return true
      }
      else if(state.maxReached) {
        setState({ ...state, maxReached: false })
        return false
      }
    }
  }

  const isMaxReached = (count: number) => {
    if(typeof maxItems === "undefined") {
      return false;
    }

    if(count >= maxItems) {
      return true;
    }

    return false
  }
  
  const addNew = (value: any) => {
    const newItems = [...state.items, value]
    
    setState({ items: newItems, maxReached: isMaxReached(newItems.length) })
    onChange && onChange(newItems)
  }

  const updateItem = (index: any) => {
    return (event: any) => {
      const value = event.currentTarget?.value || event.target?.checked
      const name = event.currentTarget?.id || event.target?.name
      const newItems = Array.from(state.items)
      newItems[index][name] = value

      setState({ ...state, items: newItems })
      onChange && onChange(newItems)
    }
  }

  const replaceItemAtIndex = (index: number, data: any) => {
    const newItems = Array.from(state.items)
    newItems[index] = data
    setState({ ...state, items: newItems })
    onChange && onChange(newItems)
  }

  const removeItem = (index: number) => {
    return (event: any) => {
      const newItems = Array.from(state.items).filter((it, i) => i !== index)
      setState({ items: newItems, maxReached: isMaxReached(newItems.length) })
      onChange && onChange(newItems)
    }
  }

  return (
    <div {...props}>
      {
        children({
          items: state.items,
          updateItem,
          addNew,
          removeItem,
          replaceItemAtIndex
        })
      }
      <Visibility visible={!isAddDisabled && !addButton}>
        <Button
          style={{ width: "100%", marginTop: "20px" }}
          type="ghost"
          icon={<PlusOutlined />}
          onClick={() => onClickAdd && onClickAdd(addNew)}
          disabled={!!state.maxReached}
          block>
          {addLabel}
        </Button>
      </Visibility>
      {!isAddDisabled && addButton ?
        React.cloneElement(addButton, {
          onClick: () => onClickAdd && onClickAdd(addNew),
          disabled: state.maxReached
        })
        : null}
    </div>
  );
}
