import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FaUserShield, FaSmileBeam, FaClock, FaStethoscope } from 'react-icons/fa';

const features = [
  {
    icon: <FaUserShield />,
    title: 'Safe & Sterile',
    description: 'We follow strict sterilization protocols to ensure the safety of our patients and staff.'
  },
  {
    icon: <FaSmileBeam />,
    title: 'Patient Comfort',
    description: 'Our clinic is designed to be a relaxing space, reducing anxiety for all our patients.'
  },
  {
    icon: <FaClock />,
    title: 'Flexible Hours',
    description: 'We offer evening and weekend appointments to fit your busy schedule.'
  },
  {
    icon: <FaStethoscope />,
    title: 'Expert Diagnosis',
    description: 'Using digital X-rays and intraoral cameras for precise and accurate diagnosis.'
  }
];

const WhyUs = () => {
  return (
    <section id="why-us" className="bg-baby-blue text-white">
      <Container>
        <div className="text-center mb-5">
          <h2 className="section-title text-white">Why Choose Us?</h2>
          <p className="section-subtitle text-white opacity-75">What sets us apart from the rest.</p>
        </div>
        <Row className="g-4">
          {features.map((feature, index) => (
            <Col key={index} lg={3} md={6}>
              <div className="text-center p-4 h-100 rounded-4" style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)', backdropFilter: 'blur(5px)' }}>
                <div className="mb-4 fs-1 text-white">
                  {feature.icon}
                </div>
                <h4 className="fw-bold mb-3">{feature.title}</h4>
                <p className="mb-0 opacity-75">
                  {feature.description}
                </p>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default WhyUs;
