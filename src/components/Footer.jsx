import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FaTooth, FaFacebook, FaInstagram, FaTwitter, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-dark text-white py-5">
      <Container>
        <Row className="g-4 mb-5 text-center text-md-start">
          <Col lg={4} md={12} className="mb-4 mb-lg-0">
            <div className="d-flex align-items-center justify-content-center justify-content-md-start fw-bold fs-3 text-baby-blue mb-4">
              <FaTooth className="me-2" />
              <span>Bright Smile</span>
            </div>
            <p className="opacity-75 mb-4 pe-lg-5">
              Providing exceptional dental care since 2010. Our mission is to make every patient smile with confidence.
            </p>
            <div className="d-flex justify-content-center justify-content-md-start gap-3">
              <a href="#" className="social-icon fs-4">
                <FaFacebook />
              </a>
              <a href="#" className="social-icon fs-4">
                <FaInstagram />
              </a>
              <a href="#" className="social-icon fs-4">
                <FaTwitter />
              </a>
              <a href="#" className="social-icon fs-4">
                <FaLinkedin />
              </a>
            </div>
          </Col>
          
          <Col lg={2} md={6} sm={6} className="mb-4 mb-md-0">
            <h5 className="fw-bold mb-4">Quick Links</h5>
            <ul className="list-unstyled">
              <li className="mb-2"><a href="#home" className="footer-link">Home</a></li>
              <li className="mb-2"><a href="#services" className="footer-link">Services</a></li>
              <li className="mb-2"><a href="#about" className="footer-link">About Us</a></li>
              <li className="mb-2"><a href="#contact" className="footer-link">Contact</a></li>
            </ul>
          </Col>
          
          <Col lg={3} md={6} sm={6} className="mb-4 mb-md-0">
            <h5 className="fw-bold mb-4">Services</h5>
            <ul className="list-unstyled">
              <li className="mb-2"><a href="#" className="footer-link">Teeth Whitening</a></li>
              <li className="mb-2"><a href="#" className="footer-link">Dental Implants</a></li>
              <li className="mb-2"><a href="#" className="footer-link">Invisalign</a></li>
              <li className="mb-2"><a href="#" className="footer-link">Teeth Cleaning</a></li>
            </ul>
          </Col>
          
          <Col lg={3} md={12}>
            <h5 className="fw-bold mb-4">Newsletter</h5>
            <p className="opacity-75 small mb-4">Subscribe to get the latest dental health tips and offers.</p>
            <div className="d-flex flex-column flex-sm-row gap-2">
              <input type="email" className="form-control rounded-pill border-0 px-4 py-2" placeholder="Email Address" />
              <button className="btn btn-primary-clinic rounded-pill px-4 py-2">Join</button>
            </div>
          </Col>
        </Row>
        
        <hr className="opacity-25" />
        
        <div className="text-center opacity-50 small mt-4">
          <p className="mb-0">&copy; {new Date().getFullYear()} Bright Smile Dental Clinic. All Rights Reserved.</p>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
