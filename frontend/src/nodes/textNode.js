import { useState } from "react";
import { BaseNode } from "./BaseNode";
import { useStore } from "../store";

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(
    data?.text || "{{input}}"
  );

  const updateNodeField = useStore(
    (state) => state.updateNodeField
  );

  // Find variables such as {{name}}, {{age}}, {{city}}
  const variables = [
    ...new Set(
      [...currText.matchAll(/{{\s*([a-zA-Z_$][\w$]*)\s*}}/g)].map(
        (match) => match[1]
      )
    ),
  ];

  const handleTextChange = (e) => {
    const value = e.target.value;

    setCurrText(value);
    updateNodeField(id, "text", value);
  };

  // Calculate node width from longest line
  const lines = currText.split("\n");

  const longestLine = Math.max(
    ...lines.map((line) => line.length)
  );

  const nodeWidth = Math.min(
    500,
    Math.max(220, 120 + longestLine * 7)
  );

  // Calculate height from lines and estimated wrapping
  const estimatedWrappedLines = lines.reduce((total, line) => {
    return total + Math.max(1, Math.ceil(line.length / 45));
  }, 0);

  const nodeHeight = Math.min(
    400,
    Math.max(120, 80 + estimatedWrappedLines * 24)
  );

  return (
    <BaseNode
      title="Text"
      width={nodeWidth}
      minHeight={nodeHeight}
      inputs={variables.map((variable) => ({
        id: `${id}-${variable}`,
      }))}
      outputs={[
        {
          id: `${id}-output`,
        },
      ]}
    >
      <label>
        Text:

        <textarea
          rows={4}
          value={currText}
          onChange={handleTextChange}
          placeholder="Enter text..."
          style={{
            width: "100%",
            minHeight: 70,
            marginTop: 8,
            resize: "none",
            boxSizing: "border-box",
            border: "1px solid #d0d7de",
            borderRadius: 6,
            padding: 8,
            fontSize: 14,
          }}
        />
      </label>

      {variables.length > 0 && (
        <div
          style={{
            marginTop: 8,
            fontSize: 12,
            color: "#666",
          }}
        >
          Variables: {variables.join(", ")}
        </div>
      )}
    </BaseNode>
  );
};