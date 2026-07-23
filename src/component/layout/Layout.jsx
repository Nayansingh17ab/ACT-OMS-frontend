import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import './layout.css';

export default function Layout() {
  const [isCompact, setIsCompact] = useState(false);
  const location = useLocation();

  // Determine active menu item based on current URL path
  const getActiveMenuName = () => {
    switch (location.pathname) {
      case '/products':
        return 'Product';
      case '/roles':
        return 'Role';
      case '/categories':
        return 'Categories';
      case '/dashboard':
      default:
        return 'Dashboard';
    }
  };

  const handleToggleSidenav = () => {
    setIsCompact(!isCompact);
  };

  return (
    <div className="dashboard-layout">
      {/* Sidebar Navigation */}
      <Sidebar
        isCompact={isCompact}
        onToggleSidenav={handleToggleSidenav}
        activeMenu={getActiveMenuName()}
      />

      {/* Main Viewport Shell */}
      <main className="main-viewport">
        {/* Topbar Header */}
        <Navbar onToggleSidebar={handleToggleSidenav} />

        {/* Dashboard Content Container */}
        <div className="content-body">
          <Outlet />
        </div>

        {/* Footer */}
        <footer className="footer">
          <div>© {new Date().getFullYear()} ACT OMS</div>
          <div className="footer-links">
            <a href="#" className="footer-link">Support</a>
            <a href="#" className="footer-link">Documentation</a>
          </div>
        </footer>
      </main>
    </div>
  );
}
