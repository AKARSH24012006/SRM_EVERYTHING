import React from 'react';

const Professors = () => {
  const professors = [
    {
      name: 'Dr. Rajesh Kumar',
      dept: 'Computer Science',
      room: 'Block 1, Room 204',
      email: 'rajesh.k@srmist.edu.in',
      expertise: 'AI & Machine Learning'
    },
    {
      name: 'Prof. Anjali Sharma',
      dept: 'Information Technology',
      room: 'Block 2, Room 115',
      email: 'anjali.s@srmist.edu.in',
      expertise: 'Data Science'
    },
    {
      name: 'Dr. Vijay Singh',
      dept: 'Electronics',
      room: 'Block 3, Room 308',
      email: 'vijay.s@srmist.edu.in',
      expertise: 'Embedded Systems'
    }
  ];

  return (
    <div className="section">
      <h1>👨‍🏫 Professors Directory</h1>
      <div className="card-grid">
        {professors.map((prof, index) => (
          <div key={index} className="card">
            <div style={{fontSize: '4rem', marginBottom: '1rem'}}>
              👨‍🎓
            </div>
            <h3>{prof.name}</h3>
            <p><strong>Department:</strong> {prof.dept}</p>
            <p><strong>Room:</strong> {prof.room}</p>
            <p><strong>Email:</strong> {prof.email}</p>
            <p><strong>Expertise:</strong> {prof.expertise}</p>
            <div>
              <button className="btn" style={{background: '#27ae60'}}>📞 Contact</button>
              <button className="btn">📧 Email</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Professors;