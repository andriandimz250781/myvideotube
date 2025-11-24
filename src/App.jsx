import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import VideoCard from './components/VideoCard';
import RightSidebar from './components/RightSidebar';
import { mockVideos } from './data/mockVideos';

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);
  const closeSidebar = () => setSidebarOpen(false);

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f9f9f9' }}>
      <Header toggleSidebar={toggleSidebar} />
      <div
        style={{
          display: 'flex',
          paddingTop: '12px',
          boxSizing: 'border-box',
        }}
      >
        <Sidebar
          isOpen={isMobile ? sidebarOpen : true}
          closeSidebar={closeSidebar}
        />
        <main
          style={{
            flex: 1,
            padding: '0 16px',
            boxSizing: 'border-box',
          }}
        >
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
              gap: '16px',
              boxSizing: 'border-box',
            }}
          >
            {mockVideos.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        </main>
        <RightSidebar />
      </div>
    </div>
  );
}
