import React from 'react';

export default function RightSidebar() {
  return (
    <aside
      style={{
        width: '300px',
        padding: '0 16px',
        display: window.innerWidth <= 1200 ? 'none' : 'block',
        boxSizing: 'border-box',
      }}
    >
      <div style={{ marginTop: '16px' }}>
        <h3 style={{ marginBottom: '16px', fontSize: '18px' }}>Trending</h3>
        <div
          style={{
            display: 'flex',
            gap: '12px',
            padding: '12px 0',
            borderBottom: '1px solid #eee',
          }}
        >
          <div style={{ fontSize: '24px' }}>🔥</div>
          <div>
            <h4 style={{ marginBottom: '4px', fontSize: '16px' }}>
              Update Terbaru dari StackBlitz!
            </h4>
            <p style={{ fontSize: '14px', color: '#606060' }}>
              StackBlitz • 50K views
            </p>
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            gap: '12px',
            padding: '12px 0',
            borderBottom: '1px solid #eee',
          }}
        >
          <div style={{ fontSize: '24px' }}>🚀</div>
          <div>
            <h4 style={{ marginBottom: '4px', fontSize: '16px' }}>
              AI di Browser? Ini Caranya!
            </h4>
            <p style={{ fontSize: '14px', color: '#606060' }}>
              DevTalk • 200K views
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
