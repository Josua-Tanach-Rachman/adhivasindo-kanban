import React from "react";

interface SeparatorProps {
  margin?: string;
  color?: string;
  height?: string;
}

const Separator: React.FC<SeparatorProps> = ({
  margin = "40px 0",
  color = "#e5e7eb",
  height = "1px",
}) => {
  return (
    <div
      style={{
        height: height,
        backgroundColor: color,
        margin: margin,
      }}
    />
  );
};

export default Separator;
