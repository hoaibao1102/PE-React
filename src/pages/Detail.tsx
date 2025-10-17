import { MainAPI } from "../MainApi";
import { useState, useEffect } from "react";
import { Container, Card, Button, Row, Col } from "react-bootstrap";
import type { Student } from "../type.ts";
import { useParams, useNavigate } from "react-router-dom";

export default function Detail() {
  const { id } = useParams();
  const [student, setStudent] = useState<Student | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const baseUrl = MainAPI + `/${id}`;
  useEffect(() => {
    if (!id) return;
    const fetchData = async () => {
      await fetch(baseUrl, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      })
        .then((res) => {
          if (res.ok) {
            return res.json();
          } else {
            throw new Error("Network response was not ok.");
          }
        })
        .then((data) => {
          setStudent(data);
        })
        .catch((error) => {
          console.error("There was a problem with the fetch operation:", error);
        })
        .finally(() => {
          setLoading(false);
        });
    };
    fetchData();
  }, [id]);

  if (loading) {
    return (
      <Container style={{ padding: "20px 0" }}>
        <p>Loading...</p>
      </Container>
    );
  }

  if (!student) {
    return (
      <Container style={{ padding: "20px 0" }}>
        <p>Student not found</p>
        <Button variant="secondary" onClick={() => navigate("/")}>
          Back to Home
        </Button>
      </Container>
    );
  }

  return (
    <Container style={{ padding: "20px 0" }}>
      <Button
        variant="secondary"
        onClick={() => navigate("/")}
        className="mb-3"
      >
        ← Back to Home
      </Button>

      <Card>
        <Card.Header as="h3">Student Detail</Card.Header>
        <Card.Body>
          <Row>
            <Col md={4} className="text-center">
              <img
                src={student.image}
                alt={student.name}
                style={{
                  width: "200px",
                  height: "200px",
                  objectFit: "cover",
                  borderRadius: "8px",
                  marginBottom: "20px",
                }}
              />
            </Col>
            <Col md={8}>
              <h4>{student.name}</h4>
              <hr />
              <Row className="mb-2">
                <Col md={4}>
                  <strong>ID:</strong>
                </Col>
                <Col md={8}>{student.id}</Col>
              </Row>
              <Row className="mb-2">
                <Col md={4}>
                  <strong>Date of Birth:</strong>
                </Col>
                <Col md={8}>{student.dateofbirth}</Col>
              </Row>
              <Row className="mb-2">
                <Col md={4}>
                  <strong>Gender:</strong>
                </Col>
                <Col md={8}>{student.gender}</Col>
              </Row>
              <Row className="mb-2">
                <Col md={4}>
                  <strong>Class:</strong>
                </Col>
                <Col md={8}>{student.class}</Col>
              </Row>
              <Row className="mb-2">
                <Col md={4}>
                  <strong>Feedback:</strong>
                </Col>
                <Col md={8}>{student.feedback}</Col>
              </Row>
            </Col>
          </Row>
        </Card.Body>
      </Card>
    </Container>
  );
}
