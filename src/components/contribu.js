import { useState } from "react";
import { Container, Row, Col, Card, Button, Modal } from "react-bootstrap";
import "./Contributions.css";

import img1 from "../assets/images/contributions/image1.jpg";
import img2 from "../assets/images/contributions/image2.jpg";
import img3 from "../assets/images/contributions/image3.jpg";
import img4 from "../assets/images/contributions/image4.jpg";
import img5 from "../assets/images/contributions/image5.jpg";
import img6 from "../assets/images/contributions/image6.jpg";
import img7 from "../assets/images/contributions/image7.jpg";
import img8 from "../assets/images/contributions/image8.jpg";
import img9 from "../assets/images/contributions/image9.jpg";

function Contributions() {
  const [show, setShow] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      name: "College Library Entry–Exit Management System",
      image: img5,
      description: `Developed and maintained a digital entry–exit management system for the college library.
Automated the recording of student and visitor entry/exit details.
Reduced manual register maintenance and improved the accuracy of library usage records.`,
      website: "http://library.marymathacollege.ac.in/inout/login.php",
    },
    {
      name: "Online Event Report Generation System",
      image: img6,
      description: `Developed an online event report submission system for teaching staff.
Automatically generated standardized event reports for documentation and IQAC requirements.
Simplified report preparation and ensured consistency across departments.`,
      website: "https://forms.gle/tScqehCYu7Gad4zR7",
    },
    {
      name: "Online Event Request System",
      image: img7,
      description: `Developed an online platform for submitting event requests by departments, clubs, and cells.
Streamlined the event approval process.
Centralized event information for better coordination and record management.`,
      website: "https://forms.gle/jqDxpfYHqhCZgxgNA",
    },
    {
      name: " MMCTT – Online Timetable Entry Portal",
      image: img9,
      description: `Designed and maintained the MMCTT online timetable entry portal.
Enabled faculty members to enter timetable and subject allocation details digitally.
Simplified timetable preparation and minimized manual data entry errors.`,
      website: "https://mmctt.pages.dev/",
    },
    {
      name: "College Automation System Support",
      image: img8,
      description: `Provided technical support for various college automation initiatives.
Assisted in maintaining web-based administrative applications.`,
      website: " https://tcs.marymathacollege.ac.in/",
    },
    {
      name: "College Fine Arts Score board Website",
      image: img2,
      description: `Developed the official website for the College Fine Arts Festival.
Published event schedules, department-wise scoreboards, and competition results.
Integrated Google Sheets for real-time score updates.`,
      website: "https://aaravam26.pages.dev/",
    },
    {
      name: "FIFA World Cup Winner Prediction Contest Website",
      image: img1,
      description: `Designed and hosted an online prediction portal for the FIFA World Cup.
Allowed participants to submit match winner predictions digitally.
Automated the collection and management of participant responses.
Developed by: Faris Moideen

BSc Computer Science 2025-2029 Batch`,
      website: " https://wchub.pages.dev",
    },
    {
      name: " Website Development and Maintenance",
      image: img4,
      description:
        "Timely updation of college website with events, news and achievements",
      website: "https://marymathacollege.ac.in/",
    },
    {
      name: "Gateease",
      image: img3,
      description: `Designed and developed GateEase, a web-based digital gate pass management system for Mary Matha Arts & Science College.
Streamlined the process of issuing, approving, and managing gate passes through an online platform.
Improved efficiency by replacing manual gate pass procedures with a secure digital workflow for students and the institution.

Developed by: Adwaith Pramod and Team

B.Sc. Computer Science (2023–2026 Batch)`,
      website: "https://gateease.marymathacollege.ac.in/",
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
          <h2 className="contribution-heading mt-4">
            IT Club Digital Contributions
          </h2>
        </div>

        {/* <Row className="text-center mb-5 stats-row">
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
        </Row> */}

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
