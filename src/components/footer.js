import { Container, Row, Col } from "react-bootstrap";
import "./footer.css";

function Footer() {
  return (
    <footer className="footer-section">

      <Container>

        <Row className="gy-4">

          <Col lg={4}>
            <h3 className="footer-logo">
              Mary Matha IT Club
            </h3>

            <p className="footer-text">
              Empowering students through technology,
              innovation, collaboration, and real-world
              project development.
            </p>
          </Col>

          <Col lg={2} md={4}>
            <h5 className="footer-title">
              Quick Links
            </h5>

            <ul className="footer-links">
              <li><a href="/">Home</a></li>
              <li><a href="/">Activities</a></li>
              <li><a href="/">Projects</a></li>
              <li><a href="/">Newsletters</a></li>
            </ul>
          </Col>

          <Col lg={3} md={4}>
            <h5 className="footer-title">
              Contact
            </h5>

            <p className="footer-contact">
              📍 Mary Matha Arts & Science College
            </p>

            <p className="footer-contact">
              📧 itclub@marymatha.edu
            </p>

            <p className="footer-contact">
              📞 +91 XXXXX XXXXX
            </p>
          </Col>

          <Col lg={3} md={4}>
            <h5 className="footer-title">
              Follow Us
            </h5>

            <div className="social-icons">
              <a href="/">📘</a>
              <a href="/">📷</a>
              <a href="/">💼</a>
              <a href="/">▶️</a>
            </div>
          </Col>

        </Row>

        <hr className="footer-divider" />

        <div className="footer-bottom">
          © 2026 Mary Matha IT Club. All Rights Reserved.
        </div>

      </Container>

    </footer>
  );
}

export default Footer;