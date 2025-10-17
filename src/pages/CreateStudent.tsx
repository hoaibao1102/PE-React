import { MainAPI } from "../MainApi";
import { Container, Form, Button, Card } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import { toast } from "react-toastify";
import * as Yup from "yup";

export default function CreateStudent() {
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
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
      fetch(MainAPI, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      })
        .then((response) => {
          if (response.ok) {
            return response.json();
          } else {
            throw new Error("Failed to create student");
          }
        })
        .then(() => {
          toast.success("Student created successfully!", {
            autoClose: 2000,
          });
          setTimeout(() => {
            navigate("/management");
          }, 2000);
        })
        .catch((error) => {
          console.error("Error creating student:", error);
          toast.error("Failed to create student");
        });
    },
  });

  return (
    <Container style={{ padding: "20px 0", maxWidth: "600px" }}>
      <Card>
        <Card.Header>
          <h3>Add New Student</h3>
        </Card.Header>
        <Card.Body>
          <Form onSubmit={formik.handleSubmit}>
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
                {formik.isSubmitting ? "Creating..." : "Create Student"}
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
