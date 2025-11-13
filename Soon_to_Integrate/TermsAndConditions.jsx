import React, { useState } from "react";
import {
  FaHandshake,
  FaShippingFast,
  FaUndo,
  FaShieldAlt,
  FaLeaf,
  FaStoreAlt,
} from "react-icons/fa";
import { Container, Row, Col, Card } from "react-bootstrap";

const termsData = [
  {
    icon: <FaLeaf size={24} className="text-success" />,
    title: "Who We Are",
    content:
      "We are a third-party platform that partners with farmers to offer natural and sustainable products to our customers.",
  },
  {
    icon: <FaHandshake size={24} className="text-success" />,
    title: "Third-Party Role",
    content:
      "We maintain our own inventory while also partnering with farmers to ensure reliable, transparent, and high-quality service to our customers.",
  },
  {
    icon: <FaShippingFast size={24} className="text-success" />,
    title: "Shipping & Fulfillment",
    content:
      "Shipping times may vary based on the farmer's location and the courier. While we assist in logistics, delays may occur beyond our control.",
  },
  {
    icon: <FaUndo size={24} className="text-success" />,
    title: "Returns & Complaints",
    content:
      "All return and complaint requests are handled in cooperation with the farmer. We help communicate and mediate where needed.",
  },
  {
    icon: <FaShieldAlt size={24} className="text-success" />,
    title: "Customer Responsibility",
    content:
      "Customers must use accurate information, follow proper order protocols, and refrain from abusive behavior or false claims.",
  },
  {
    icon: <FaStoreAlt size={24} className="text-success" />,
    title: "Marketplace Ethics",
    content:
      "We are committed to supporting small-scale agriculture and ethical selling. All suppliers must follow organic and legal standards.",
  },
];

const hoverStyle = {
  transition: "transform 0.3s ease, box-shadow 0.3s ease",
  cursor: "pointer",
};

const TermsAndConditions = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <div className="min-vh-100 py-5" style={{ backgroundColor: "#E6F4EA" }}>
      {/* Hero Section */}
      <Container className="mb-5 text-center bg-transparent">
        <h1 className="fw-bold text-success mb-3">Terms & Conditions</h1>
        <p className="lead text-muted">
          Please read carefully before using our services. These terms govern
          your relationship with our platform.
        </p>
      </Container>

      {/* Cards Section */}
      <Container className="bg-transparent">
        <Row className="g-4">
          {termsData.map((term, idx) => (
            <Col md={6} key={idx}>
              <Card
                className="h-100 border-0 p-3 rounded-4 bg-white"
                style={{
                  ...hoverStyle,
                  transform: hoveredIndex === idx ? "scale(1.03)" : "scale(1)",
                  boxShadow:
                    hoveredIndex === idx
                      ? "0 12px 20px rgba(0, 0, 0, 0.15)"
                      : "none",
                }}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div className="d-flex align-items-start">
                  <div className="me-3 mt-1">{term.icon}</div>
                  <div>
                    <h5 className="fw-semibold">{term.title}</h5>
                    <p className="text-muted mb-0">{term.content}</p>
                  </div>
                </div>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>

      {/* Footer Section */}
      <Container className="text-center mt-5 bg-transparent">
        <p className="text-muted">
          Have questions? Contact us at{" "}
          <a href="mailto:support@yourwebsite.com">support@yourwebsite.com</a>
        </p>
        <small className="text-muted">
          © 2025 YourWebsite — All rights reserved.
        </small>
      </Container>
    </div>
  );
};

export default TermsAndConditions;
