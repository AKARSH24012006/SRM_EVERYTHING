import React, { useState } from 'react';

const HabitTracker = () => {
  const [habits, setHabits] = useState([
    { id: 1, name: 'Study 2 hours', completed: false, streak: 3 },
    { id: 2, name: 'Exercise 30 min', completed: true, streak: 5 },
    { id: 3, name: 'Read 20 pages', completed: false, streak: 1 },
    { id: 4, name: 'Sleep 7 hours', completed: true, streak: 7 }
  ]);

  const toggleHabit = (id) => {
    setHabits(habits.map(habit => 
      habit.id === id 
        ? { ...habit, completed: !habit.completed }
        : habit
    ));
  };

  const progress = (habits.filter(h => h.completed).length / habits.length) * 100;

  return (
    <div className="section">
      <h1>📊 Student Habit Tracker</h1>
      <div className="card">
        <h3>Weekly Progress</h3>
        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ width: `${progress}%` }}
          />
        </div>
        <p>{Math.round(progress)}% Complete</p>
      </div>
      
      <div className="card-grid">
        {habits.map(habit => (
          <div key={habit.id} className="habit-item">
            <div>
              <h4>{habit.name}</h4>
              <p>Streak: {habit.streak} days 🔥</p>
            </div>
            <button 
              className={`btn ${habit.completed ? 'btn-success' : ''}`}
              onClick={() => toggleHabit(habit.id)}
              style={{ 
                background: habit.completed ? '#27ae60' : '#e74c3c',
                minWidth: '100px'
              }}
            >
              {habit.completed ? '✅ Done' : '⭕ Mark Done'}
            </button>
          </div>
        ))}
      </div>
      
      <button className="btn" style={{background: '#3498db'}}>
        ➕ Add New Habit
      </button>
    </div>
  );
};

export default HabitTracker;