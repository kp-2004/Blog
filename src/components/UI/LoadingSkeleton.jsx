import React from 'react';

const LoadingSkeleton = () => {
  return (
    <div className="glass-card" style={{ padding: '0', overflow: 'hidden' }}>
      <div className="skeleton" style={{ height: '240px', width: '100%' }} />
      <div style={{ padding: '20px' }}>
        <div className="skeleton" style={{ height: '20px', width: '30%', marginBottom: '15px' }} />
        <div className="skeleton" style={{ height: '28px', width: '80%', marginBottom: '12px' }} />
        <div className="skeleton" style={{ height: '60px', width: '100%', marginBottom: '15px' }} />
        <div className="skeleton" style={{ height: '16px', width: '50%' }} />
      </div>
    </div>
  );
};

export default LoadingSkeleton;