import { useState } from "react";
import { Container, Row, Col, Card, Modal } from "react-bootstrap";
import Carousel from "react-bootstrap/Carousel";
import "./Activities.css";

function Activities() {
  const [show, setShow] = useState(false);
  const [selectedImage, setSelectedImage] = useState("");

  const handleShow = (image) => {
    setSelectedImage(image);
    setShow(true);
  };

  const handleClose = () => setShow(false);

  const activities = [
    {
      title: "Web Development Workshop",
      date: "15 March 2026",
      image:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
      description:
        "Students learned React, Bootstrap, and modern web development practices.",
    },
    {
      title: "Hackathon 2026",
      date: "20 April 2026",
      image:
        "https://images.unsplash.com/photo-1504384308090-c894fdcc538d",
      description:
        "Teams collaborated to build innovative software solutions within 24 hours.",
    },
    {
      title: "AI & Future Tech Seminar",
      date: "10 May 2026",
      image:
        "https://images.unsplash.com/photo-1485827404703-89b55fcc595e",
      description:
        "Industry experts shared insights on AI, machine learning, and emerging technologies.",
    },
  ];

  return (
    <section className="activities-section py-5">
      <Container>
        <div className="text-center mb-5">
          <span className="activity-badge">
            🚀 EVENTS & WORKSHOPS
          </span>

          <h2 className="activity-heading mt-4">
            Our Activities
          </h2>

          <p className="activity-subtitle mt-3">
            Discover workshops, hackathons, seminars, and innovative
            events organized by the Mary Matha IT Club.
          </p>
        </div>

        <Carousel
          interval={4000}
          indicators={false}
          className="activity-carousel"
        >
          {activities.map((activity, index) => (
            <Carousel.Item key={index}>
              <Card className="activity-card border-0 mx-auto">
                <Row className="g-0 align-items-center">
                  <Col lg={5}>
                    <div className="image-wrapper">
                      <Card.Img
                        src={activity.image}
                        className="activity-image"
                        onClick={() => handleShow(activity.image)}
                      />
                    </div>
                  </Col>

                  <Col lg={7}>
                    <Card.Body className="p-4 p-lg-5">
                      <small className="activity-date">
                        📅 {activity.date}
                      </small>

                      <Card.Title className="activity-title mt-3">
                        {activity.title}
                      </Card.Title>

                      <Card.Text className="activity-description mt-3">
                        {activity.description}
                      </Card.Text>

                      <button
                        className="activity-btn mt-4"
                        onClick={() => handleShow(activity.image)}
                      >
                        View Activity →
                      </button>
                    </Card.Body>
                  </Col>
                </Row>
              </Card>
            </Carousel.Item>
          ))}
        </Carousel>
      </Container>

      <Modal
        show={show}
        onHide={handleClose}
        centered
        size="lg"
      >
        <Modal.Body className="p-0">
          <img
            src={selectedImage}
            alt="Activity"
            className="img-fluid w-100"
          />
        </Modal.Body>
      </Modal>
    </section>
  );
}

export default Activities;