import { BaseNode } from "./BaseNode";

export const APINode = ({ id, data }) => {
  return (
    <BaseNode
      title="API"
      inputs={[
        { id: `${id}-input` },
      ]}
      outputs={[
        { id: `${id}-response` },
      ]}
    >
      <label>
        URL:
        <input
          type="text"
          placeholder="https://api.example.com"
          style={{
            width: "100%",
            marginTop: 6,
            boxSizing: "border-box",
          }}
        />
      </label>
    </BaseNode>
  );
};