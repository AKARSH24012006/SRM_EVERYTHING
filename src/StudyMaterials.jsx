import React from 'react';

const StudyMaterials = () => {
  const materials = [
    {
      subject: 'Data Structures',
      type: 'PDF Notes',
      professor: 'Dr. Rajesh Kumar',
      size: '2.3 MB'
    },
    {
      subject: 'Machine Learning',
      type: 'Video Lectures',
      professor: 'Prof. Anjali Sharma',
      size: '450 MB'
    },
    {
      subject: 'Database Systems',
      type: 'Question Bank',
      professor: 'Dr. Vijay Singh',
      size: '1.8 MB'
    }
  ];

  return (
    <div className="section">
      <h1>📚 Study Materials</h1>
      <div className="card-grid">
        {materials.map((material, index) => (
          <div key={index} className="card">
            <div style={{fontSize: '3rem', marginBottom: '1rem'}}>
              📖
            </div>
            <h3>{material.subject}</h3>
            <p><strong>Type:</strong> {material.type}</p>
            <p><strong>Professor:</strong> {material.professor}</p>
            <p><strong>Size:</strong> {material.size}</p>
            <button className="btn">📥 Download</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudyMaterials;