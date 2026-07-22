import { useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Modal,
} from "react-bootstrap";
import "./Newsletter.css";

function NewsletterSection() {
  const [show, setShow] = useState(false);
  const [selectedNews, setSelectedNews] = useState(null);

  const handleShow = (news) => {
    setSelectedNews(news);
    setShow(true);
  };

  const handleClose = () => {
    setShow(false);
  };

  const newsletters = [
    {
      title: "Web Development Bootcamp Successfully Completed",
      date: "July 15, 2026",
      image:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
      description:
        "Students completed an intensive workshop covering React, Bootstrap, and modern web development practices.",
      content:
        "The IT Club successfully conducted a Web Development Bootcamp where students learned HTML, CSS, JavaScript, React, Bootstrap, and modern frontend development techniques. Participants worked on real-world projects, collaborated with peers, and gained hands-on experience in building responsive web applications.",
    },
    {
      title: "Hackathon 2026 Winners Announced",
      date: "June 28, 2026",
      image:
        "https://images.unsplash.com/photo-1504384308090-c894fdcc538d",
      description:
        "The annual IT Club Hackathon saw teams develop innovative solutions in just 24 hours.",
      content:
        "Hackathon 2026 brought together talented students from various departments. Teams worked around the clock to create innovative software solutions, websites, and mobile applications. The event encouraged creativity, teamwork, and problem-solving while providing valuable experience in software development.",
    },
    {
      title: "AI & Future Technologies Seminar",
      date: "May 20, 2026",
      image:
        "https://images.unsplash.com/photo-1485827404703-89b55fcc595e",
      description:
        "Industry experts shared insights into AI, machine learning, and emerging technologies.",
      content:
        "The seminar focused on Artificial Intelligence, Machine Learning, and future technology trends. Industry professionals shared their experiences, discussed career opportunities, and demonstrated real-world AI applications. Students gained valuable insights into one of the fastest-growing fields in technology.",
    },
  ];

  return (
    <section className="newsletter-section py-5">
      <Container>
        <div className="text-center mb-5">
          <span className="newsletter-badge">
            📰 LATEST UPDATES
          </span>

          <h2 className="newsletter-heading mt-4">
            Club Newsletters
          </h2>

          <p className="newsletter-subtitle mt-3">
            Stay informed with the latest activities,
            achievements, announcements, and events
            from the Mary Matha IT Club.
          </p>
        </div>

        <Row>
          {newsletters.map((item, index) => (
            <Col lg={4} md={6} className="mb-4" key={index}>
              <Card className="newsletter-card border-0 h-100">
                <div className="newsletter-image-wrapper">
                  <Card.Img
                    variant="top"
                    src={item.image}
                    className="newsletter-image"
                  />
                </div>

                <Card.Body className="d-flex flex-column p-4">
                  <small className="newsletter-date">
                    📅 {item.date}
                  </small>

                  <Card.Title className="newsletter-title mt-2">
                    {item.title}
                  </Card.Title>

                  <Card.Text className="newsletter-text">
                    {item.description}
                  </Card.Text>

                  <Button
                    className="newsletter-btn mt-auto"
                    onClick={() => handleShow(item)}
                  >
                    Read Article →
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
<Modal
  show={show}
  onHide={handleClose}
  centered
  size="lg"
  className="newsletter-modal"
>
  {selectedNews && (
    <Modal.Body className="p-0">

      <div className="news-banner">
        <img
          src={selectedNews.image}
          alt={selectedNews.title}
          className="news-modal-image"
        />

        <button
          className="close-news-btn"
          onClick={handleClose}
        >
          ✕
        </button>

        <div className="news-overlay">
          <div>
            <span className="news-date-badge">
              📅 {selectedNews.date}
            </span>

            <h2 className="mt-3">
              {selectedNews.title}
            </h2>
          </div>
        </div>
      </div>

      <div className="news-content-wrapper">
        <p className="news-content">
          {selectedNews.content}
        </p>

        <Button
          className="newsletter-btn mt-3"
          onClick={handleClose}
        >
          Back to News
        </Button>
      </div>

    </Modal.Body>
  )}
</Modal>

      </Container>
    </section>
  );
}

export default NewsletterSection;