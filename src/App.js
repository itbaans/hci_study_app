import React, { useCallback, useEffect, useState } from 'react';
import ReactFlow, {
  Background,
  Controls,
  useNodesState,
  useEdgesState,
  addEdge,
} from 'reactflow';
import dagre from 'dagre';
import 'reactflow/dist/style.css';

import FlipNode from './FlipNode';
// 1. IMPORT ALL DATA SETS
// Note: Ensure these are exported from your data.js file
import { 
  pdf1Data, 
  pdf2Data, 
  pdf3Data, 
  pdf4Data, // Ensure this exists in data.js or remove from import
  pdf5Data, // Ensure this exists in data.js or remove from import
  pdf6Data 
} from './data';

// REGISTER CUSTOM NODE
const nodeTypes = { flip: FlipNode };

// LAYOUT SETTINGS
const nodeWidth = 300; // Matches the wider FlipNode
const nodeHeight = 200;

// --- CONFIGURATION FOR TABS ---
// This makes adding new notes easier in the future
const TABS = [
  { id: 1, label: '1. Design Rules', data: pdf1Data },
  { id: 2, label: '2. Usability',    data: pdf2Data },
  { id: 3, label: '3. Experiments',  data: pdf3Data },
  { id: 4, label: '4. Ubicomp',      data: pdf4Data || [] }, // Fallback to empty [] if undefined
  { id: 5, label: '5. AR / VR',      data: pdf5Data || [] },
  { id: 6, label: '6. Emotion',      data: pdf6Data }
];

// HELPER: Recursively flatten data into Nodes/Edges
const getElementsFromTree = (treeRoot, xOffset = 0) => {
  const nodes = [];
  const edges = [];
  
  const traverse = (node, parentId = null) => {
    // Unique ID based on label + random string to prevent collisions
    const id = `${node.label.replace(/\s+/g, '')}-${Math.random().toString(36).substr(2, 5)}`;
    
    nodes.push({
      id,
      type: 'flip', // Use our custom component
      data: { label: node.label, content: node.content },
      position: { x: 0, y: 0 }, // Placeholder for dagre
    });

    if (parentId) {
      edges.push({
        id: `e-${parentId}-${id}`,
        source: parentId,
        target: id,
        type: 'smoothstep',
        animated: false,
        style: { stroke: '#555', strokeWidth: 2 },
      });
    }

    if (node.children) {
      node.children.forEach(child => traverse(child, id));
    }
  };

  traverse(treeRoot);
  return { nodes, edges };
};

// HELPER: Layout logic (Dagre)
const getLayout = (dataset) => {
  if (!dataset || dataset.length === 0) return { nodes: [], edges: [] };

  const allNodes = [];
  const allEdges = [];
  
  // Layout independent trees side-by-side
  let currentXOffset = 0;

  dataset.forEach((treeRoot) => {
    const { nodes, edges } = getElementsFromTree(treeRoot);
    
    const dagreGraph = new dagre.graphlib.Graph();
    dagreGraph.setDefaultEdgeLabel(() => ({}));
    dagreGraph.setGraph({ rankdir: 'TB', nodesep: 50, ranksep: 80 });

    nodes.forEach((node) => {
      dagreGraph.setNode(node.id, { width: nodeWidth, height: nodeHeight });
    });
    edges.forEach((edge) => {
      dagreGraph.setEdge(edge.source, edge.target);
    });

    dagre.layout(dagreGraph);

    // Apply computed positions + offset
    nodes.forEach((node) => {
      const nodeWithPosition = dagreGraph.node(node.id);
      node.position = {
        x: nodeWithPosition.x - (nodeWidth / 2) + currentXOffset,
        y: nodeWithPosition.y - (nodeHeight / 2),
      };
    });

    // Calculate width of this tree to set offset for the next one
    if (nodes.length > 0) {
      const maxX = Math.max(...nodes.map(n => n.position.x));
      const minX = Math.min(...nodes.map(n => n.position.x));
      const treeWidth = maxX - minX + nodeWidth;
      currentXOffset += treeWidth + 100; // Padding between trees
    }

    allNodes.push(...nodes);
    allEdges.push(...edges);
  });

  return { nodes: allNodes, edges: allEdges };
};

export default function App() {
  const [activeTab, setActiveTab] = useState(1);
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);

  // Load data when tab changes
  useEffect(() => {
    // Find the data object corresponding to the active tab ID
    const currentTab = TABS.find(t => t.id === activeTab);
    const dataToLoad = currentTab ? currentTab.data : [];

    const { nodes: layoutNodes, edges: layoutEdges } = getLayout(dataToLoad);
    setNodes(layoutNodes);
    setEdges(layoutEdges);
  }, [activeTab, setNodes, setEdges]);

  const onConnect = useCallback(
    (params) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  return (
    <div style={{ width: '100vw', height: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      {/* HEADER / TABS */}
      <div style={headerStyles}>
        <h2 style={{ margin: '0 20px 0 0', fontSize: '1.2rem', whiteSpace:'nowrap' }}>HCI Study Deck</h2>
        
        <div style={scrollableTabContainer}>
          {TABS.map((tab) => (
            <button 
              key={tab.id}
              style={activeTab === tab.id ? btnActive : btn} 
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* CANVAS */}
      <div style={{ flex: 1, background: '#f0f2f5' }}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          nodeTypes={nodeTypes}
          fitView
          minZoom={0.1}
        >
          <Background color="#ccc" gap={20} />
          <Controls />
        </ReactFlow>
      </div>
    </div>
  );
}

// --- STYLES ---

const headerStyles = {
  padding: '10px 20px', 
  background: '#333', 
  color: 'white', 
  display: 'flex', 
  gap: '10px', 
  alignItems: 'center',
  boxShadow: '0 2px 5px rgba(0,0,0,0.2)',
  zIndex: 10,
  overflowX: 'auto' // Handles overflow on mobile
};

const scrollableTabContainer = {
  display: 'flex',
  gap: '8px',
  overflowX: 'auto',
  paddingBottom: '2px' // Space for scrollbar if needed
};

const btn = {
  padding: '6px 12px',
  background: '#555',
  border: 'none',
  color: '#ddd',
  borderRadius: '4px',
  cursor: 'pointer',
  fontWeight: '500',
  fontSize: '0.9rem',
  whiteSpace: 'nowrap',
  transition: 'background 0.2s'
};

const btnActive = {
  ...btn,
  background: '#3b82f6',
  color: 'white',
  boxShadow: '0 0 8px rgba(59, 130, 246, 0.6)'
};