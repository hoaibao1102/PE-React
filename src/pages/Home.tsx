import { MainAPI } from "../MainApi";
import { useState, useEffect } from "react";
import { Container, Table, Button } from "react-bootstrap";
import type { Student } from "../type.ts";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const baseUrl = MainAPI;
  const [data, setData] = useState<Student[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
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
          // Sort by name ascending
          const sortedData = data.sort((a: Student, b: Student) =>
            a.name.localeCompare(b.name)
          );
          setData(sortedData);
        })
        .catch((error) => {
          console.error("There was a problem with the fetch operation:", error);
        });
    };
    fetchData();
  }, [baseUrl]);

  const handleViewDetail = (id: string | number) => {
    navigate(`/student/${id}`);
  };

  return (
    <div>
      <Container style={{ padding: "20px 0" }}>
        <h2>Student List</h2>
        <Table striped bordered hover>
          <thead>
            <tr>
              <th>Id</th>
              <th>Name</th>
              <th>Date of Birth</th>
              <th>Gender</th>
              <th>Class</th>
              <th>Image</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {data.map((stu) => (
              <tr key={stu.id}>
                <td>
                  <Button
                    variant="primary"
                    size="sm"
                    style={{
                      border: "none",
                      padding: 0,
                      background: "none",
                      color: "black",
                      cursor: "pointer",
                    }}
                    onClick={() => navigate(`/student/${stu.id}`)}
                  >
                    {stu.id}
                  </Button>
                </td>
                <td>{stu.name}</td>
                <td>{stu.dateofbirth}</td>
                <td>{stu.gender ? "MALE" : "FEMALE"}</td>
                <td>{stu.class}</td>
                <td>
                  <img
                    src={stu.image}
                    alt={stu.name}
                    style={{
                      width: "50px",
                      height: "50px",
                      objectFit: "cover",
                      borderRadius: "4px",
                    }}
                  />
                </td>
                <td>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => handleViewDetail(stu.id)}
                  >
                    Detail
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Container>
    </div>
  );
}
