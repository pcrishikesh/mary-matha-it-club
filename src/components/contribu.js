import { useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Modal,
} from "react-bootstrap";
import "./Contributions.css";

function Contributions() {
  const [show, setShow] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      name: "College Portal",
      image:
        "https://images.unsplash.com/photo-1461749280684-dccba630e2f6",
      description:
        "A complete college management portal for students and faculty. Features include attendance tracking, notices, assignments, and academic records.",
      technologies: "React, Node.js, Express, MongoDB",
      website: "#",
    },
    {
      name: "IT Club Website",
      image:
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
      description:
        "Official website of the IT Club showcasing activities, projects, articles, and student contributions.",
      technologies: "React Bootstrap, Node.js",
      website: "#",
    },
    {
      name: "Attendance Management System",
      image:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
      description:
        "A web-based attendance system that allows teachers to mark attendance and students to track records.",
      technologies: "MERN Stack",
      website: "#",
    },
  ];

  const handleShow = (project) => {
    setSelectedProject(project);
    setShow(true);
  };

  return (
    <section className="contributions-section py-5">
      <Container>
        <div className="text-center mb-5">
          <span className="contribution-badge">
            💡 STUDENT PROJECTS
          </span>

          <h2 className="contribution-heading mt-4">
            Our Contributions
          </h2>

          <p className="contribution-subtitle mt-3">
            Innovative websites, applications, and digital solutions
            developed by talented members of the Mary Matha IT Club.
          </p>
        </div>

        <Row className="text-center mb-5 stats-row">
          <Col md={4}>
            <h2>20+</h2>
            <p>Projects Built</p>
          </Col>

          <Col md={4}>
            <h2>50+</h2>
            <p>Student Contributors</p>
          </Col>

          <Col md={4}>
            <h2>10+</h2>
            <p>Technologies Used</p>
          </Col>
        </Row>

        <Row>
          {projects.map((project, index) => (
            <Col lg={4} md={6} className="mb-4" key={index}>
              <Card className="project-card h-100 border-0">
                <div className="image-wrapper">
                  <Card.Img
                    variant="top"
                    src={project.image}
                    className="project-image"
                  />
                </div>

                <Card.Body className="d-flex flex-column p-4">
                  <Card.Title className="project-title">
                    {project.name}
                  </Card.Title>

                  <p className="project-tech">
                    {project.technologies}
                  </p>

                  <div className="mt-auto d-flex gap-2">
                    <Button
                      className="visit-btn"
                      href={project.website}
                      target="_blank"
                    >
                      Visit Website
                    </Button>

                    <Button
                      className="read-btn"
                      onClick={() => handleShow(project)}
                    >
                      Read More
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        <Modal
  show={show}
  onHide={() => setShow(false)}
  size="lg"
  centered
  className="project-modal"
>
  {selectedProject && (
    <>
      <Modal.Body className="p-0">

        <div className="modal-banner">
          <img
            src={selectedProject.image}
            alt={selectedProject.name}
            className="modal-image"
          />

          <div className="modal-overlay">
            <h2>{selectedProject.name}</h2>
          </div>
        </div>

        <div className="p-4">

          <span className="tech-badge">
            {selectedProject.technologies}
          </span>

          <h4 className="mt-4">Project Overview</h4>

          <p className="modal-description">
            {selectedProject.description}
          </p>

          <div className="d-flex gap-3 mt-4">
            <Button
              className="visit-btn"
              href={selectedProject.website}
              target="_blank"
            >
              Visit Website 🚀
            </Button>

            <Button
              variant="outline-secondary"
              onClick={() => setShow(false)}
            >
              Close
            </Button>
          </div>

        </div>

      </Modal.Body>
    </>
  )}
</Modal>
      </Container>
    </section>
  );
}

export default Contributions;