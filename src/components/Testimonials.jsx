import React from 'react';
import { Container, Carousel, Row, Col } from 'react-bootstrap';
import { FaQuoteLeft, FaStar } from 'react-icons/fa';

const testimonials = [
  {
    name: 'Sarah Johnson',
    text: 'The best dental experience I’ve ever had! The staff was incredibly friendly, and the results of my whitening treatment were amazing.',
    rating: 5
  },
  {
    name: 'Michael Chen',
    text: 'I was always afraid of the dentist, but Bright Smile made me feel so comfortable. Dr. Ahmed was gentle and explained everything clearly.',
    rating: 5
  },
  {
    name: 'Emily Davis',
    text: 'Professional, clean, and very efficient. I highly recommend them for anyone looking for quality dental care for their family.',
    rating: 5
  }
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="bg-light">
      <Container>
        <div className="text-center mb-5">
          <h2 className="section-title">Patient Testimonials</h2>
          <p className="section-subtitle">Read what our patients have to say about their experiences.</p>
        </div>
        <Row className="justify-content-center">
          <Col lg={8}>
            <Carousel className="testimonial-carousel bg-white p-5 rounded-4 shadow-sm" interval={5000} indicators={true} controls={false}>
              {testimonials.map((t, index) => (
                <Carousel.Item key={index}>
                  <div className="text-center px-4">
                    <FaQuoteLeft className="text-baby-blue fs-1 mb-4 opacity-50" />
                    <p className="fs-4 italic mb-4 text-dark" style={{ fontStyle: 'italic' }}>"{t.text}"</p>
                    <div className="mb-3">
                      {[...Array(t.rating)].map((_, i) => (
                        <FaStar key={i} className="text-warning me-1" />
                      ))}
                    </div>
                    <h5 className="fw-bold mb-0 text-baby-blue">{t.name}</h5>
                    <p className="small text-muted">Happy Patient</p>
                  </div>
                </Carousel.Item>
              ))}
            </Carousel>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Testimonials;
