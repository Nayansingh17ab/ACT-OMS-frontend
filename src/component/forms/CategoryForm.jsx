import React from 'react';

export default function CategoryForm({ 
  formValues, 
  isEditMode, 
  handleInputChange, 
  handleSubmit, 
  handleResetForm 
}) {
  return (
    <div className="card form-panel" style={{ background: '#fff', borderRadius: '8px', padding: '24px', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-color)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px' }}>
        <h3 style={{ fontSize: '16px', fontWeight: '600', color: 'var(--primary)' }}>
          {isEditMode ? 'Modify Existing Category' : 'Create Category'}
        </h3>
        {isEditMode && (
          <button 
            type="button" 
            onClick={handleResetForm}
            style={{ background: 'rgba(34, 42, 69, 0.08)', border: 'none', padding: '4px 10px', borderRadius: '4px', cursor: 'pointer', fontSize: '12px', fontWeight: '600', color: 'var(--primary)' }}
          >
            Switch to Create
          </button>
        )}
      </div>
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        
        {/* Category Name Field - The Only Primary Field */}
        <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-secondary)' }}>Category Name</label>
          <input 
            type="text" 
            name="name" 
            placeholder="Enter category name"
            value={formValues.name || ''} 
            onChange={handleInputChange}
            required
            style={{ padding: '10px 12px', border: '1px solid var(--border-color)', borderRadius: '4px', outline: 'none', fontFamily: 'inherit', fontSize: '14px' }}
          />
        </div>


        {/* Submit / Reset Actions */}
        <div style={{ display: 'flex', gap: '12px', marginTop: '10px' }}>
          <button 
            type="button" 
            onClick={handleResetForm}
            style={{ flex: 1, background: 'none', border: '1px solid var(--border-color)', padding: '10px 16px', borderRadius: '4px', cursor: 'pointer', fontWeight: '500', color: 'var(--text-primary)', fontSize: '14px' }}
          >
            Clear Form
          </button>
          <button 
            type="submit" 
            style={{ flex: 1, background: isEditMode ? '#1976d2' : 'var(--accent)', color: '#fff', border: 'none', padding: '10px 16px', borderRadius: '4px', cursor: 'pointer', fontWeight: '500', fontSize: '14px', boxShadow: 'var(--shadow-sm)' }}
          >
            {isEditMode ? 'Save Changes' : 'Create Category'}
          </button>
        </div>

      </form>
    </div>
  );
}
