import { useState, useEffect } from "react";
import { Modal, Button } from "react-bootstrap";
import "./WelcomeModal.css";


function WelcomeModal() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    setShow(true);
  }, []);

  return (
    <Modal
      show={show}
      onHide={() => setShow(false)}
      centered
      size="lg"
      backdrop="static"
    >
      <div className="welcome-modal">
        <Modal.Body className="text-center p-5">
          
          <div className="glow-circle"></div>

          <h1 className="welcome-title">
            🚀 MARY MATHA IT CLUB
          </h1>

          <p className="welcome-subtitle">
            Innovate • Build • Create
          </p>

          <h4 className="mt-4">
            Welcome to the Future of Technology
          </h4>

          <p className="text-light mt-3">
            Explore projects, events, workshops,
            hackathons and innovations created by
            passionate student developers.
          </p>

          <Button
            size="lg"
            className="explore-btn mt-3"
            onClick={() => setShow(false)}
          >
            Explore Now →
          </Button>

        </Modal.Body>
      </div>
    </Modal>
  );
}

export default WelcomeModal;