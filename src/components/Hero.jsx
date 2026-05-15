import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import heroImg from '../assets/hero.png';

const Hero = () => {
  return (
    <section id="home" className="hero-section py-0 overflow-hidden" style={{ background: 'linear-gradient(135deg, #F4F9FF 0%, #FFFFFF 100%)', minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
      <Container style={{ marginTop: '100px' }}>
        <Row className="align-items-center">
          <Col lg={6} className="text-center text-lg-start pt-5 pt-lg-0">
            <h5 className="text-baby-blue fw-bold mb-3">Welcome to Bright Smile</h5>
            <h1 className="display-3 fw-bold mb-4" style={{ color: '#2C3E50' }}>
              Your Journey to a <span className="text-baby-blue">Perfect Smile</span> Starts Here
            </h1>
            <p className="lead text-muted mb-5">
              Providing world-class dental care with the latest technology and a gentle touch. 
              Because your smile deserves the best.
            </p>
            <div className="d-flex flex-column flex-sm-row justify-content-center justify-content-lg-start gap-3">
              <Button className="btn-primary-clinic px-5 py-3 fs-5" href="#contact">
                Contact Us Now
              </Button>
              <Button className="btn-outline-clinic rounded-pill px-5 py-3 fs-5" href="#services">
                Our Services
              </Button>
            </div>
          </Col>
          <Col lg={6} className="mt-5 mt-lg-0">
            <div className="hero-image-container position-relative">
              <div 
                className="position-absolute" 
                style={{ 
                  width: '100%', 
                  height: '100%', 
                  background: 'rgba(137, 207, 240, 0.1)', 
                  borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%', 
                  top: '20%', 
                  left: '5%', 
                  zIndex: 0 
                }}
              ></div>
              <img 
                src={heroImg} 
                alt="Dental Clinic" 
                className="img-fluid rounded-4 shadow-lg position-relative" 
                style={{ zIndex: 1, objectFit: 'cover', minHeight: '400px' }}
              />
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Hero;
