import React, { useState } from 'react';
import './ViewStylists.css';

const ViewStylists = () => {
  const [expanded, setExpanded] = useState({});

  const handleToggle = (id) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const stylists = [
    {
      id: 1,
      name: 'Sarah Johnson',
      specialty: 'Hair Coloring & Styling',
      experience: '8 years',
      image: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?ixlib=rb-4.0.3&w=1000&q=80",
      bio: 'Specialized in balayage and creative coloring techniques. Sarah has won several awards for her innovative styles and continuously stays updated with modern trends in the hair industry.',
      services: ['Balayage', 'Ombre', 'Haircuts', 'Styling']
    },
    {
      id: 2,
      name: 'Mike Chen',
      specialty: 'Men\'s Grooming',
      experience: '6 years',
      image: "https://images.unsplash.com/photo-1562169075-258d6d6c0d9e?ixlib=rb-4.0.3&w=1000&q=80",
      bio: 'Expert in modern men\'s haircuts and traditional barbering techniques. Mike focuses on providing a clean, sharp, and confident look for every client.',
      services: ['Men\'s Haircuts', 'Beard Trimming', 'Shaves', 'Fades']
    },
    {
      id: 3,
      name: 'Emily Davis',
      specialty: 'Bridal & Special Events',
      experience: '10 years',
      image: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?ixlib=rb-4.0.3&w=1000&q=80",
      bio: 'Emily creates stunning looks for weddings and special occasions. She works closely with clients to ensure they feel beautiful and confident on their big day.',
      services: ['Bridal Makeup', 'Event Styling', 'Updos', 'Makeup']
    },
    {
      id: 4,
      name: 'David Wilson',
      specialty: 'Hair Treatments & Care',
      experience: '7 years',
      image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?ixlib=rb-4.0.3&w=1000&q=80",
      bio: 'David specializes in hair health and restoration treatments. His approach focuses on understanding hair texture and helping clients achieve long-term results.',
      services: ['Keratin Treatment', 'Scalp Treatment', 'Hair Repair', 'Consultation']
    }
  ];

  return (
    <div className="view-stylists">
      <div className="container">
        <div className="stylists-content">
          <h1>Our Stylists</h1>
          <p className="subtitle">
            Meet our team of professional stylists dedicated to making you look your best
          </p>

          <div className="stylists-grid">
            {stylists.map(stylist => (
              <div key={stylist.id} className="stylist-card">
                <div 
                  className="stylist-image"
                  style={{ backgroundImage: `url(${stylist.image})` }}
                >
                  <div className="image-overlay">
                    <span className="stylist-name">{stylist.name.split(' ')[0]}</span>
                  </div>
                </div>
                <div className="stylist-info">
                  <h3>{stylist.name}</h3>
                  <p className="specialty">{stylist.specialty}</p>
                  <p className="experience">Experience: {stylist.experience}</p>
                  <p className="bio">
                    {expanded[stylist.id] 
                      ? stylist.bio 
                      : `${stylist.bio.substring(0, 90)}... `}
                    <span 
                      className="read-more"
                      onClick={() => handleToggle(stylist.id)}
                    >
                      {expanded[stylist.id] ? 'Read Less' : 'Read More'}
                    </span>
                  </p>

                  <div className="services">
                    <h4>Specialties:</h4>
                    <div className="services-list">
                      {stylist.services.map(service => (
                        <span key={service} className="service-tag">{service}</span>
                      ))}
                    </div>
                  </div>

                  <button className="book-stylist-btn">
                    Book Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewStylists;
