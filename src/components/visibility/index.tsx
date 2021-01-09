import React from "react";

export function Visibility({
  visible = true,
  children
}: { visible: boolean, children: React.ReactNode }) {
  if (!visible) {
    return null;
  }

  return(
    <>
      {children}
    </>
  );
}
