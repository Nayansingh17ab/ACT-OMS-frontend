import React, { useState, useEffect } from 'react';
import CategoryForm from '../component/forms/CategoryForm';
import { CategoryService } from '../services/categoryService';
import Snackbar from '../component/common/Snackbar';

export default function Categories() {
  // Initialize to an empty array (no dummy data)
  const [categories, setCategories] = useState([]);
  
  // Helper to format date to Indian format DD-MM-YYYY
  const formatDate = (dateString) => {
    if (!dateString) return '—';
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString; // fallback for unparseable dates
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  };
  const [showForm, setShowForm] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [activeId, setActiveId] = useState(null);
  
  // Custom snackbar state
  const [snackbar, setSnackbar] = useState({ open: false, message: '', type: 'success' });
  const showSnackbar = (message, type = 'success') => {
    setSnackbar({ open: true, message, type });
  };
  
  const [backendStatus, setBackendStatus] = useState('Checking connection...');
  const [isLoading, setIsLoading] = useState(false);

  const loadCategories = async () => {
    setIsLoading(true);
    try {
      const data = await CategoryService.getAllCategories();
      setCategories(data || []);
      const status = await CategoryService.checkConnection();
      setBackendStatus(`Connected: "${status}"`);
    } catch (error) {
      setBackendStatus('Disconnected (Check Spring Boot & CORS)');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const initialCreateValues = {
    name: '',
    modified_by: '',
    modified_on: ''
  };

  const [formValues, setFormValues] = useState(initialCreateValues);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormValues(prev => ({ ...prev, [name]: value }));
  };

  const handleResetForm = () => {
    setIsEditMode(false);
    setActiveId(null);
    setFormValues(initialCreateValues);
    setShowForm(false);
  };

  const handleOpenCreateForm = () => {
    setIsEditMode(false);
    setActiveId(null);
    setFormValues(initialCreateValues);
    setShowForm(true);
  };

  const handleOpenEditForm = (category) => {
    setIsEditMode(true);
    setActiveId(category.id || category.categoryId || category.category_id);
    setFormValues({
      name: category.name || category.categoryName || '',
      modified_by: category.modified_by || category.modifiedBy || '',
      modified_on: (category.modified_on || category.modifiedOn) ? new Date(category.modified_on || category.modifiedOn).toISOString().split('T')[0] : ''
    });
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formValues.name.trim()) {
      showSnackbar('Please fill out the Category Name.', 'error');
      return;
    }

    const payload = { categoryName: formValues.name };

    try {
      if (isEditMode) {
        await CategoryService.updateCategory(activeId, payload);
        showSnackbar('Category successfully modified!', 'success');
      } else {
        const response = await CategoryService.createCategory(payload);
        showSnackbar(`Category '${response.categoryName || response.name}' created successfully!`, 'success');
      }
      handleResetForm();
      loadCategories(); // Refresh the list
    } catch (error) {
      // If error message is provided from API, show it, else fallback
      showSnackbar(error.message || 'Failed to communicate with the server.', 'error');
    }
  };

  const handleDelete = async (id) => {
    try {
      await CategoryService.deleteCategory(id);
      showSnackbar('Category deleted successfully', 'error'); // Using error type to trigger the red color scheme for deletion
      if (activeId === id) handleResetForm();
      loadCategories(); // Refresh the list
    } catch (error) {
      showSnackbar(error.message || 'Failed to delete category.', 'error');
    }
  };

  return (
    <div className="categories-view" style={{ maxWidth: showForm ? '600px' : '100%', margin: '0 auto', transition: 'var(--transition-smooth)' }}>
      
      {/* Header controls (only show header if NOT displaying empty-state landing, or adapt dynamically) */}
      <div className="categories-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <h2 style={{ fontSize: '22px', fontWeight: '500', color: 'var(--primary)' }}>Product Categories</h2>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
            {showForm ? (isEditMode ? 'Modify properties of category' : 'Configure and create a new category') : 'Overview of all category records'}
          </p>
        </div>

        {/* Dynamic button: Add Category vs Back to List (hidden if empty state is showing list buttons) */}
        {!showForm && categories.length > 0 && (
          <button 
            className="btn-create" 
            onClick={handleOpenCreateForm}
            style={{ background: 'var(--accent)', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '4px', cursor: 'pointer', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '8px', boxShadow: '0 2px 4px rgba(255, 61, 87, 0.2)' }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 0 24 24" width="20px" fill="currentColor"><path d="M0 0h24v24H0V0z" fill="none"/><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg>
            Add Category
          </button>
        )}

        {showForm && (
          <button 
            onClick={handleResetForm}
            style={{ background: 'rgba(34, 42, 69, 0.08)', border: 'none', padding: '8px 16px', borderRadius: '4px', cursor: 'pointer', fontSize: '13px', fontWeight: '600', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '6px' }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 0 24 24" width="20px" fill="currentColor"><path d="M0 0h24v24H0V0z" fill="none"/><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>
            Back to List
          </button>
        )}
      </div>

      {/* VIEW TOGGLE LAYER */}
      {!showForm ? (
        
        categories.length === 0 ? (
          
          /* VIEW 1: Beautiful Empty State Illustration */
          <div className="card empty-state" style={{ background: '#fff', borderRadius: '8px', padding: '48px 24px', textAlign: 'center', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            {/* SVG empty folder illustration */}
            <div style={{ color: 'var(--text-muted)', marginBottom: '20px' }}>
              <svg xmlns="http://www.w3.org/2000/svg" height="80px" viewBox="0 0 24 24" width="80px" fill="currentColor" style={{ opacity: 0.25 }}>
                <path d="M0 0h24v24H0V0z" fill="none"/>
                <path d="M9.17 6l2 2H20v10H4V6h5.17M10 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z"/>
              </svg>
            </div>
            
            <h3 style={{ fontSize: '18px', fontWeight: '600', color: 'var(--primary)', marginBottom: '8px' }}>Category List is Empty</h3>
            
            <div style={{ padding: '8px 16px', background: backendStatus.startsWith('Connected') ? '#e8f5e9' : '#ffebee', color: backendStatus.startsWith('Connected') ? '#2e7d32' : '#c62828', borderRadius: '4px', fontSize: '12px', fontWeight: '600', marginBottom: '16px', border: `1px solid ${backendStatus.startsWith('Connected') ? '#c8e6c9' : '#ffcdd2'}` }}>
              Backend Status: {backendStatus}
            </div>

            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', maxWidth: '360px', margin: '0 auto 24px' }}>
              No categories have been retrieved from the database yet. Create your first category record below.
            </p>
            
            <button 
              className="btn-create" 
              onClick={handleOpenCreateForm}
              style={{ background: 'var(--accent)', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: '4px', cursor: 'pointer', fontWeight: '600', display: 'inline-flex', alignItems: 'center', gap: '8px', boxShadow: '0 4px 10px rgba(255, 61, 87, 0.2)' }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 0 24 24" width="20px" fill="currentColor"><path d="M0 0h24v24H0V0z" fill="none"/><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg>
              Add Your First Category
            </button>
          </div>
          
        ) : (
          
          /* VIEW 2: Categories Database Directory List Table (visible when items > 0) */
          <div className="card table-panel" style={{ background: '#fff', borderRadius: '8px', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-color)', overflow: 'hidden' }}>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '14px' }}>
                <thead>
                  <tr style={{ background: 'var(--bg-default)', borderBottom: '1px solid var(--border-color)' }}>
                    <th style={{ padding: '12px 16px', fontWeight: '600' }}>S.No.</th>
                    <th style={{ padding: '12px 16px', fontWeight: '600' }}>Name</th>
                    <th style={{ padding: '12px 16px', fontWeight: '600' }}>Created By</th>
                    <th style={{ padding: '12px 16px', fontWeight: '600' }}>Created On</th>
                    <th style={{ padding: '12px 16px', fontWeight: '600' }}>Modified By</th>
                    <th style={{ padding: '12px 16px', fontWeight: '600' }}>Modified On</th>
                    <th style={{ padding: '12px 16px', fontWeight: '600', textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {categories.map((category, index) => (
                    <tr key={category.id || category.categoryId || category.category_id || index} style={{ borderBottom: '1px solid var(--border-color)' }} className="table-row">
                      <td style={{ padding: '12px 16px', fontWeight: '600', color: 'var(--primary)' }}>{index + 1}</td>
                      <td style={{ padding: '12px 16px', fontWeight: '500' }}>{category.name || category.categoryName}</td>
                      <td style={{ padding: '12px 16px', color: 'var(--text-secondary)' }}>{category.created_by || category.createdBy || '—'}</td>
                      <td style={{ padding: '12px 16px', color: 'var(--text-secondary)' }}>{formatDate(category.created_on || category.createdOn)}</td>
                      <td style={{ padding: '12px 16px', color: 'var(--text-secondary)' }}>{category.modified_by || category.modifiedBy || '—'}</td>
                      <td style={{ padding: '12px 16px', color: 'var(--text-secondary)' }}>{formatDate(category.modified_on || category.modifiedOn)}</td>
                      <td style={{ padding: '12px 16px', textAlign: 'right' }}>
                        <div style={{ display: 'inline-flex', gap: '8px' }}>
                          <button 
                            onClick={() => handleOpenEditForm(category)}
                            style={{ background: 'none', border: 'none', color: '#1976d2', cursor: 'pointer', padding: '4px' }}
                            title="Modify Record"
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 0 24 24" width="20px" fill="currentColor"><path d="M0 0h24v24H0V0z" fill="none"/><path d="M14.06 9.02l.92.92L5.92 19H5v-.92l9.06-9.06M17.66 3c-.25 0-.51.1-.7.29l-1.83 1.83 3.75 3.75 1.83-1.83c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29zm-3.6 3.19L3 17.25V21h3.75L17.81 9.94l-3.75-3.75z"/></svg>
                          </button>
                          <button 
                            onClick={() => handleDelete(category.id || category.categoryId || category.category_id)}
                            style={{ background: 'none', border: 'none', color: 'var(--accent)', cursor: 'pointer', padding: '4px' }}
                            title="Delete Record"
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 0 24 24" width="20px" fill="currentColor"><path d="M0 0h24v24H0V0z" fill="none"/><path d="M16 9v10H8V9h8m-1.5-6h-5l-1 1H5v2h14V4h-3.5l-1-1zM18 7H6v12c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7z"/></svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          
        )

      ) : (

        /* VIEW 3: Dynamic Conditional Form */
        <CategoryForm 
          formValues={formValues}
          isEditMode={isEditMode}
          handleInputChange={handleInputChange}
          handleSubmit={handleSubmit}
          handleResetForm={handleResetForm}
        />
        
      )}

      {/* Global Snackbar Notification */}
      <Snackbar 
        isOpen={snackbar.open} 
        message={snackbar.message} 
        type={snackbar.type} 
        onClose={() => setSnackbar(prev => ({ ...prev, open: false }))} 
      />
    </div>
  );
}
