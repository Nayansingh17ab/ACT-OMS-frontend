import React from 'react';
import SearchBox from '../navbarComponents/SearchBox';
import NotificationMenu from '../navbarComponents/NotificationMenu';
import CartMenu from '../navbarComponents/CartMenu';
import ProfileMenu from '../navbarComponents/ProfileMenu';

// Reusable SVG replicas of Material Icons used in the old Topbar
const Icons = {
  Menu: () => (
    <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 0 24 24" width="24px" fill="currentColor"><path d="M0 0h24v24H0V0z" fill="none"/><path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/></svg>
  ),
  Mail: () => (
    <svg xmlns="http://www.w3.org/2000/svg" height="22px" viewBox="0 0 24 24" width="22px" fill="currentColor"><path d="M0 0h24v24H0V0z" fill="none"/><path d="M22 6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6zm-2 0l-8 5-8-5h16zm0 12H4V8l8 5 8-5v10z"/></svg>
  ),
  Web: () => (
    <svg xmlns="http://www.w3.org/2000/svg" height="22px" viewBox="0 0 24 24" width="22px" fill="currentColor"><path d="M0 0h24v24H0V0z" fill="none"/><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm-5 14H4v-4h11v4zm0-5H4V9h11v4zm5 5h-4V9h4v9z"/></svg>
  ),
  Star: () => (
    <svg xmlns="http://www.w3.org/2000/svg" height="22px" viewBox="0 0 24 24" width="22px" fill="currentColor"><path d="M0 0h24v24H0V0z" fill="none"/><path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"/></svg>
  )
};

export default function Navbar({ onToggleSidebar }) {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <button 
          className="topbar-icon-button" 
          onClick={onToggleSidebar}
          title="Toggle Sidebar Layout"
        >
          <Icons.Menu />
        </button>
        
        <div className="quick-actions">
          <button className="topbar-icon-button" title="Mailbox"><Icons.Mail /></button>
        </div>
      </div>

      <div className="topbar-right">
        <SearchBox />
        <NotificationMenu />
        <CartMenu />
        <ProfileMenu />
      </div>
    </header>
  );
}
