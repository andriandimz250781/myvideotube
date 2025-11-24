import React from 'react';

export default function VideoCard({ video }) {
  return (
    <div
      style={{
        background: 'white',
        borderRadius: '8px',
        overflow: 'hidden',
        boxShadow: '0 1px 2px rgba(0,0,0,0.1)',
        width: '100%',
        boxSizing: 'border-box',
      }}
    >
      <div
        style={{
          height: '168px',
          backgroundImage: `url(${video.thumbnail})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      ></div>
      <div
        style={{
          display: 'flex',
          padding: '12px',
          gap: '12px',
          boxSizing: 'border-box',
        }}
      >
        <img
          src={video.channelIcon}
          alt={video.channel}
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            objectFit: 'cover',
          }}
        />
        <div style={{ flex: 1 }}>
          <h4
            style={{
              fontSize: '16px',
              marginBottom: '4px',
              fontWeight: 'normal',
            }}
          >
            {video.title}
          </h4>
          <p style={{ fontSize: '14px', color: '#606060' }}>
            {video.channel} • {video.views} views • {video.time}
          </p>
        </div>
      </div>
    </div>
  );
}
