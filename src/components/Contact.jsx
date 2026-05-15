import React from 'react';
import { Container, Row, Col, Form, Button, Card } from 'react-bootstrap';
import { FaPhoneAlt, FaWhatsapp, FaEnvelope, FaMapMarkerAlt, FaClock } from 'react-icons/fa';

const Contact = () => {
  return (
    <section id="contact">
      <Container>
        <div className="text-center mb-5">
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">We are here to answer all your questions and help you book your appointment.</p>
        </div>
        <Row className="g-5">
          <Col lg={5}>
            <div className="contact-info h-100">
              <h3 className="fw-bold mb-4" style={{ color: '#2C3E50' }}>Contact Details</h3>
              
              <Card className="border-0 bg-light p-4 rounded-4 mb-3">
                <div className="d-flex align-items-center">
                  <div className="bg-baby-blue p-3 rounded-circle text-white me-4">
                    <FaPhoneAlt size={24} />
                  </div>
                  <div>
                    <h5 className="mb-1 fw-bold">Call Us</h5>
                    <p className="mb-0 text-muted">+1 (234) 567-890</p>
                  </div>
                </div>
              </Card>

              <Card className="border-0 bg-light p-4 rounded-4 mb-3">
                <div className="d-flex align-items-center">
                  <div className="bg-success p-3 rounded-circle text-white me-4">
                    <FaWhatsapp size={24} />
                  </div>
                  <div>
                    <h5 className="mb-1 fw-bold">WhatsApp</h5>
                    <p className="mb-0 text-muted">+1 (234) 567-891</p>
                  </div>
                </div>
              </Card>

              <Card className="border-0 bg-light p-4 rounded-4 mb-3">
                <div className="d-flex align-items-center">
                  <div className="bg-baby-blue p-3 rounded-circle text-white me-4">
                    <FaEnvelope size={24} />
                  </div>
                  <div>
                    <h5 className="mb-1 fw-bold">Email</h5>
                    <p className="mb-0 text-muted">info@brightsmile.com</p>
                  </div>
                </div>
              </Card>

              <Card className="border-0 bg-light p-4 rounded-4">
                <div className="d-flex align-items-center">
                  <div className="bg-baby-blue p-3 rounded-circle text-white me-4">
                    <FaMapMarkerAlt size={24} />
                  </div>
                  <div>
                    <h5 className="mb-1 fw-bold">Location</h5>
                    <p className="mb-0 text-muted">123 Dental Street, Medical City, NY</p>
                  </div>
                </div>
              </Card>
            </div>
          </Col>
          <Col lg={7}>
            <div className="bg-white p-5 shadow-lg rounded-4">
              <h3 className="fw-bold mb-4" style={{ color: '#2C3E50' }}>Send us a Message</h3>
              <Form>
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3" controlId="formName">
                      <Form.Label className="fw-medium">Your Name</Form.Label>
                      <Form.Control type="text" placeholder="John Doe" className="py-3 px-4 border-light-subtle rounded-3" />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3" controlId="formPhone">
                      <Form.Label className="fw-medium">Phone Number</Form.Label>
                      <Form.Control type="text" placeholder="+123 456 789" className="py-3 px-4 border-light-subtle rounded-3" />
                    </Form.Group>
                  </Col>
                </Row>
                <Form.Group className="mb-3" controlId="formService">
                  <Form.Label className="fw-medium">Interested Service</Form.Label>
                  <Form.Select className="py-3 px-4 border-light-subtle rounded-3">
                    <option>Select a service</option>
                    <option>General Dentistry</option>
                    <option>Cosmetic Dentistry</option>
                    <option>Dental Implants</option>
                    <option>Orthodontics</option>
                  </Form.Select>
                </Form.Group>
                <Form.Group className="mb-4" controlId="formMessage">
                  <Form.Label className="fw-medium">Message</Form.Label>
                  <Form.Control as="textarea" rows={4} placeholder="How can we help you?" className="py-3 px-4 border-light-subtle rounded-3" />
                </Form.Group>
                <Button className="btn-primary-clinic w-100 py-3 fs-5">Submit Request</Button>
              </Form>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Contact;
