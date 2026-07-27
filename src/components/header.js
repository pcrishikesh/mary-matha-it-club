import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import Button from "react-bootstrap/Button";
import { Cpu } from "lucide-react"; 
import "./Header.css";

import logo from "../assets/images/logo5.png";


function Header() {
  return (
    <Navbar expand="lg" className="custom-navbar" sticky="top">
      <Container>
        <Navbar.Brand
  href="/"
  className="brand-logo d-flex align-items-center"
>
  <img
    src={logo}
    alt="IT Club Logo"
    className="brand-image"
  />
  <span className="brand-text">Mary Matha IT Club</span>
</Navbar.Brand>
        <Navbar.Toggle aria-controls="main-navbar" />

        <Navbar.Collapse id="main-navbar">
          <Nav className="mx-auto nav-links">
            <Nav.Link href="/">Home</Nav.Link>
            <Nav.Link href="/activities">Activities</Nav.Link>
            <Nav.Link href="/projects">Projects</Nav.Link>
            <Nav.Link href="/articles">Articles</Nav.Link>
            <Nav.Link href="/about">About</Nav.Link>
          </Nav>

        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;
