# Visual Workflow Builder

A visual node-based workflow editor that allows users to create, connect, and validate workflows through an interactive canvas.

## About the Project

Visual Workflow Builder is a web application that allows users to build workflows visually instead of writing the entire workflow as code.

Users can add different types of nodes to a canvas and connect them together to define the flow of data.

For example:

Input → Text → LLM → Filter → Output

Each node represents a step in the workflow, while the connections define how data flows between the steps.

The application also includes a backend that receives the workflow created in the frontend and validates its structure.

## Features

- Visual node-based workflow editor
- Drag and drop nodes onto the canvas
- Connect nodes to create workflows
- Multiple workflow node types
- Reusable BaseNode component
- Dynamic Text node variables
- Automatic input handles for variables such as `{{name}}`, `{{age}}`, and `{{city}}`
- Dynamic Text node sizing based on its content
- Frontend and backend communication
- Workflow structure validation
- Directed Acyclic Graph (DAG) validation

## Node Types

- Input
- Output
- LLM
- Text
- API
- Database
- Delay
- Filter
- Transform

## How It Works

1. Select a node type from the toolbar.
2. Drag the node onto the canvas.
3. Add the required nodes to create the workflow.
4. Connect nodes to define the data flow.
5. Submit the workflow.
6. The backend receives the nodes and connections.
7. The backend validates the workflow structure and checks whether it forms a valid DAG.

## Dynamic Text Variables

The Text node supports dynamic variables using double curly brackets.

Example:

```text
Hello {{name}}, welcome to {{city}}.