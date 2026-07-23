import React, { useState, useRef, useEffect } from 'react';

const CartIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" height="22px" viewBox="0 0 24 24" width="22px" fill="currentColor"><path d="M0 0h24v24H0V0z" fill="none"/><path d="M15.55 13c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.37-.66-.11-1.48-.87-1.48H5.21l-.94-2H1v2h2l3.6 7.59-1.35 2.44C4.52 15.37 5.48 17 7 17h12v-2H7l1.1-2h7.45zM6.16 5h12.15l-2.76 5H8.53L6.16 5zM7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zm10 0c-1.1 0-1.99.9-1.99 2s.9 2 1.99 2 2-.9 2-2-.9-2-2-2z"/></svg>
);

export default function CartMenu() {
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
    <div className="cart-menu-container" ref={menuRef} style={{ position: 'relative' }}>
      <button 
        className="topbar-icon-button badge-container" 
        title="Cart"
        onClick={() => setIsOpen(!isOpen)}
      >
        <CartIcon />
        <span className="badge">5</span>
      </button>

      {isOpen && (
        <div className="dropdown-menu" style={{ width: '280px', padding: '16px', right: 0, top: '48px', cursor: 'default' }}>
          <h4 style={{ margin: '0 0 12px 0', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>Shopping Cart</h4>
          
          <div className="cart-items" style={{ maxHeight: '250px', overflowY: 'auto' }}>
            {/* Dummy Cart Item */}
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '12px' }}>
              <div style={{ width: '40px', height: '40px', backgroundColor: 'var(--bg-default)', borderRadius: '4px', marginRight: '12px' }}></div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '13px', fontWeight: '500' }}>Product Name</div>
                <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>$150.00 x 1</div>
              </div>
            </div>
            
             {/* Dummy Cart Item */}
             <div style={{ display: 'flex', alignItems: 'center', marginBottom: '12px' }}>
              <div style={{ width: '40px', height: '40px', backgroundColor: 'var(--bg-default)', borderRadius: '4px', marginRight: '12px' }}></div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '13px', fontWeight: '500' }}>Another Product</div>
                <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>$45.00 x 2</div>
              </div>
            </div>
          </div>

          <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '12px', marginTop: '8px', display: 'flex', justifyContent: 'space-between', fontWeight: 'bold' }}>
            <span>Total:</span>
            <span>$240.00</span>
          </div>

          <button className="btn-primary" style={{ width: '100%', marginTop: '12px', padding: '8px', borderRadius: '4px', border: 'none', background: 'var(--primary)', color: 'white', cursor: 'pointer' }}>
            Checkout
          </button>
        </div>
      )}
    </div>
  );
}
