import { useState } from "react";
import { Container, Row, Col, Card, Modal } from "react-bootstrap";
import Carousel from "react-bootstrap/Carousel";
import "./Activities.css";

import img1 from "../assets/images/activites/image1.jpg"
import img2 from "../assets/images/activites/image2.jpg"
import img3 from "../assets/images/activites/image3.jpg"
import img4 from "../assets/images/activites/image4.jpg"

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
      title: "Plant Identification Campaign",
      date: "5 June 2026",
      image:img1,
      description:
        "Conducted a Plant Identification Campaign across the campus to promote environmental awareness. Students identified and documented various plant species, encouraging biodiversity conservation and the use of digital tools for learning about native plants.",
    },
    {
      title:"Alan Turing Day Documentary Screening",
      date:"24 june 2026",
      image:img2,
      description:`Organized a screening of the documentary "The Life and Death of Alan Turing" in connection with Alan Turing Day for IT Club members. The programme highlighted Alan Turing's pioneering contributions to computer science and artificial intelligence, followed by a discussion among participants. Eight students participated in the programme.`,
    },
    {
      title:"Cyber Security Awareness Campaign",
      date:"17 july 2026",
      image:img3,
      description:" Conducted a campus-wide Cyber Security Awareness Campaign focusing on safe online practices, password security, phishing awareness, digital privacy, and responsible internet usage. Awareness materials and promotional posters were prepared as part of the campaign.",
    },
    {
      title:"FIFA World Cup Winner Prediction Contest",
      date:"june-july 2026",
      image:img4,
      description:"Organized a FIFA World Cup Winner Prediction Contest online thorugh the website developed by IT club member , Mr Faris Moideen to engage students during the tournament. Participants predicted the eventual FIFA World Cup champion, promoting interaction and enthusiasm among students through a fun, technology-enabled activity."
    }
    
  ];

  return (
    <section className="activities-section py-5">
      <Container>
        <div className="text-center mb-5">
      

          <h2 className="activity-heading mt-4">
            IT Club Activities (2026)
          </h2>

        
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