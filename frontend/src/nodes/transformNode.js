import { BaseNode } from "./BaseNode";

export const TransformNode = ({ id, data }) => {
  return (
    <BaseNode
      title="Transform"
      inputs={[
        { id: `${id}-input` },
      ]}
      outputs={[
        { id: `${id}-output` },
      ]}
    >
      <label>
        Transformation:
        <select
          style={{
            width: "100%",
            marginTop: 6,
          }}
        >
          <option value="uppercase">Uppercase</option>
          <option value="lowercase">Lowercase</option>
          <option value="trim">Trim</option>
          <option value="format">Format</option>
        </select>
      </label>
    </BaseNode>
  );
};