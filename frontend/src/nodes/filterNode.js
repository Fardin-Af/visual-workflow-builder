import { BaseNode } from "./BaseNode";

export const FilterNode = ({ id, data }) => {
  return (
    <BaseNode
      title="Filter"
      inputs={[
        { id: `${id}-input` },
      ]}
      outputs={[
        { id: `${id}-output` },
      ]}
    >
      <label>
        Condition:
        <input
          type="text"
          placeholder="age > 18"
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