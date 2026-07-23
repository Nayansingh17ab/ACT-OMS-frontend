import React, { useEffect, useState } from 'react';

// Icons for different snackbar types
const SuccessIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 0 24 24" width="24px" fill="currentColor"><path d="M0 0h24v24H0V0z" fill="none"/><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
);

const ErrorIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 0 24 24" width="24px" fill="currentColor"><path d="M0 0h24v24H0V0z" fill="none"/><path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z"/></svg>
);

export default function Snackbar({ message, type = 'success', isOpen, onClose, autoHideDuration = 3000 }) {
  const [visible, setVisible] = useState(false);
  const [render, setRender] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setRender(true);
      setTimeout(() => setVisible(true), 50); // Small delay for CSS transition

      const timer = setTimeout(() => {
        handleClose();
      }, autoHideDuration);

      return () => clearTimeout(timer);
    } else {
      handleClose();
    }
  }, [isOpen, autoHideDuration]);

  const handleClose = () => {
    setVisible(false);
    setTimeout(() => {
      setRender(false);
      if (onClose) onClose();
    }, 300); // Wait for transition out
  };

  if (!render) return null;

  // Determine styles based on type
  const isError = type === 'error';
  const bgColor = isError ? '#ffebee' : '#e8f5e9';
  const textColor = isError ? '#c62828' : '#2e7d32';
  const borderColor = isError ? '#ffcdd2' : '#c8e6c9';

  return (
    <div style={{
      position: 'fixed',
      top: '30px',
      left: '50%',
      transform: visible ? 'translate(-50%, 0)' : 'translate(-50%, -20px)',
      opacity: visible ? 1 : 0,
      background: bgColor,
      color: textColor,
      border: `1px solid ${borderColor}`,
      padding: '12px 24px',
      borderRadius: '8px',
      boxShadow: '0 8px 24px rgba(0,0,0,0.1)',
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      zIndex: 9999,
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      pointerEvents: visible ? 'auto' : 'none'
    }}>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        {isError ? <ErrorIcon /> : <SuccessIcon />}
      </div>
      <span style={{ fontWeight: '500', fontSize: '14px' }}>{message}</span>
      <button 
        onClick={handleClose}
        style={{
          background: 'none',
          border: 'none',
          color: 'inherit',
          opacity: 0.7,
          cursor: 'pointer',
          padding: '4px',
          marginLeft: '8px',
          display: 'flex',
          alignItems: 'center'
        }}
      >
        <svg xmlns="http://www.w3.org/2000/svg" height="18px" viewBox="0 0 24 24" width="18px" fill="currentColor"><path d="M0 0h24v24H0V0z" fill="none"/><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41z"/></svg>
      </button>
    </div>
  );
}
