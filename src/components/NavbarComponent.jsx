import React, { useState, useEffect } from 'react';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { FaTooth } from 'react-icons/fa';

const NavbarComponent = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <Navbar 
      expand="lg" 
      fixed="top" 
      className={`py-3 transition-all ${scrolled ? 'bg-white shadow-sm' : 'bg-white bg-opacity-75'}`}
      style={{ transition: 'all 0.3s ease', zIndex: 2050, backdropFilter: 'blur(10px)' }}
    >
      <Container>
        <Navbar.Brand href="#home" className="d-flex align-items-center fw-bold fs-4 text-baby-blue">
          <FaTooth className="me-2" />
          <span>Bright Smile</span>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto align-items-center">
            <Nav.Link href="#home" className="mx-2 fw-medium">Home</Nav.Link>
            <Nav.Link href="#services" className="mx-2 fw-medium">Services</Nav.Link>
            <Nav.Link href="#about" className="mx-2 fw-medium">About</Nav.Link>
            <Nav.Link href="#why-us" className="mx-2 fw-medium">Why Us</Nav.Link>
            <Nav.Link href="#testimonials" className="mx-2 fw-medium">Testimonials</Nav.Link>
            <Nav.Link href="#contact" className="mx-2 fw-medium">Contact</Nav.Link>
            <Button className="btn-primary-clinic ms-lg-3 mt-3 mt-lg-0">Book Now</Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavbarComponent;
