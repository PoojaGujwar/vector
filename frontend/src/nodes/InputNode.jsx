import { Handle, Position } from "reactflow";
import { useState } from "react";

export const InputNode = ({data}) => {
    const [value, setValue] = useState(data?.value || "");

  return (
    <div
      style={{
        padding: 10,
        minWidth: 180,
        borderRadius: 10,
        background: "#1E293B",
        color: "white",
        border: "1px solid #334155",
      }}
    >
      <strong>Input</strong>
      <p>Input Node</p>
       <input
        value={value || ""}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Enter value"
      />

      {/* OUTPUT HANDLE — ID MUST BE PRESENT */}
      <Handle
        type="source"
        position={Position.Right}
        id="value"
        style={{ top: "50%" }}
      />
    </div>
  );
};
