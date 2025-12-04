import React from "react";
import { Navbar, Container } from "react-bootstrap";

const Header = () => (
  <Navbar bg="light" expand="lg" className="shadow-sm">
    <Container>
      <Navbar.Brand href="#">Dashboard</Navbar.Brand>
    </Container>
  </Navbar>
);

export default Header;
