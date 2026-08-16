import { BaseNode } from "./BaseNode";

export const DelayNode = ({ id, data }) => {
  return (
    <BaseNode
      title="Delay"
      inputs={[
        { id: `${id}-input` },
      ]}
      outputs={[
        { id: `${id}-output` },
      ]}
    >
      <label>
        Delay (seconds):
        <input
          type="number"
          min="0"
          defaultValue="1"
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