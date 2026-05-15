import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { FaCheckCircle } from 'react-icons/fa';

const About = () => {
  return (
    <section id="about" className="overflow-hidden">
      <Container>
        <Row className="align-items-center">
          <Col lg={6} className="mb-5 mb-lg-0 text-center">
            <div className="position-relative p-2 p-md-4 d-inline-block">
               {/* Decorative elements */}
               <div className="position-absolute top-0 start-0 bg-baby-blue rounded-4 d-none d-sm-block" style={{ width: '100px', height: '100px', zIndex: -1, opacity: 0.2 }}></div>
               <div className="position-absolute bottom-0 end-0 bg-light-blue rounded-circle d-none d-sm-block" style={{ width: '150px', height: '150px', zIndex: -1, opacity: 0.2 }}></div>
               
               <div className="rounded-4 overflow-hidden shadow-lg mx-auto" style={{ maxWidth: '100%' }}>
                 <img 
                   src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800" 
                   alt="Modern Dental Equipment" 
                   className="img-fluid"
                 />
               </div>
               
               <div className="position-absolute bottom-0 start-0 bg-white p-3 p-md-4 shadow rounded-4 m-2 m-md-3 text-start" style={{ maxWidth: '180px', zIndex: 2 }}>
                 <h4 className="fw-bold text-baby-blue mb-1 fs-5 fs-md-4">15+ Years</h4>
                 <p className="small text-muted mb-0" style={{ fontSize: '0.75rem' }}>Of Excellence in Dental Healthcare</p>
               </div>
            </div>
          </Col>
          <Col lg={6} className="ps-lg-5 text-center text-lg-start">
            <h2 className="section-title">About Bright Smile</h2>
            <p className="lead mb-4">Dedicated to providing the highest quality dental care in a comfortable and friendly environment.</p>
            <p className="text-muted mb-4">
              At Bright Smile Dental Clinic, we believe that a healthy smile is the foundation of confidence. 
              Our team of expert dentists uses state-of-the-art technology to ensure that every patient 
              receives personalized treatment that meets their unique needs.
            </p>
            <ul className="list-unstyled mb-5 d-inline-block text-start">
              <li className="mb-3 d-flex align-items-center">
                <FaCheckCircle className="text-baby-blue me-3 fs-5 flex-shrink-0" />
                <span className="fw-medium">Certified Professional Dentists</span>
              </li>
              <li className="mb-3 d-flex align-items-center">
                <FaCheckCircle className="text-baby-blue me-3 fs-5 flex-shrink-0" />
                <span className="fw-medium">State-of-the-Art Dental Technology</span>
              </li>
              <li className="mb-3 d-flex align-items-center">
                <FaCheckCircle className="text-baby-blue me-3 fs-5 flex-shrink-0" />
                <span className="fw-medium">Compassionate and Gentle Care</span>
              </li>
              <li className="mb-3 d-flex align-items-center">
                <FaCheckCircle className="text-baby-blue me-3 fs-5 flex-shrink-0" />
                <span className="fw-medium">Affordable and Transparent Pricing</span>
              </li>
            </ul>
            <div className="mt-2">
              <Button className="btn-primary-clinic">Learn More About Us</Button>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default About;
