import { useState, useEffect } from "react";
import { Handle, Position } from "reactflow";

export const TextNode = () => {
  const [text, setText] = useState("");
  const [variables, setVariables] = useState([]);

  useEffect(() => {
    const matches = [...text.matchAll(/\{\{\s*(\w+)\s*\}\}/g)];
    setVariables([...new Set(matches.map(m => m[1]))]);
  }, [text]);

  return (
    <div
      style={{
        padding: 10,
        minWidth: 200,
        borderRadius: 10,
        background: "#1E293B",
        color: "white",
        border: "1px solid #334155",
        position: "relative", 
      }}
    >
      {variables.length > 0 && (
  <div style={{ fontSize: 12, marginTop: 6, color: "#94A3B8" }}>
    Variables: {variables.join(", ")}
  </div>
)}

      <strong>Text</strong>

      <Handle
        id="input"
        type="target"
        position={Position.Left}
        style={{ top: "50%" }}
      />

      <textarea
       
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type text like {{name}}"
        style={{ width: "100%", minHeight: 60, marginTop: 10 }}
      />

      <Handle
        id="text"
        type="source"
        position={Position.Right}
        style={{ top: "50%" }}
      />
    </div>
  );
};
