import React, { useState } from 'react';
import { Handle, Position } from 'reactflow';

export default function FlipNode({ data }) {
  const [isFlipped, setIsFlipped] = useState(false);

  // 1. DYNAMIC CONTAINER STYLE
  // If flipped, height becomes 'auto' to fit text. 
  // Z-Index is increased so it overlaps nodes below it.
  const nodeStyles = {
    width: 300, // Slightly wider for better readability
    height: isFlipped ? 'auto' : 180, // Key change: Auto height when open
    minHeight: 180,
    perspective: '1000px',
    cursor: 'pointer',
    position: 'relative',
    zIndex: isFlipped ? 9999 : 1, // Brings card to front when active
  };

  const innerStyles = {
    position: 'relative',
    width: '100%',
    height: '100%',
    textAlign: 'center',
    transition: 'transform 0.6s',
    transformStyle: 'preserve-3d',
    transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
    // If flipped, we let the inner container grow
    minHeight: isFlipped ? '100%' : 180, 
  };

  // Shared styles for both faces
  const faceStyles = {
    position: isFlipped ? 'relative' : 'absolute', // Relative when flipped to push height
    top: 0,
    left: 0,
    width: '100%',
    minHeight: '100%', // Ensure it fills the card
    backfaceVisibility: 'hidden', 
    borderRadius: '12px',
    boxShadow: isFlipped 
      ? '0 15px 30px rgba(0,0,0,0.3)' // Stronger shadow when popped out
      : '0 4px 6px rgba(0,0,0,0.1)',
    display: 'flex',
    flexDirection: 'column',
    boxSizing: 'border-box',
    border: '1px solid #ddd',
    backgroundColor: 'white',
  };

  return (
    <div style={nodeStyles} onClick={() => setIsFlipped(!isFlipped)}>
      {/* Handles are invisible but necessary for connections */}
      <Handle type="target" position={Position.Top} style={{ opacity: 0 }} />
      
      <div style={innerStyles}>
        
        {/* --- FRONT FACE --- */}
        {/* Only visible when NOT flipped */}
        <div style={{ 
            ...faceStyles, 
            display: isFlipped ? 'none' : 'flex', // Hide completely when flipped so back takes over layout
            justifyContent: 'center',
            alignItems: 'center',
            padding: '20px',
            backgroundColor: '#ffffff'
          }}>
          <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 'bold', color: '#222' }}>
            {data.label}
          </h3>
          <p style={{ fontSize: '12px', color: '#888', marginTop: '12px' }}>
            Click to Flip ↻
          </p>
        </div>

        {/* --- BACK FACE --- */}
        <div style={{ 
            ...faceStyles, 
            transform: 'rotateY(180deg)',
            backgroundColor: '#f8f9fa', 
            justifyContent: 'flex-start', // ALIGN TOP (Fixes the "start cut off" issue)
            alignItems: 'flex-start',
            textAlign: 'left',
            padding: '20px',
            display: isFlipped ? 'flex' : 'none' // Only render/take space when flipped
          }}>
          
          <h4 style={{ margin: '0 0 10px 0', color: '#333', borderBottom: '1px solid #ccc', width: '100%', paddingBottom: '5px' }}>
            {data.label}
          </h4>
          
          <div style={{ 
            fontSize: '14px', 
            lineHeight: '1.6', 
            color: '#444', 
            width: '100%' 
          }}>
            {data.content}
          </div>
        </div>

      </div>
      
      <Handle type="source" position={Position.Bottom} style={{ opacity: 0 }} />
    </div>
  );
}