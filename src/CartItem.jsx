import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';
import './CartItem.css';

function CartItem({ onContinueShopping }) {
  const cart = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  // "$15" -> 15
  const price = (cost) => parseFloat(cost.replace('$', ''));
  const itemTotal = (item) => price(item.cost) * item.quantity;
  const cartTotal = cart.reduce((sum, item) => sum + itemTotal(item), 0);

  const decrease = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
    } else {
      dispatch(removeItem(item.name));
    }
  };

  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h2>Total Cart Amount: ${cartTotal}</h2>

      {cart.length === 0 && <p>Your cart is empty.</p>}

      {cart.map((item) => (
        <div key={item.name} style={{ maxWidth: '500px', margin: '20px auto', border: '1px solid #ddd', borderRadius: '10px', padding: '15px' }}>
          <img src={item.image} alt={item.name} style={{ width: '120px', height: '120px', objectFit: 'cover' }} />
          <h3>{item.name}</h3>
          <p>Unit price: {item.cost}</p>
          <div>
            <button className="pn-button" onClick={() => decrease(item)}>-</button>
            <span style={{ margin: '0 20px' }}>{item.quantity}</span>
            <button
              className="pn-button"
              onClick={() => dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }))}
            >
              +
            </button>
          </div>
          <p>Subtotal: ${itemTotal(item)}</p>
          <button onClick={() => dispatch(removeItem(item.name))}>Delete</button>
        </div>
      ))}

      <div style={{ display: 'flex', justifyContent: 'center', gap: '20px' }}>
        <button className="pn-button" onClick={onContinueShopping}>Continue Shopping</button>
        <button className="pn-button" onClick={() => alert('Coming Soon')}>Checkout</button>
      </div>
    </div>
  );
}

export default CartItem;