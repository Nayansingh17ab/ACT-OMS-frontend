import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';

export default function Signup() {
  const navigate = useNavigate();
  const [values, setValues] = useState({
    username: '',
    email: '',
    password: '',
    remember: true
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setValues({
      ...values,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate register API call
    setTimeout(() => {
      setIsSubmitting(false);
      localStorage.setItem('hasAccount', 'true');
      navigate('/');
    }, 1000);
  };

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#1A2038',
      minHeight: '100vh',
      padding: '1rem'
    }}>
      <div className="card" style={{
        maxWidth: '800px',
        width: '100%',
        minHeight: '400px',
        background: '#fff',
        borderRadius: '12px',
        display: 'flex',
        flexDirection: 'row',
        overflow: 'hidden',
        boxShadow: '0 8px 16px rgba(0,0,0,0.2)',
        flexWrap: 'wrap'
      }}>
        {/* Left Side Illustration */}
        <div style={{
          flex: '1 1 320px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '2rem',
          background: '#f4f6f9'
        }}>
          <img 
            src="/assets/images/illustrations/posting_photo.svg" 
            alt="Register" 
            style={{ width: '100%', maxWidth: '300px' }} 
          />
        </div>

        {/* Right Side Form */}
        <div style={{
          flex: '1 1 320px',
          padding: '32px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          background: 'rgba(0, 0, 0, 0.01)'
        }}>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            
            <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-secondary)' }}>Username</label>
              <input 
                type="text" 
                name="username" 
                value={values.username} 
                onChange={handleChange}
                required
                style={{ padding: '10px 12px', border: '1px solid var(--border-color)', borderRadius: '4px', outline: 'none', fontFamily: 'inherit', fontSize: '14px' }}
              />
            </div>

            <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-secondary)' }}>Email</label>
              <input 
                type="email" 
                name="email" 
                value={values.email} 
                onChange={handleChange}
                required
                style={{ padding: '10px 12px', border: '1px solid var(--border-color)', borderRadius: '4px', outline: 'none', fontFamily: 'inherit', fontSize: '14px' }}
              />
            </div>

            <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-secondary)' }}>Password</label>
              <input 
                type="password" 
                name="password" 
                value={values.password} 
                onChange={handleChange}
                required
                style={{ padding: '10px 12px', border: '1px solid var(--border-color)', borderRadius: '4px', outline: 'none', fontFamily: 'inherit', fontSize: '14px' }}
              />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '13px', color: 'var(--text-secondary)' }}>
                <input 
                  type="checkbox" 
                  name="remember" 
                  checked={values.remember} 
                  onChange={handleChange}
                  required
                  style={{ cursor: 'pointer' }}
                />
                I have read and agree to the terms of service.
              </label>
            </div>

            <button 
              type="submit" 
              disabled={isSubmitting}
              style={{ 
                marginTop: '16px', 
                background: '#1976d2', 
                color: '#fff', 
                border: 'none', 
                padding: '10px 16px', 
                borderRadius: '4px', 
                cursor: isSubmitting ? 'not-allowed' : 'pointer', 
                fontWeight: '500', 
                fontSize: '14px', 
                boxShadow: 'var(--shadow-sm)',
                opacity: isSubmitting ? 0.7 : 1
              }}
            >
              {isSubmitting ? 'Registering...' : 'Register'}
            </button>

            <div style={{ marginTop: '8px', fontSize: '14px', color: 'var(--text-secondary)' }}>
              Already have an account? 
              <NavLink to="/login" style={{ color: '#1976d2', textDecoration: 'none', marginLeft: '6px', fontWeight: '500' }}>
                Login
              </NavLink>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
