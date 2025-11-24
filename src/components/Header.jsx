import React from 'react';

export default function Header({ toggleSidebar }) {
  return (
    <header
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '0 16px',
        height: '56px',
        background: 'white',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        boxShadow: '0 1px 2px rgba(0,0,0,0.1)',
        width: '100%',
        boxSizing: 'border-box',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <button
          onClick={toggleSidebar}
          style={{
            background: 'none',
            border: 'none',
            fontSize: '20px',
            cursor: 'pointer',
            display: window.innerWidth <= 768 ? 'block' : 'none',
          }}
        >
          ☰
        </button>
        <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#ff0000' }}>
          YouTube
        </div>
      </div>
      <div style={{ display: 'flex', flex: '0 1 500px', maxWidth: '500px' }}>
        <input
          type="text"
          placeholder="Search"
          style={{
            flex: 1,
            padding: '8px 12px',
            border: '1px solid #ccc',
            borderRadius: '2px 0 0 2px',
            fontSize: '16px',
            outline: 'none',
          }}
        />
        <button
          style={{
            padding: '8px 16px',
            background: '#f8f8f8',
            border: '1px solid #ccc',
            borderLeft: 'none',
            borderRadius: '0 2px 2px 0',
            cursor: 'pointer',
          }}
        >
          🔍
        </button>
      </div>
      <div style={{ display: 'flex', gap: '20px', fontSize: '18px' }}>
        <span>🎥</span>
        <span>🔔</span>
        <span>👤</span>
      </div>
    </header>
  );
}
