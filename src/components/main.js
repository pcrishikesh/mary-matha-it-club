import { Container, Button } from "react-bootstrap";
import "./HeroSection.css";

function HeroSection() {
  return (
    <section className="hero-section">
      <div className="hero-overlay">
        <Container className="text-center">

          <span className="hero-badge">
            🚀 Innovation • Coding • Technology
          </span>

          <h1 className="hero-title mt-4">
            Welcome to
            <br />
            <span>Mary Matha IT Club</span>
          </h1>

          <p className="hero-description">
            A community of passionate developers, designers, and innovators
            building the future through technology, creativity, and teamwork.
          </p>

          <div className="d-flex justify-content-center gap-3 flex-wrap mt-4">
            <Button variant="primary" size="lg">
              Join Us
            </Button>

            <Button variant="outline-light" size="lg">
              View Projects
            </Button>
          </div>

        </Container>
      </div>
    </section>
  );
}

export default HeroSection;