import { useState } from "react";
import { BaseNode } from "./BaseNode";
import { useStore } from "../store";

export const InputNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);

  const [currName, setCurrName] = useState(
    data?.inputName || id.replace("customInput-", "input_")
  );

  const [inputType, setInputType] = useState(
    data?.inputType || "Text"
  );

  const handleNameChange = (e) => {
    const value = e.target.value;
    setCurrName(value);
    updateNodeField(id, "inputName", value);
  };

  const handleTypeChange = (e) => {
    const value = e.target.value;
    setInputType(value);
    updateNodeField(id, "inputType", value);
  };

  return (
    <BaseNode
      title="Input"
      outputs={[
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
            value={inputType}
            onChange={handleTypeChange}
            style={{
              width: "100%",
            }}
          >
            <option value="Text">Text</option>
            <option value="File">File</option>
          </select>
        </label>
      </div>
    </BaseNode>
  );
};