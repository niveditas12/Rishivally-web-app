import React from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { FaDroplet } from "react-icons/fa6";
import { SiAdguard } from "react-icons/si";
import { FaAward } from "react-icons/fa6";

const Team = () => {
  const certifications = [
    {
      id: 1,
      title: "No Artificial or Harmful Ingredients",
      description: "With a NON GMO certification, our products are completely free from chemicals, artificial colors or preservatives so you can feel good about what you’re using.",
      icon: <FaDroplet size={30} color="#214842" />
    },
    {
      id: 2,
      title: "Certified Quality",
      description: "Our products meet the highest standards, with US FDA, ISO, and GMP certifications for safety and quality.",
      icon: <SiAdguard size={30} color="#214842" />
    },
    {
      id: 3,
      title: "Award-Winning Excellence",
      description: "RishiVally has been recently recognized as India’s Best Innovative Herbal Medicine Manufacturer, proving our dedication to quality and wellness.",
      icon: <FaAward size={30} color="#214842" />
    }
  ];

  return (
    <section className="certifications-section">
      <div className="certifications-container">
        {certifications.map((item) => (
          <div key={item.id} className="certification-box">
            <div className="certification-icon-circle">
              <div className="certification-icon">
                {item.icon}
              </div>
            </div>
            <h3 className="certification-title">{item.title}</h3>
            <p className="certification-description">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Team;
