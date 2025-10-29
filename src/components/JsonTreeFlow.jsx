/* src/components/JsonTreeFlow.jsx */
import React, { useMemo } from "react";
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  StraightEdge,
} from "reactflow";
import "reactflow/dist/style.css";

const edgeTypes = { straight: StraightEdge };

/* Layout constants */
const NODE_WIDTH = 160;
const NODE_HEIGHT = 60;
const H_GAP = 30;
const V_GAP = 100;

/* Helper: create a stable unique id */
let idCounter = 0;
function genId(prefix = "n") {
  idCounter += 1;
  return `${prefix}-${idCounter}`;
}

/* Convert JSON into a tree of nodes (each node knows its children array) */
function buildTreeModel(value, keyLabel = "root") {
  const node = {
    id: genId("node"),
    label:
      typeof value === "object" && value !== null
        ? String(keyLabel)
        : `${keyLabel}: ${JSON.stringify(value)}`,
    value,
    children: [],
    isLeaf: !(typeof value === "object" && value !== null),
    width: NODE_WIDTH,
    height: NODE_HEIGHT,
  };

  if (typeof value === "object" && value !== null) {
    if (Array.isArray(value)) {
      for (let i = 0; i < value.length; i++) {
        node.children.push(buildTreeModel(value[i], String(i)));
      }
    } else {
      Object.entries(value).forEach(([k, v]) => {
        node.children.push(buildTreeModel(v, k));
      });
    }
  }

  return node;
}

/* Compute subtree width recursively */
function computeSubtreeWidth(node) {
  if (node.isLeaf || node.children.length === 0) {
    node._subtreeWidth = node.width;
    return node._subtreeWidth;
  }

  const childWidths = node.children.map((c) => computeSubtreeWidth(c));
  const totalChildrenWidth =
    childWidths.reduce((a, b) => a + b, 0) +
    H_GAP * Math.max(0, node.children.length - 1);

  node._subtreeWidth = Math.max(node.width, totalChildrenWidth);
  return node._subtreeWidth;
}

/* Assign absolute positions (x,y) and highlight if match */
function assignPositions(
  node,
  startX,
  depth,
  nodesOut,
  edgesOut,
  parentId = null,
  searchTerm = ""
) {
  const subtreeWidth = node._subtreeWidth;
  const centerX = startX + subtreeWidth / 2;
  const x = centerX - node.width / 2;
  const y = depth * (NODE_HEIGHT + V_GAP);

  // ✅ Highlight logic
  const isMatch =
    searchTerm &&
    node.label.toLowerCase().includes(searchTerm.toLowerCase());

  // Node style with highlight
  nodesOut.push({
    id: node.id,
    data: { label: node.label },
    position: { x, y },
    style: {
      background: isMatch
        ? "#ffe3e3" // light red
        : node.isLeaf
        ? "#fff3cd"
        : Array.isArray(node.value)
        ? "#d1f7c4"
        : "#cfe2ff",
      borderRadius: 10,
      padding: "8px 12px",
      fontWeight: 500,
      textAlign: "center",
      minWidth: NODE_WIDTH,
      minHeight: NODE_HEIGHT,
      border: isMatch ? "3px solid red" : "1.6px solid #666",
      boxShadow: isMatch
        ? "0 0 10px rgba(255,0,0,0.5)"
        : "0 3px 8px rgba(0,0,0,0.12)",
    },
  });

  if (parentId) {
    edgesOut.push({
      id: `e-${parentId}-${node.id}`,
      source: parentId,
      target: node.id,
      type: "straight",
      style: { stroke: "#555", strokeWidth: 1.4 },
    });
  }

  if (node.children.length === 0) return;

  let cursorX = startX;
  node.children.forEach((child) => {
    const childWidth = child._subtreeWidth;
    assignPositions(
      child,
      cursorX,
      depth + 1,
      nodesOut,
      edgesOut,
      node.id,
      searchTerm
    );
    cursorX += childWidth + H_GAP;
  });
}

/* ✅ Main component */
export default function JsonTreeFlow({ data, searchTerm = "" }) {
  const { nodes, edges } = useMemo(() => {
    idCounter = 0;
    const tree = buildTreeModel(data, "ROOT");
    computeSubtreeWidth(tree);

    const nodesOut = [];
    const edgesOut = [];
    assignPositions(tree, 100, 0, nodesOut, edgesOut, null, searchTerm);

    return { nodes: nodesOut, edges: edgesOut };
  }, [data, searchTerm]);

  return (
    <div
      style={{
        height: "700px",
        width: "100%",
        background: "#f7f9fb",
        borderRadius: 10,
        padding: 12,
        boxSizing: "border-box",
      }}
    >
      <ReactFlow
        nodes={nodes}
        edges={edges}
        edgeTypes={edgeTypes}
        fitView
        fitViewOptions={{ padding: 0.2 }}
      >
        <Background color="#ddd" gap={20} />
        <MiniMap nodeColor="#999" maskColor="rgba(0,0,0,0.2)" />
        <Controls />
      </ReactFlow>
    </div>
  );
}
