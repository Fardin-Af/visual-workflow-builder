import { BaseNode } from "./BaseNode";

export const DatabaseNode = ({ id, data }) => {
  return (
    <BaseNode
      title="Database"
      inputs={[
        { id: `${id}-query` },
      ]}
      outputs={[
        { id: `${id}-result` },
      ]}
    >
      <label>
        Query:
        <input
          type="text"
          placeholder="SELECT * FROM users"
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