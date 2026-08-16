import { Handle, Position } from "reactflow";

export const BaseNode = ({
  title,
  children,
  inputs = [],
  outputs = [],
  width = 220,
  minHeight = 120,
}) => {
  return (
    <div
      style={{
        width,
        minHeight,
        background: "#fff",
        border: "1px solid #d0d7de",
        borderRadius: 12,
        padding: 12,
        boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
        position: "relative",
      }}
    >
      {inputs.map((handle, index) => (
        <Handle
          key={handle.id}
          type="target"
          position={Position.Left}
          id={handle.id}
          style={{
            top: `${((index + 1) * 100) / (inputs.length + 1)}%`,
          }}
        />
      ))}

      <div
        style={{
          fontWeight: 600,
          fontSize: 16,
          marginBottom: 12,
          borderBottom: "1px solid #eee",
          paddingBottom: 6,
        }}
      >
        {title}
      </div>

      {children}

      {outputs.map((handle, index) => (
        <Handle
          key={handle.id}
          type="source"
          position={Position.Right}
          id={handle.id}
          style={{
            top: `${((index + 1) * 100) / (outputs.length + 1)}%`,
          }}
        />
      ))}
    </div>
  );
};