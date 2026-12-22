import React, { useState } from 'react';
import { X, ShoppingBag, ArrowRight, Tag } from 'lucide-react';
export default function CartDrawer({isOpen,onClose,cart,onChangeQty,onRemove,onCheckout,currentUser,registeredUsers,onOpenLogin}) {
  const [codeInput, setCodeInput] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(null);
  const [codeMessage, setCodeMessage] = useState({ type: '', text: '' });
  if (!isOpen) return null;
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const handleApplyCode = (e) => {
    e.preventDefault();
    const cleanCode = codeInput.trim().toUpperCase();
    if (!currentUser) {
      setCodeMessage({ type: 'error', text: 'សូមចូលគណនី (Login) ជាមុនសិន!' });
      return;
    }
    const owner = registeredUsers.find((u) => u.promoCode.toUpperCase() === cleanCode);
    if (!owner) {
      setAppliedDiscount(null);
      setCodeMessage({ type: 'error', text: 'លេខកូដនេះមិនត្រឹមត្រូវទេ!' });
      return;
    }
    if (owner.id !== currentUser.id && currentUser.role !== 'admin') {
      setAppliedDiscount(null);
      setCodeMessage({ type: 'error', text: `លេខកូដ "${cleanCode}" មិនមែនជារបស់គណនី ${currentUser.name} ទេ!` });
      return;
    }
    setAppliedDiscount({ code: owner.promoCode, percent: owner.discountPercent });
    setCodeMessage({ type: 'success', text: `បានប្រើកូដ ${owner.promoCode} (បញ្ចុះ ${owner.discountPercent}%)` });
  };
  const discountAmount = appliedDiscount ? Math.round((subtotal * appliedDiscount.percent) / 100) : 0;
  const finalTotal = Math.max(0, subtotal - discountAmount);
  return (
    <>
      <div className="overlay" onClick={onClose} />
      <div className="drawer">
        <div className="drawer-header">
          <h3>Shopping Cart</h3>
          <button className="close-btn" onClick={onClose}><X size={20} /></button>
        </div>
        <div className="drawer-body">
          {cart.length === 0 ? (
            <div className="cart-empty">
              <ShoppingBag size={42} style={{ opacity: 0.35 }} />
              <p>Your cart is empty</p>
            </div>
          ) : (
            <>
              {cart.map((item) => (
                <div className="cart-item" key={item.id}>
                  <img src={item.image} alt={item.name} />
                  <div className="cart-item-info">
                    <div className="cart-item-title">{item.khmer} ({item.name})</div>
                    <div className="cart-item-price">{item.price.toLocaleString()} KHR</div>
                    <div className="qty-controls">
                      <button className="qty-btn" onClick={() => onChangeQty(item.id, -1)}>-</button>
                      <span style={{ fontSize: '13px', fontWeight: 700 }}>{item.qty}</span>
                      <button className="qty-btn" onClick={() => onChangeQty(item.id, 1)}>+</button>
                    </div>
                  </div>
                  <button className="remove-link" onClick={() => onRemove(item.id)}>Remove</button>
                </div>
              ))}
              <div className="promo-box">
                <label className="promo-label"><Tag size={14} /><span>លេខកូដតាមគណនី (User Code)</span></label>
                {currentUser ? (
                  <p className="promo-hint">គណនី៖ <strong>{currentUser.name}</strong> (កូដ៖ <strong>{currentUser.promoCode}</strong>)</p>
                ) : (
                  <p className="promo-hint">មិនទាន់ចូលគណនីទេ។ <button type="button" className="inline-link-btn" onClick={onOpenLogin}>ចូលគណនី</button></p>
                )}
                <form onSubmit={handleApplyCode} className="promo-form">
                  <input type="text" placeholder="វាយលេខកូដរបស់អ្នក..." value={codeInput} onChange={(e) => setCodeInput(e.target.value)} />
                  <button type="submit" className="btn-gold promo-apply-btn">Apply</button>
                </form>
                {codeMessage.text && <p className={`promo-msg ${codeMessage.type}`}>{codeMessage.text}</p>}
              </div>
            </>
          )}
        </div>
        {cart.length > 0 && (
          <div className="drawer-footer">
            <div className="cart-summary-line"><span>Subtotal</span><span>{subtotal.toLocaleString()} KHR</span></div>
            {appliedDiscount && (
              <div className="cart-summary-line discount-line">
                <span>Discount ({appliedDiscount.code} -{appliedDiscount.percent}%)</span>
                <span>-{discountAmount.toLocaleString()} KHR</span>
              </div>
            )}
            <div className="cart-total-row"><span>Total</span><span>{finalTotal.toLocaleString()} KHR</span></div>
            <button className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}
              onClick={() => { setCodeInput(''); setAppliedDiscount(null); setCodeMessage({ type: '', text: '' }); onCheckout(finalTotal); }}>
              <span>Checkout</span><ArrowRight size={16} />
            </button>
          </div>
        )}
      </div>
    </>
  );
}
