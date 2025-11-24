import React from 'react';

export default function Sidebar({ isOpen, closeSidebar }) {
  const menuItems = [
    { icon: '🏠', label: 'Home' },
    { icon: '🔥', label: 'Trending' },
    { icon: '✅', label: 'Subscriptions' },
    { icon: '📚', label: 'Library' },
    { icon: '🕒', label: 'History' },
    { icon: '👍', label: 'Liked videos' },
  ];

  return (
    <>
      {isOpen && (
        <div
          onClick={closeSidebar}
          style={{
            display: 'block',
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            background: 'rgba(0,0,0,0.4)',
            zIndex: 80,
            display: window.innerWidth <= 768 ? 'block' : 'none',
          }}
        ></div>
      )}
      <nav
        style={{
          width: '240px',
          padding: '12px 0',
          position: window.innerWidth <= 768 ? 'fixed' : 'sticky',
          top: window.innerWidth <= 768 ? 0 : '56px',
          left: window.innerWidth <= 768 && !isOpen ? '-240px' : 0,
          height: window.innerWidth <= 768 ? '100vh' : 'calc(100vh - 56px)',
          background: 'white',
          zIndex: 90,
          transition: 'left 0.3s ease',
          overflowY: 'auto',
          boxSizing: 'border-box',
        }}
      >
        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          {menuItems.map((item, i) => (
            <li
              key={i}
              style={{
                padding: '10px 24px',
                display: 'flex',
                alignItems: 'center',
                gap: '24px',
                cursor: 'pointer',
                background: i === 0 ? '#e5e5e5' : 'transparent',
                borderBottom: '1px solid #eee',
              }}
            >
              <span>{item.icon}</span> {item.label}
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
