import { useState } from "react";
import { BaseNode } from "./BaseNode";
import { useStore } from "../store";

export const OutputNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);

  const [currName, setCurrName] = useState(
    data?.outputName || id.replace("customOutput-", "output_")
  );

  const [outputType, setOutputType] = useState(
    data?.outputType || "Text"
  );

  const handleNameChange = (e) => {
    const value = e.target.value;
    setCurrName(value);
    updateNodeField(id, "outputName", value);
  };

  const handleTypeChange = (e) => {
    const value = e.target.value;
    setOutputType(value);
    updateNodeField(id, "outputType", value);
  };

  return (
    <BaseNode
      title="Output"
      inputs={[
        {
          id: `${id}-value`,
        },
      ]}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 8,
        }}
      >
        <label>
          Name:
          <input
            value={currName}
            onChange={handleNameChange}
            style={{
              width: "100%",
              boxSizing: "border-box",
            }}
          />
        </label>

        <label>
          Type:
          <select
            value={outputType}
            onChange={handleTypeChange}
            style={{
              width: "100%",
            }}
          >
            <option value="Text">Text</option>
            <option value="Image">Image</option>
          </select>
        </label>
      </div>
    </BaseNode>
  );
};