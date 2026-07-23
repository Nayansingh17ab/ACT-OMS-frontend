import React, { useState } from 'react';
import { Link } from 'react-router-dom';

// Reusable SVG replicas of Material Icons used in the Sidenav Menu
const Icons = {
  Dashboard: () => (
    <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 0 24 24" width="20px" fill="currentColor"><path d="M0 0h24v24H0V0z" fill="none"/><path d="M4 13h6c.55 0 1-.45 1-1V4c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v8c0 .55.45 1 1 1zm0 8h6c.55 0 1-.45 1-1v-4c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v4c0 .55.45 1 1 1zm10 0h6c.55 0 1-.45 1-1v-8c0-.55-.45-1-1-1h-6c-.55 0-1 .45-1 1v8c0 .55.45 1 1 1zm0-18v4c0 .55.45 1 1 1h6c.55 0 1-.45 1-1V4c0-.55-.45-1-1-1h-6c-.55 0-1 .45-1 1z"/></svg>
  ),
  Settings: () => (
    <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 0 24 24" width="20px" fill="currentColor"><path d="M0 0h24v24H0V0z" fill="none"/><path d="M19.43 12.98c.04-.32.07-.64.07-.98 0-.34-.03-.66-.07-.98l2.11-1.65c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.3-.61-.22l-2.49 1c-.52-.4-1.08-.73-1.69-.98l-.38-2.65C14.46 2.18 14.25 2 14 2h-4c-.25 0-.46.18-.49.42l-.38 2.65c-.61.25-1.17.59-1.69.98l-2.49-1c-.23-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64l2.11 1.65c-.04.32-.07.65-.07.98 0 .33.03.66.07.98l-2.11 1.65c-.19.15-.24.42-.12.64l2 3.46c.12.22.39.3.61.22l2.49-1c.52.4 1.08.73 1.69.98l.38 2.65c.03.24.24.42.49.42h4c.25 0 .46-.18.49-.42l.38-2.65c.61-.25 1.17-.59 1.69-.98l2.49 1c.23.09.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64l-2.11-1.65zM12 15.5c-1.93 0-3.5-1.57-3.5-3.5s1.57-3.5 3.5-3.5 3.5 1.57 3.5 3.5-1.57 3.5-3.5 3.5z"/></svg>
  ),
  ChevronRight: () => (
    <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 0 24 24" width="20px" fill="currentColor"><path d="M0 0h24v24H0V0z" fill="none"/><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6-6-6z"/></svg>
  )
};

export default function Sidebar({ isCompact, onToggleSidenav, activeMenu }) {
  // Track open states for Master Menu dropdowns
  const [openSubmenus, setOpenSubmenus] = useState({
    master: true // Default open for premium visual layout
  });

  const toggleSubmenu = (menuKey) => {
    setOpenSubmenus(prev => ({
      ...prev,
      [menuKey]: !prev[menuKey]
    }));
  };

  // Restructured with dynamic expandable Master Menu
  const navigations = [
    { name: "Dashboard", icon: <Icons.Dashboard />, path: "/dashboard" },
    { label: "Master Menu", type: "label" },
    {
      name: "Master",
      icon: <Icons.Settings />,
      menuKey: "master",
      children: [
        { name: "Categories", path: "/categories" },
        { name: "Product", path: "/products" },
        { name: "Role", path: "/roles" }
      ]
    }
  ];

  return (
    <aside className={`sidebar ${isCompact ? 'compact' : ''}`}>
      <div className="brand">
        <div className="brand-logo-container">
          <span className="brand-logo">A</span>
          <span className="brand-name">Act-OMS</span>
        </div>
        
        <div className="sidenav-toggle-container">
          <label className="toggle-switch">
            <input 
              type="checkbox" 
              checked={isCompact} 
              onChange={onToggleSidenav} 
            />
            <span className="toggle-slider"></span>
          </label>
        </div>
      </div>

      <div className="navigation-menu sidebar-scroll">
        {navigations.map((item, idx) => {
          if (item.type === 'label') {
            return <div key={idx} className="nav-label">{item.label}</div>;
          }

          if (item.children) {
            const isOpen = openSubmenus[item.menuKey];
            // Check if active view matches any child in this master dropdown
            const isChildActive = item.children.some(c => activeMenu === c.name);

            return (
              <div key={idx} className="nav-item">
                <div 
                  className={`nav-link ${isChildActive ? 'active' : ''}`}
                  onClick={() => toggleSubmenu(item.menuKey)}
                >
                  <span className="nav-icon">{item.icon}</span>
                  <span className="nav-text">{item.name}</span>
                  <span className={`nav-arrow ${isOpen ? 'open' : ''}`}>
                    <Icons.ChevronRight />
                  </span>
                </div>
                
                <div className={`submenu ${isOpen ? 'open' : ''}`}>
                  {item.children.map((child, cIdx) => {
                    const isActive = activeMenu === child.name;
                    return (
                      <div key={cIdx} className="nav-item">
                        <Link 
                          to={child.path} 
                          className={`nav-link ${isActive ? 'active' : ''}`}
                          style={{ paddingLeft: '24px' }}
                        >
                          <span className="nav-bullet"></span>
                          <span className="nav-text">{child.name}</span>
                        </Link>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          }

          const isActive = activeMenu === item.name;

          return (
            <div key={idx} className="nav-item">
              <Link 
                to={item.path} 
                className={`nav-link ${isActive ? 'active' : ''}`}
              >
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-text">{item.name}</span>
              </Link>
            </div>
          );
        })}
      </div>
    </aside>
  );
}
