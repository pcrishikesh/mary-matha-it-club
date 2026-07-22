import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import Button from "react-bootstrap/Button";
import { Cpu } from "lucide-react";
import "./Header.css";

function Header() {
  return (
    <Navbar
      expand="lg"
      className="custom-navbar"
      sticky="top"
    >
      <Container>

        <Navbar.Brand
          href="/"
          className="brand-logo"
        >
          <Cpu size={30} />
          <span>Mary Matha IT Club</span>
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

          <div className="d-flex gap-3">
            <Button
              variant="outline-primary"
              className="login-btn"
            >
              Login
            </Button>

            <Button
              className="join-btn"
            >
              Join Us 🚀
            </Button>
          </div>

        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;