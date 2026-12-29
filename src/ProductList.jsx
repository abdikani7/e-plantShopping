import React, { useState } from 'react';
import './ProductList.css';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';

function ProductList({ onHomeClick }) {
  const [showCart, setShowCart] = useState(false);
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const isAdded = (name) => cartItems.some((item) => item.name === name);
    const linkStyle = {
    background: 'none', border: 'none', color: 'white',
    fontSize: '20px', cursor: 'pointer',
  };

  return (
    <div>
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#4caf50', color: 'white', padding: '15px 30px', position: 'sticky', top: 0, zIndex: 10 }}>
        <h2>Paradise Nursery</h2>
        <div style={{ display: 'flex', gap: '30px' }}>
          <button style={linkStyle} onClick={onHomeClick}>Home</button>
          <button style={linkStyle} onClick={() => setShowCart(false)}>Plants</button>
          <button style={linkStyle} onClick={() => setShowCart(true)}>
            Cart 🛒 ({totalItems})
          </button>
        </div>
      </nav>

      {showCart ? (
        <CartItem onContinueShopping={() => setShowCart(false)} />
      ) : (
        <div style={{ padding: '20px' }}>
          {plantsArray.map((group) => (
            <section key={group.category}>
              <h2 style={{ textAlign: 'center', margin: '30px 0' }}>{group.category}</h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '20px' }}>
                {group.plants.map((plant) => (
                  <div key={plant.name} style={{ width: '250px', border: '1px solid #ddd', borderRadius: '10px', padding: '15px', textAlign: 'center' }}>
                    <img src={plant.image} alt={plant.name} style={{ width: '100%', height: '180px', objectFit: 'cover' }} />
                    <h3>{plant.name}</h3>
                    <p>{plant.description}</p>
                    <p><strong>{plant.cost}</strong></p>
                    <button
                      className="pn-button"
                      disabled={isAdded(plant.name)}
                      style={{ opacity: isAdded(plant.name) ? 0.5 : 1 }}
                      onClick={() => dispatch(addItem(plant))}
                    >
                      {isAdded(plant.name) ? 'Added to Cart' : 'Add to Cart'}
                    </button>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}

export default ProductList;