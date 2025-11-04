import React, { useState } from "react";
import "./BookAppointments.css";

const BookAppointments = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedService, setSelectedService] = useState("");
  const [selectedStylist, setSelectedStylist] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");

  const services = [
    { id: 1, name: "Haircut" },
    { id: 2, name: "Hair Coloring" },
    { id: 3, name: "Facial" },
    { id: 4, name: "Manicure" },
    { id: 5, name: "Pedicure" },
    { id: 6, name: "Makeup" },
    { id: 7, name: "Nail Care" },
    { id: 8, name: "HairTreatment" },
    
  ];

  const stylists = [
    { id: 1, name: "Sarah John" },
    { id: 2, name: "David Lee" },
    { id: 3, name: "Priya Sharma" },
    { id: 4, name: "Pooja Mehta" },
    { id: 5, name: "Sony Sharma" },
    { id: 6, name: "Naira Goenka" },
    { id: 7, name: "Abhir Mishra" },
    { id: 8, name: "Ambika Mehra" },

  ];

  const timeSlots = ["10:00 AM", "11:30 AM", "1:00 PM", "3:30 PM", "5:00 PM","7:00 PM","8:00 PM"];

  const handleNext = () => {
    if (currentStep < 5) setCurrentStep(currentStep + 1);
  };

  const handleBack = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const handleConfirm = () => {
    alert(
      `Appointment Confirmed!\nService: ${selectedService}\nStylist: ${selectedStylist}\nDate: ${selectedDate}\nTime: ${selectedTime}`
    );
  };

  return (
    <div className="book-appointments">
      <div className="booking-container">
        <h2>Book Your Appointment</h2>

        {/* Step Progress */}
        <div className="steps">
          <div className={`step ${currentStep === 1 ? "active" : ""}`}>Service</div>
          <div className={`step ${currentStep === 2 ? "active" : ""}`}>Stylist</div>
          <div className={`step ${currentStep === 3 ? "active" : ""}`}>Date</div>
          <div className={`step ${currentStep === 4 ? "active" : ""}`}>Time</div>
          <div className={`step ${currentStep === 5 ? "active" : ""}`}>Confirm</div>
        </div>

        {/* Step 1: Select Service */}
        {currentStep === 1 && (
          <div className="step-content">
            <h3>Select Service</h3>
            <div className="service-options">
              {services.map((service) => (
                <div
                  key={service.id}
                  className={`option-btn ${
                    selectedService === service.name ? "selected" : ""
                  }`}
                  onClick={() => setSelectedService(service.name)}
                >
                  {service.name}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Select Stylist */}
        {currentStep === 2 && (
          <div className="step-content">
            <h3>Select Stylist</h3>
            <div className="stylist-selection">
              {stylists.map((stylist) => (
                <div
                  key={stylist.id}
                  className={`stylist-option ${
                    selectedStylist === stylist.name ? "selected" : ""
                  }`}
                  onClick={() => setSelectedStylist(stylist.name)}
                >
                  {stylist.name}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Step 3: Select Date */}
        {currentStep === 3 && (
          <div className="step-content">
            <h3>Select Date</h3>
            <div className="date-picker">
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
              />
            </div>
          </div>
        )}

        {/* Step 4: Select Time */}
        {currentStep === 4 && (
          <div className="step-content">
            <h3>Select Time</h3>
            <div className="time-options">
              {timeSlots.map((time, index) => (
                <div
                  key={index}
                  className={`option-btn ${selectedTime === time ? "selected" : ""}`}
                  onClick={() => setSelectedTime(time)}
                >
                  {time}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Step 5: Confirm Appointment */}
        {currentStep === 5 && (
          <div className="step-content confirmation">
            <h3>Confirm Your Appointment</h3>
            <p><strong>Service:</strong> {selectedService}</p>
            <p><strong>Stylist:</strong> {selectedStylist}</p>
            <p><strong>Date:</strong> {selectedDate}</p>
            <p><strong>Time:</strong> {selectedTime}</p>
            <p>Click Confirm to finalize your booking.</p>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="navigation-buttons">
          <button className="btn" onClick={handleBack} disabled={currentStep === 1}>
            Back
          </button>

          {currentStep < 5 ? (
            <button
              className="btn"
              onClick={handleNext}
              disabled={
                (currentStep === 1 && !selectedService) ||
                (currentStep === 2 && !selectedStylist) ||
                (currentStep === 3 && !selectedDate) ||
                (currentStep === 4 && !selectedTime)
              }
            >
              Next
            </button>
          ) : (
            <button className="btn" onClick={handleConfirm}>
              Confirm
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookAppointments;
