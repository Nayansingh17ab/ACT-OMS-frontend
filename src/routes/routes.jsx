import React from 'react';
import { Navigate } from 'react-router-dom';
import Layout from '../component/layout/Layout';
import Categories from '../views/Categories';
import Login from '../views/Login';
import Signup from '../views/Signup';

// Simple fallback component for dashboard landing page
const Dashboard = () => (
  <div className="welcome-card">
    <h1>Dashboard</h1>
    <p style={{ color: 'var(--text-secondary)' }}>
      Welcome to your main ACT-OMS dashboard. Managing inventory and controls made simple.
    </p>
    <div style={{ marginTop: '16px' }}>
      <span style={{ background: 'var(--accent)', color: '#fff', padding: '6px 16px', borderRadius: '4px', fontSize: '13px', fontWeight: '500' }}>
        Hiiii
      </span>
    </div>
  </div>
);

// Fallback component for Product View
const Product = () => (
  <div className="welcome-card">
    <h1>Product Directory</h1>
    <p style={{ color: 'var(--text-secondary)' }}>
      This represents the placeholder view for the Product management console. Connects directly to product listing APIs in the future.
    </p>
  </div>
);

// Fallback component for Role View
const Role = () => (
  <div className="welcome-card">
    <h1>Role & Permissions</h1>
    <p style={{ color: 'var(--text-secondary)' }}>
      This represents the placeholder view for User Roles and Authentication levels configuration.
    </p>
  </div>
);

const LandingRedirect = () => {
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
  const hasAccount = localStorage.getItem('hasAccount') === 'true';

  if (isLoggedIn) {
    return <Navigate to="dashboard" replace />;
  } else if (hasAccount) {
    return <Navigate to="/login" replace />;
  } else {
    return <Navigate to="/signup" replace />;
  }
};

const routes = [
  { path: '/login', element: <Login /> },
  { path: '/signup', element: <Signup /> },
  {
    path: '/',
    element: <Layout />,
    children: [
      { path: '', element: <LandingRedirect /> },
      { path: 'dashboard', element: <Dashboard /> },
      { path: 'products', element: <Product /> },
      { path: 'roles', element: <Role /> },
      { path: 'categories', element: <Categories /> },
      { path: '*', element: <Navigate to="dashboard" replace /> }
    ]
  }
];

export default routes;
