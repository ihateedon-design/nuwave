'use client'

import { useState, useRef, useEffect } from 'react';

export default function Space3DPage() {
  const [items, setItems] = useState([
    { id: 1, x: 20, y: 30, z: 100, type: 'cube', color: '#00ccff' },
    { id: 2, x: 60, y: 50, z: 200, type: 'sphere', color: '#ff0080' },
    { id: 3, x: 80, y: 20, z: 300, type: 'cube', color: '#00ff80' },
  ]);
  
  const [selectedItem, setSelectedItem] = useState(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);

  // Track mouse for 3D interaction
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setMousePos({
          x: ((e.clientX - rect.left) / rect.width) * 100,
          y: ((e.clientY - rect.top) / rect.height) * 100
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const addItem = (type) => {
    const newItem = {
      id: Date.now(),
      x: Math.random() * 80 + 10,
      y: Math.random() * 80 + 10,
      z: Math.random() * 400 + 100,
      type,
      color: `hsl(${Math.random() * 360}, 70%, 60%)`
    };
    setItems([...items, newItem]);
  };

  const moveItem = (id, direction) => {
    setItems(items.map(item => {
      if (item.id === id) {
        switch(direction) {
          case 'up': return { ...item, y: Math.max(0, item.y - 5) };
          case 'down': return { ...item, y: Math.min(90, item.y + 5) };
          case 'left': return { ...item, x: Math.max(0, item.x - 5) };
          case 'right': return { ...item, x: Math.min(90, item.x + 5) };
          case 'forward': return { ...item, z: Math.max(50, item.z - 20) };
          case 'backward': return { ...item, z: Math.min(500, item.z + 20) };
        }
      }
      return item;
    }));
  };

  return (
    <main className="space3d-main">
      {/* 3D Space Container */}
      <div 
        ref={containerRef}
        className="space3d-container"
        style={{
          transform: `perspective(1000px) rotateX(${(mousePos.y - 50) * 0.1}deg) rotateY(${(mousePos.x - 50) * 0.1}deg)`
        }}
      >
        {/* 3D Grid Background */}
        <div className="space3d-grid">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="grid-line-x" style={{ left: `${i * 10}%` }}></div>
          ))}
          {[...Array(10)].map((_, i) => (
            <div key={i} className="grid-line-y" style={{ top: `${i * 10}%` }}></div>
          ))}
        </div>

        {/* 3D Items */}
        {items.map(item => (
          <div
            key={item.id}
            className={`space3d-item ${item.type} ${selectedItem === item.id ? 'selected' : ''}`}
            style={{
              left: `${item.x}%`,
              top: `${item.y}%`,
              transform: `translateZ(${item.z}px)`,
              backgroundColor: item.color,
              boxShadow: `0 0 ${item.z / 10}px ${item.color}`
            }}
            onClick={() => setSelectedItem(selectedItem === item.id ? null : item.id)}
          >
            <div className="item-label">{item.type} {item.id}</div>
          </div>
        ))}

        {/* Floating Particles */}
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="space-particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              transform: `translateZ(${Math.random() * 600 + 50}px)`,
              animationDelay: `${Math.random() * 3}s`
            }}
          ></div>
        ))}
      </div>

      {/* Controls Panel */}
      <div className="controls-panel">
        <h2>3D Space Controls</h2>
        
        <div className="add-items">
          <button onClick={() => addItem('cube')} className="add-btn">Add Cube</button>
          <button onClick={() => addItem('sphere')} className="add-btn">Add Sphere</button>
          <button onClick={() => addItem('pyramid')} className="add-btn">Add Pyramid</button>
        </div>

        {selectedItem && (
          <div className="move-controls">
            <h3>Move Item {selectedItem}</h3>
            <div className="movement-grid">
              <button onClick={() => moveItem(selectedItem, 'up')}>↑</button>
              <button onClick={() => moveItem(selectedItem, 'left')}>←</button>
              <button onClick={() => moveItem(selectedItem, 'down')}>↓</button>
              <button onClick={() => moveItem(selectedItem, 'right')}>→</button>
            </div>
            <div className="z-controls">
              <button onClick={() => moveItem(selectedItem, 'forward')}>Forward</button>
              <button onClick={() => moveItem(selectedItem, 'backward')}>Backward</button>
            </div>
          </div>
        )}

        <div className="info">
          <p>🖱️ Move mouse to rotate the 3D space</p>
          <p>🖱️ Click items to select and move them</p>
          <p>✨ Items have depth and cast shadows based on Z position</p>
        </div>
      </div>
    </main>
  );
}