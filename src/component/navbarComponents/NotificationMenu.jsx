import React, { useState, useRef, useEffect } from 'react';

const BellIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" height="22px" viewBox="0 0 24 24" width="22px" fill="currentColor"><path d="M0 0h24v24H0V0z" fill="none"/><path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2zm-2 1H8v-6c0-2.48 1.51-4.5 4-4.5s4 2.02 4 4.5v6z"/></svg>
);

export default function NotificationMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="notification-menu-container" ref={menuRef} style={{ position: 'relative' }}>
      <button 
        className="topbar-icon-button badge-container" 
        title="Notifications"
        onClick={() => setIsOpen(!isOpen)}
      >
        <BellIcon />
        <span className="badge">3</span>
      </button>

      {isOpen && (
        <div className="dropdown-menu" style={{ width: '300px', padding: '0', right: 0, top: '48px', cursor: 'default' }}>
          <div style={{ padding: '16px', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h4 style={{ margin: 0, fontSize: '15px' }}>Notifications</h4>
            <span style={{ fontSize: '12px', background: 'var(--accent)', color: 'white', padding: '2px 8px', borderRadius: '12px' }}>3 New</span>
          </div>
          
          <div className="notification-items" style={{ maxHeight: '300px', overflowY: 'auto' }}>
            {/* Dummy Notification Item 1 */}
            <div className="dropdown-item" style={{ padding: '12px 16px', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', borderBottom: '1px solid var(--border-color)' }}>
              <div style={{ fontWeight: '500', fontSize: '13px', marginBottom: '4px' }}>New Order Received</div>
              <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Order #1234 has been placed successfully.</div>
              <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '6px' }}>2 minutes ago</div>
            </div>

            {/* Dummy Notification Item 2 */}
            <div className="dropdown-item" style={{ padding: '12px 16px', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', borderBottom: '1px solid var(--border-color)' }}>
              <div style={{ fontWeight: '500', fontSize: '13px', marginBottom: '4px' }}>Server Alert</div>
              <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>CPU usage exceeded 90% threshold.</div>
              <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '6px' }}>1 hour ago</div>
            </div>

            {/* Dummy Notification Item 3 */}
            <div className="dropdown-item" style={{ padding: '12px 16px', display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
              <div style={{ fontWeight: '500', fontSize: '13px', marginBottom: '4px' }}>System Update</div>
              <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>System maintenance scheduled for tonight.</div>
              <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '6px' }}>3 hours ago</div>
            </div>
          </div>

          <div style={{ borderTop: '1px solid var(--border-color)', padding: '12px', textAlign: 'center' }}>
            <button style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', fontSize: '13px', fontWeight: '500' }}>
              View All Notifications
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
