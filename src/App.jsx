import React, { useState } from 'react';
import ProductList from './ProductList';
import AboutUs from './AboutUs';
import './App.css';

function App() {
  const [showProductList, setShowProductList] = useState(false);

  if (showProductList) {
    return <ProductList onHomeClick={() => setShowProductList(false)} />;
  }

  return (
    <div className="pn-landing">
      <div className="pn-intro">
        <h1>Paradise Nursery</h1>
        <p>Where Green Meets Serenity</p>
        <button className="pn-button" onClick={() => setShowProductList(true)}>
          Get Started
        </button>
      </div>
      <div className="pn-about">
        <AboutUs />
      </div>
    </div>
  );
}

export default App;