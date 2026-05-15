import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { FaTooth, FaMagic, FaPlusCircle, FaHeartbeat, FaSearchPlus, FaUserMd } from 'react-icons/fa';

const services = [
  {
    icon: <FaTooth />,
    title: 'General Dentistry',
    description: 'Comprehensive dental exams, cleanings, and preventative care for all ages.'
  },
  {
    icon: <FaMagic />,
    title: 'Cosmetic Dentistry',
    description: 'Transform your smile with teeth whitening, veneers, and aesthetic bonding.'
  },
  {
    icon: <FaPlusCircle />,
    title: 'Dental Implants',
    description: 'Permanent solutions for missing teeth that look and feel completely natural.'
  },
  {
    icon: <FaHeartbeat />,
    title: 'Orthodontics',
    description: 'Straighter teeth and better bites with traditional braces or clear aligners.'
  },
  {
    icon: <FaSearchPlus />,
    title: 'Oral Surgery',
    description: 'Expert surgical procedures including wisdom teeth removal and bone grafting.'
  },
  {
    icon: <FaUserMd />,
    title: 'Emergency Care',
    description: 'Fast and effective treatment for sudden dental pain or injuries.'
  }
];

const Services = () => {
  return (
    <section id="services" className="bg-light">
      <Container>
        <div className="text-center mb-5">
          <h2 className="section-title">Our Premium Services</h2>
          <p className="section-subtitle">We offer a wide range of dental treatments tailored to your needs.</p>
        </div>
        <Row className="g-4">
          {services.map((service, index) => (
            <Col key={index} lg={4} md={6}>
              <Card className="h-100 p-4 glass-card border-0 text-center">
                <div className="mb-4 fs-1 text-baby-blue">
                  {service.icon}
                </div>
                <Card.Body className="p-0">
                  <Card.Title className="fw-bold mb-3">{service.title}</Card.Title>
                  <Card.Text className="text-muted">
                    {service.description}
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default Services;
