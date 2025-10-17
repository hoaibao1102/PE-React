import { MainAPI } from "../MainApi";
import { useState, useEffect } from "react";
import { Container, Form, Button, Card } from "react-bootstrap";
import type { Student } from "../type.ts";
import { useNavigate, useParams } from "react-router-dom";
import { useFormik } from "formik";
import { toast } from "react-toastify";
import * as Yup from "yup";

export default function EditStudent() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  const formik = useFormik({
    initialValues: {
      id: "",
      name: "",
      dateofbirth: "",
      gender: "",
      class: "",
      image: "",
      feedback: "",
    },
    validationSchema: Yup.object({
      name: Yup.string()
        .required("Name is required")
        .test("min-words", "Name must contain more than 2 words", (value) => {
          if (!value) return false;
          const words = value.trim().split(/\s+/);
          return words.length >= 3;
        }),
      dateofbirth: Yup.date()
        .required("Date of Birth is required")
        .max(new Date(), "Date of Birth must be in the past")
        .typeError("Date of Birth must be a valid date"),
      gender: Yup.string()
        .required("Gender is required")
        .oneOf(
          ["true", "false"],
          "Gender must be True (Male) or False (Female)"
        ),
      class: Yup.string().required("Class is required").trim(),
      image: Yup.string()
        .required("Image URL is required")
        .matches(
          /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/,
          "Image must be a valid URL"
        ),
      feedback: Yup.string().optional(),
    }),
    onSubmit: (values) => {
      fetch(`${MainAPI}/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      })
        .then((response) => {
          if (response.ok) {
            return response.json();
          } else {
            throw new Error("Failed to update student");
          }
        })
        .then(() => {
          toast.success("Student updated successfully!", {
            autoClose: 2000,
          });
          setTimeout(() => {
            navigate("/management");
          }, 2000);
        })
        .catch((error) => {
          console.error("Error updating student:", error);
          toast.error("Failed to update student");
        });
    },
  });

  useEffect(() => {
    if (!id) return;

    fetch(`${MainAPI}/${id}`, {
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
      .then((data: Student) => {
        formik.setValues({
          id: data.id.toString(),
          name: data.name,
          dateofbirth: data.dateofbirth,
          gender: data.gender,
          class: data.class,
          image: data.image,
          feedback: data.feedback || "",
        });
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching student:", error);
        toast.error("Failed to load student data");
        setLoading(false);
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  if (loading) {
    return (
      <Container style={{ padding: "20px 0" }}>
        <Card>
          <Card.Body>
            <p>Loading student data...</p>
          </Card.Body>
        </Card>
      </Container>
    );
  }

  return (
    <Container style={{ padding: "20px 0", maxWidth: "600px" }}>
      <Card>
        <Card.Header>
          <h3>Edit Student</h3>
        </Card.Header>
        <Card.Body>
          <Form onSubmit={formik.handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>ID</Form.Label>
              <Form.Control type="text" value={formik.values.id} disabled />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Name *</Form.Label>
              <Form.Control
                type="text"
                name="name"
                value={formik.values.name}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder="Enter student name (more than 2 words)"
                isInvalid={formik.touched.name && !!formik.errors.name}
              />
              <Form.Control.Feedback type="invalid">
                {formik.errors.name}
              </Form.Control.Feedback>
              <Form.Text className="text-muted">
                Name must contain more than 2 words
              </Form.Text>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Date of Birth *</Form.Label>
              <Form.Control
                type="date"
                name="dateofbirth"
                value={formik.values.dateofbirth}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                isInvalid={
                  formik.touched.dateofbirth && !!formik.errors.dateofbirth
                }
              />
              <Form.Control.Feedback type="invalid">
                {formik.errors.dateofbirth}
              </Form.Control.Feedback>
              <Form.Text className="text-muted">
                Must be a valid birthday (in the past)
              </Form.Text>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Gender *</Form.Label>
              <Form.Select
                name="gender"
                value={formik.values.gender}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                isInvalid={formik.touched.gender && !!formik.errors.gender}
              >
                <option value="">Select gender</option>
                <option value="true">True (Male)</option>
                <option value="false">False (Female)</option>
              </Form.Select>
              <Form.Control.Feedback type="invalid">
                {formik.errors.gender}
              </Form.Control.Feedback>
              <Form.Text className="text-muted">
                Gender: True = Male, False = Female
              </Form.Text>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Class *</Form.Label>
              <Form.Control
                type="text"
                name="class"
                value={formik.values.class}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder="Enter class"
                isInvalid={formik.touched.class && !!formik.errors.class}
              />
              <Form.Control.Feedback type="invalid">
                {formik.errors.class}
              </Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Image URL *</Form.Label>
              <Form.Control
                type="url"
                name="image"
                value={formik.values.image}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder="Enter image URL"
                isInvalid={formik.touched.image && !!formik.errors.image}
              />
              <Form.Control.Feedback type="invalid">
                {formik.errors.image}
              </Form.Control.Feedback>
              <Form.Text className="text-muted">Must be a valid URL</Form.Text>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Feedback (Optional)</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="feedback"
                value={formik.values.feedback}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder="Enter feedback (optional)"
              />
              <Form.Text className="text-muted">
                This field is optional
              </Form.Text>
            </Form.Group>

            <div className="d-flex gap-2">
              <Button
                variant="primary"
                type="submit"
                disabled={formik.isSubmitting}
              >
                {formik.isSubmitting ? "Updating..." : "Update Student"}
              </Button>
              <Button
                variant="secondary"
                onClick={() => navigate("/management")}
                disabled={formik.isSubmitting}
              >
                Cancel
              </Button>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
}
