import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';
import Footer from './Footer';

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [heroCurrentSlide, setHeroCurrentSlide] = useState(0);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [slideDirection, setSlideDirection] = useState('right');
  const [featuresInView, setFeaturesInView] = useState(false);
  const featuresRef = useRef(null);

  // Hero slides data
  const heroSlides = [
    {
      image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aGFpciUyMHNhbG9ufGVufDB8fDB8fHww&w=1000&q=80",
      title: "Professional Styling",
      description: "Expert hairstyling services for every occasion",
      button1: "Book Appointments",
      button2: "View Stylists"
    },
    {
      image: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHNhbG9ufGVufDB8fDB8fHww&w=1000&q=80",
      title: "Modern Salon Experience",
      description: "State-of-the-art facilities and equipment",
      button1: "Our Services",
      button2: "Learn More"
    },
    {
      image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHNhbG9ufGVufDB8fDB8fHww&w=1000&q=80",
      title: "Beauty & Wellness",
      description: "Complete beauty services in a relaxing environment",
      button1: "Book Now",
      button2: "View Packages"
    },
    {
      image: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fHNhbG9ufGVufDB8fDB8fHww&w=1000&q=80",
      title: "Expert Team",
      description: "Our skilled professionals are here to serve you",
      button1: "Meet Our Team",
      button2: "Book Consultation"
    }
  ];

  // Sample images for the carousel (gallery section)
  const slides = [
    {
      image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aGFpciUyMHNhbG9ufGVufDB8fDB8fHww&w=1000&q=80",
      title: "Professional Styling",
      description: "Expert hairstyling services for every occasion"
    },
    {
      image: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHNhbG9ufGVufDB8fDB8fHww&w=1000&q=80",
      title: "Modern Salon Experience",
      description: "State-of-the-art facilities and equipment"
    },
    {
      image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHNhbG9ufGVufDB8fDB8fHww&w=1000&q=80",
      title: "Beauty & Wellness",
      description: "Complete beauty services in a relaxing environment"
    },
    {
      image: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fHNhbG9ufGVufDB8fDB8fHww&w=1000&q=80",
      title: "Expert Team",
      description: "Our skilled professionals are here to serve you"
    }
  ];

  // Testimonials data with actual avatar images
  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      rating: 5,
      text: "Amazing experience! The stylists are incredibly talented and the booking system is so convenient.",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8d29tYW4lMjBwb3J0cmFpdHxlbnwwfHwwfHx8MA%3D%3D&w=1000&q=80"
    },
    {
      id: 2,
      name: "Mike Chen",
      rating: 5,
      text: "Best salon management app I've used. Makes scheduling appointments a breeze!",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bWFuJTIwcG9ydHJhaXR8ZW58MHx8MHx8fDA%3D&w=1000&q=80"
    },
    {
      id: 3,
      name: "Emily Davis",
      rating: 4,
      text: "Love the professional service and the easy-to-use platform. Highly recommended!",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHdvbWFuJTIwcG9ydHJhaXR8ZW58MHx8MHx8fDA%3D&w=1000&q=80"
    },
    {
      id: 4,
      name: "David Wilson",
      rating: 5,
      text: "Outstanding service! The team is professional and the results are always perfect.",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fG1hbiUyMHBvcnRyYWl0fGVufDB8fDB8fHww&w=1000&q=80"
    },
    {
      id: 5,
      name: "Lisa Thompson",
      rating: 5,
      text: "The booking process is so smooth and the reminders are very helpful. Great job!",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8d29tYW4lMjBwb3J0cmFpdHxlbnwwfHwwfHx8MA%3D%3D&w=1000&q=80"
    },
    {
      id: 6,
      name: "Robert Garcia",
      rating: 4,
      text: "Excellent platform that saves me time and keeps my appointments organized perfectly.",
      avatar: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8bWFuJTIwcG9ydHJhaXR8ZW58MHx8MHx8fDA%3D&w=1000&q=80"
    }
  ];

  // Feature images data
  const featureImages = {
    booking: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Ym9va2luZyUyMGFwcG9pbnRtZW50fGVufDB8fDB8fHww&w=1000&q=80",
    stylist: "https://images.unsplash.com/photo-1560066984-138dadb4c035?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aGFpciUyMHN0eWxpc3R8ZW58MHx8MHx8fDA%3D&w=1000&q=80",
    client: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y2xpZW50JTIwZGF0YWJhc2V8ZW58MHx8MHx8fDA%3D&w=1000&q=80"
  };

  // Intersection Observer for feature animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setFeaturesInView(true);
        }
      },
      { threshold: 0.3 }
    );

    if (featuresRef.current) {
      observer.observe(featuresRef.current);
    }

    return () => {
      if (featuresRef.current) {
        observer.unobserve(featuresRef.current);
      }
    };
  }, []);

  // Auto slide functionality for all carousels
  useEffect(() => {
    const heroInterval = setInterval(() => {
      setHeroCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000); // Change hero slide every 6 seconds

    const galleryInterval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000); // Change gallery slide every 5 seconds

    const testimonialInterval = setInterval(() => {
      setSlideDirection('right');
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 6000); // Change testimonial every 6 seconds

    return () => {
      clearInterval(heroInterval);
      clearInterval(galleryInterval);
      clearInterval(testimonialInterval);
    };
  }, [heroSlides.length, slides.length, testimonials.length]);

  // Hero carousel functions
  const nextHeroSlide = () => {
    setHeroCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevHeroSlide = () => {
    setHeroCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const goToHeroSlide = (index) => {
    setHeroCurrentSlide(index);
  };

  // Gallery carousel functions
  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  // Testimonial carousel functions
  const nextTestimonial = () => {
    setSlideDirection('right');
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setSlideDirection('left');
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToTestimonial = (index) => {
    setSlideDirection(index > currentTestimonial ? 'right' : 'left');
    setCurrentTestimonial(index);
  };

  // Render star ratings
  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <span key={index} className={index < rating ? "star filled" : "star"}>
        {index < rating ? "★" : "☆"}
      </span>
    ));
  };

  return (
    <div className="home">
      {/* Hero Section with Sliding Window */}
      <section className="hero">
        <div className="hero-carousel">
          <div className="hero-slides">
            {heroSlides.map((slide, index) => (
              <div
                key={index}
                className={`hero-slide ${index === heroCurrentSlide ? 'active' : ''}`}
                style={{ backgroundImage: `url(${slide.image})` }}
              >
                <div className="hero-overlay"></div>
                <div className="container">
                  <div className="hero-content">
                    <h1>{slide.title}</h1>
                    <p>{slide.description}</p>
                    <div className="hero-buttons">
                      <Link to="/" className="btn primary">{slide.button1}</Link>
                      <Link to="/" className="btn secondary">{slide.button2}</Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {/* Hero Navigation Arrows */}
          <button className="hero-arrow prev" onClick={prevHeroSlide}>
            &#10094;
          </button>
          <button className="hero-arrow next" onClick={nextHeroSlide}>
            &#10095;
          </button>

          {/* Hero Dots Indicator */}
          <div className="hero-dots">
            {heroSlides.map((_, index) => (
              <button
                key={index}
                className={`hero-dot ${index === heroCurrentSlide ? 'active' : ''}`}
                onClick={() => goToHeroSlide(index)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Image Slider Section */}
      <section className="slider-section">
        <div className="container">
          <h2 className="section-title">Our Salon Gallery</h2>
          <p className="section-subtitle">Take a look at our beautiful salon and services</p>
        </div>
        <div className="slider-container">
          <div className="slider">
            {slides.map((slide, index) => (
              <div
                key={index}
                className={`slide ${index === currentSlide ? 'active' : ''}`}
                style={{ backgroundImage: `url(${slide.image})` }}
              >
                <div className="slide-content">
                  <h3>{slide.title}</h3>
                  <p>{slide.description}</p>
                </div>
              </div>
            ))}
          </div>
          
          {/* Navigation Arrows */}
          <button className="slider-arrow prev" onClick={prevSlide}>
            &#10094;
          </button>
          <button className="slider-arrow next" onClick={nextSlide}>
            &#10095;
          </button>

          {/* Dots Indicator */}
          <div className="slider-dots">
            {slides.map((_, index) => (
              <button
                key={index}
                className={`dot ${index === currentSlide ? 'active' : ''}`}
                onClick={() => goToSlide(index)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section ref={featuresRef} className="features">
        <div className="container">
          <h2 className="section-title">Why Choose Us</h2>
          <p className="section-subtitle">At SalonPro, we believe that beauty isn’t just about looking good</p>
          <div className="features-grid">
            <div className={`feature-card ${featuresInView ? 'animate' : ''}`}>
              <div className="feature-image">
                <img src={featureImages.booking} alt="Easy Booking" />
              </div>
              <h3>Professional & Skilled Stylists</h3>
              <p>Our team consists of certified professionals with years of experience</p>
            </div>
            <div className={`feature-card ${featuresInView ? 'animate' : ''}`} style={{animationDelay: '0.2s'}}>
              <div className="feature-image">
                <img src={featureImages.stylist} alt="Stylist Management" />
              </div>
              <h3>Relaxing Ambience</h3>
              <p>Step into a calm, soothing environment designed to help you unwind</p>
            </div>
            <div className={`feature-card ${featuresInView ? 'animate' : ''}`} style={{animationDelay: '0.4s'}}>
              <div className="feature-image">
                <img src={featureImages.client} alt="Client Database" />
              </div>
              <h3>Affordable Luxury</h3>
              <p>Get the best value for your money with our competitive pricing and exclusive membership offers</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials">
        <div className="container">
          <h2 className="section-title">What Our Customers Say</h2>
          <p className="section-subtitle">Hear from salon owners and clients who love our system</p>
          
          <div className="testimonials-carousel">
            <div className="testimonials-track">
              {testimonials.map((testimonial, index) => (
                <div 
                  key={testimonial.id} 
                  className={`testimonial-slide ${index === currentTestimonial ? 'active' : ''} ${index === currentTestimonial ? `slide-${slideDirection}` : ''}`}
                >
                  <div className="testimonial-card">
                    <div className="testimonial-header">
                      <div className="avatar">
                        <img src={testimonial.avatar} alt={testimonial.name} />
                      </div>
                      <div className="testimonial-info">
                        <h4>{testimonial.name}</h4>
                        <div className="rating">
                          {renderStars(testimonial.rating)}
                        </div>
                      </div>
                    </div>
                    <p className="testimonial-text">"{testimonial.text}"</p>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Testimonial Navigation Arrows */}
            <button className="testimonial-arrow prev" onClick={prevTestimonial}>
              &#10094;
            </button>
            <button className="testimonial-arrow next" onClick={nextTestimonial}>
              &#10095;
            </button>

            {/* Testimonial Dots Indicator */}
            <div className="testimonial-dots">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  className={`testimonial-dot ${index === currentTestimonial ? 'active' : ''}`}
                  onClick={() => goToTestimonial(index)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;