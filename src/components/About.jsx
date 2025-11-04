import React, { useState, useEffect } from 'react';
import './About.css';

const About = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Salon images for the carousel
  const salonImages = [
    {
      image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aGFpciUyMHNhbG9ufGVufDB8fDB8fHww&w=1000&q=80",
      alt: "Modern Salon Interior"
    },
    {
      image: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHNhbG9ufGVufDB8fDB8fHww&w=1000&q=80",
      alt: "Salon Workstation"
    },
    {
      image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHNhbG9ufGVufDB8fDB8fHww&w=1000&q=80",
      alt: "Beauty Services"
    },
    {
      image: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fHNhbG9ufGVufDB8fDB8fHww&w=1000&q=80",
      alt: "Professional Stylists"
    }
  ];

  // Auto slide functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % salonImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [salonImages.length]);

  const stats = [
    { number: "50+", label: "Happy Clients" },
    { number: "5+", label: "Years Experience" },
    { number: "15+", label: "Professional Stylists" },
    { number: "1000+", label: "Services Done" }
  ];

  const values = [
    {
      icon: "💎",
      title: "Quality",
      description: "We use only premium products and maintain the highest service standards."
    },
    {
      icon: "🤝",
      title: "Trust",
      description: "Building long-term relationships with our clients through reliable service."
    },
    {
      icon: "✨",
      title: "Excellence",
      description: "Continually improving our skills and services to exceed expectations."
    },
    {
      icon: "❤️",
      title: "Care",
      description: "Your comfort and satisfaction are our top priorities."
    }
  ];

  return (
    <div className="about">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="fade-in">About SalonPro</h1>
            <p className="subtitle fade-in-delay">
              Revolutionizing salon management with innovative technology and exceptional service
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container">
        <div className="about-content">
          {/* Image Carousel */}
          <div className="image-carousel-section">
            <div className="carousel-container">
              {salonImages.map((image, index) => (
                <div
                  key={index}
                  className={`carousel-slide ${index === currentSlide ? 'active' : ''}`}
                >
                  <img src={image.image} alt={image.alt} />
                </div>
              ))}
              
              {/* Carousel Dots */}
              <div className="carousel-dots">
                {salonImages.map((_, index) => (
                  <button
                    key={index}
                    className={`dot ${index === currentSlide ? 'active' : ''}`}
                    onClick={() => setCurrentSlide(index)}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Story Section */}
          <section className="story-section slide-in-left">
            <div className="story-content">
              <h2>Our Story</h2>
              <p>
                Founded with a passion for both beauty and technology, SalonPro emerged 
                from a simple observation: salon owners were spending more time on paperwork 
                than on their craft. We set out to change that.
              </p>
              <p>
                With years of combined experience in the beauty industry and software 
                development, our team understands the unique challenges faced by modern salons. 
                We've built a platform that not only manages your business but helps it thrive.
              </p>
            </div>
          </section>

          {/* Stats Section */}
          <section className="stats-section">
            <h2>By the Numbers</h2>
            <div className="stats-grid">
              {stats.map((stat, index) => (
                <div key={index} className="stat-card fade-in-stagger" style={{ animationDelay: `${index * 0.2}s` }}>
                  <div className="stat-number">{stat.number}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </section>

          {/* Mission, Vision, Values & Goals Section */}
<section className="mission-vision">
  <div className="mission-card slide-in-right">
    <div className="card-icon">🎯</div>
    <h3>Our Mission</h3>
    <p>
      To empower salon businesses with innovative tools that enhance productivity, 
      improve customer experience, and drive sustainable growth in the beauty industry.
    </p>
  </div>

  <div className="vision-card slide-in-left">
    <div className="card-icon">🔮</div>
    <h3>Our Vision</h3>
    <p>
      To become the leading salon management platform worldwide, recognized for 
      transforming how beauty professionals connect with clients and grow their businesses.
    </p>
  </div>

  <div className="values-card fade-in-up">
    <div className="card-icon">💎</div>
    <h3>Our Values</h3>
    <p>
      We believe in integrity, creativity, and customer satisfaction as the foundation 
      of every salon’s success story.
    </p>
  </div>

  <div className="goals-card fade-in-up">
    <div className="card-icon">🚀</div>
    <h3>Our Goals</h3>
    <p>
      To constantly innovate, provide the best support, and expand our platform’s reach 
      to empower every salon owner and stylist worldwide.
    </p>
  </div>
</section> 
        </div>
      </div>
    </div>
  );
};

export default About;