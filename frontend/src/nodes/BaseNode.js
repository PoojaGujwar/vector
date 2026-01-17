import { Handle, Position } from "reactflow";

export const BaseNode = ({
  title,
  inputs = [],
  outputs = [],
  children,
}) => {
  return (
    <div style={{
      padding: 10,
      minWidth: 180,
      borderRadius: 10,
      background: "#1E293B",
      color: "#fff",
      border: "1px solid #334155"
    }}>
      <strong>{title}</strong>

      {/* Input Handles */}
      {inputs.map((input, idx) => (
        <Handle
          key={input}
          type="target"
          position={Position.Left}
          id={input}
          style={{ top: 40 + idx * 20 }}
        />
      ))}

      <div style={{ marginTop: 10 }}>{children}</div>

      {/* Output Handles */}
      {outputs.map((output, idx) => (
        <Handle
          key={output}
          type="source"
          position={Position.Right}
          id={output}
          style={{ top: 40 + idx * 20 }}
        />
      ))}
    </div>
  );
};
