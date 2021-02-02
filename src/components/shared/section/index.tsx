import React from "react";
import { Card } from "antd";
import styles from "@/components/section-container.module.css";
import { CardProps } from "antd/lib/card";

export function Section(props: CardProps) {
  const styles: React.CSSProperties = {
    marginBottom: "15px",
    minHeight: "500px"
  };

  return (
    <Card style={styles} {...props}>
      {props.children}
    </Card>
  );
}
