import React from "react";

const Events = () => {
  const events = [
    {
      title: "TechFest 2024",
      date: "Dec 15-17",
      type: "Technical Fest",
      venue: "Main Auditorium",
      icon: "💻"
    },
    {
      title: "Placement Drive - TCS",
      date: "Dec 20",
      type: "Recruitment",
      venue: "Seminar Hall 1",
      icon: "💼"
    },
    {
      title: "Sports Day",
      date: "Dec 25",
      type: "Sports",
      venue: "Sports Complex",
      icon: "🏆"
    }
  ];

  return (
    <div className="section">
      <h1 style={{ marginBottom: "20px" }}>📅 Upcoming Events</h1>

      <div className="card-grid">
        {events.map((event, index) => (
          <div key={index} className="card">
            
            {/* Icon */}
            <div style={{ fontSize: "3rem", marginBottom: "10px" }}>
              {event.icon}
            </div>

            {/* Title */}
            <h3>{event.title}</h3>

            {/* Details */}
            <p><strong>Date:</strong> {event.date}</p>
            <p>
              <strong>Type:</strong>{" "}
              <span style={{ color: "#e74c3c" }}>{event.type}</span>
            </p>
            <p><strong>Venue:</strong> {event.venue}</p>

            {/* Button */}
            <button
              style={{
                marginTop: "10px",
                padding: "8px 12px",
                background: "#4f7cff",
                color: "#fff",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer"
              }}
            >
              View Details
            </button>

          </div>
        ))}
      </div>
    </div>
  );
};

export default Events;