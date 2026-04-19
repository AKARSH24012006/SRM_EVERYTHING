import React from 'react';
import { FaHome, FaUtensils, FaBuilding, FaChartLine, FaBook, FaUserTie, FaCalendarAlt } from 'react-icons/fa';

const Sidebar = ({ setActiveSection }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: FaHome },
    { id: 'foodcourt', label: 'Food Court', icon: FaUtensils },
    { id: 'buildings', label: 'Buildings', icon: FaBuilding },
    { id: 'habittracker', label: 'Habit Tracker', icon: FaChartLine },
    { id: 'studymaterials', label: 'Study Materials', icon: FaBook },
    { id: 'professors', label: 'Professors', icon: FaUserTie },
    { id: 'events', label: 'Events', icon: FaCalendarAlt }
  ];

  return (
    <div className="sidebar">
      <h2>🏛️ SRM Campus</h2>
      {navItems.map(({ id, label, icon: Icon }) => (
        <div
          key={id}
          className="nav-item"
          onClick={() => setActiveSection(id)}
        >
          <Icon className="nav-icon" />
          {label}
        </div>
      ))}
    </div>
  );
};

export default Sidebar;