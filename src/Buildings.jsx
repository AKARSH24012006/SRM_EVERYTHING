import React from 'react';

const Buildings = () => {
  const buildings = [
    {
      name: 'Main Building',
      description: 'Academic Block 1',
      image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&h=300&fit=crop'
    },
    {
      name: 'Library Tower',
      description: 'Central Library',
      image: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=400&h=300&fit=crop'
    },
    {
      name: 'Auditorium',
      description: 'Main Auditorium',
      image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=300&fit=crop'
    }
  ];

  return (
    <div className="section">
      <h1>🏢 SRM Buildings</h1>
      <div className="card-grid">
        {buildings.map((building, index) => (
          <div key={index} className="card">
            <img src={building.image} alt={building.name} className="srm-image" />
            <h3>{building.name}</h3>
            <p>{building.description}</p>
            <button className="btn">View Details</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Buildings;