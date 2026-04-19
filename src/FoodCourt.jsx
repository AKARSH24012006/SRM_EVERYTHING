import React from 'react';

const FoodCourt = () => {
  const foodItems = [
    {
      name: 'SRM Java Biryani',
      price: '₹120',
      image: 'https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400&h=300&fit=crop'
    },
    {
      name: 'Dosa Corner',
      price: '₹60',
      image: 'https://images.unsplash.com/photo-1579586140626-0a78b4b2ee9f?w=400&h=300&fit=crop'
    },
    {
      name: 'Chinese Wok',
      price: '₹150',
      image: 'https://images.unsplash.com/photo-1581637685570-1c7f280efcad?w=400&h=300&fit=crop'
    }
  ];

  return (
    <div className="section">
      <h1>🍽️ SRM Food Court</h1>
      <p style={{textAlign: 'center', color: '#666', fontSize: '1.2rem'}}>
        SRM Java - Your favorite campus food destination!
      </p>
      <div className="card-grid">
        {foodItems.map((item, index) => (
          <div key={index} className="card">
            <img src={item.image} alt={item.name} className="srm-image" />
            <h3>{item.name}</h3>
            <p style={{fontSize: '1.5rem', color: '#e74c3c', fontWeight: 'bold'}}>
              {item.price}
            </p>
            <button className="btn">Order Now</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FoodCourt;