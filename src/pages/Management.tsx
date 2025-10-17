import { MainAPI } from "../MainApi";
import { useState, useEffect, useCallback } from "react";
import { Container, Table, Button, Pagination } from "react-bootstrap";
import type { Student } from "../type.ts";
import { useNavigate } from "react-router-dom";
import { MdModeEdit } from "react-icons/md";
import { FaTrashAlt } from "react-icons/fa";
export default function Management() {
  const baseUrl = MainAPI;
  const [data, setData] = useState<Student[]>([]);
  const navigate = useNavigate();

  const fetchData = useCallback(async () => {
    try {
      const response = await fetch(baseUrl, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (response.ok) {
        const result = await response.json();
        setData(result);
      } else {
        throw new Error("Network response was not ok.");
      }
    } catch (error) {
      console.error("There was a problem with the fetch operation:", error);
    }
  }, [baseUrl]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleCreate = () => {
    navigate("/management/addStudent");
  };

  const handleEdit = (id: string | number) => {
    navigate(`/management/edit/${id}`);
  };

  const handleDelete = async (id: string | number) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      try {
        const response = await fetch(`${baseUrl}/${id}`, {
          method: "DELETE",
        });

        if (response.ok) {
          alert("Student deleted successfully!");
          fetchData(); // Refresh the list
        } else {
          throw new Error("Failed to delete student");
        }
      } catch (error) {
        console.error("Error deleting student:", error);
        alert("Failed to delete student");
      }
    }
  };

  // ============ PAGINATION ============
  const numRowsPerPage = 5;
  const [currentPage, setCurrentPage] = useState(1);
  const [paginatedData, setPaginatedData] = useState<Student[]>([]);

  useEffect(() => {
    const sortedApi = [...data].sort((a: Student, b: Student) => {
      const aId = typeof a.id === "string" ? parseInt(a.id) : a.id;
      const bId = typeof b.id === "string" ? parseInt(b.id) : b.id;
      return bId - aId;
    });

    const start = (currentPage - 1) * numRowsPerPage;
    const end = start + numRowsPerPage;
    setPaginatedData(sortedApi.slice(start, end));
  }, [data, currentPage]);

  const numPages = Math.ceil(data.length / numRowsPerPage);

  const paginationItems = [];
  const addEllipsis = (key: string) =>
    paginationItems.push(<Pagination.Ellipsis key={key} disabled />);

  paginationItems.push(
    <Pagination.Prev
      key="prev"
      onClick={() => setCurrentPage(Math.max(currentPage - 1, 1))}
      disabled={currentPage === 1}
    />
  );

  if (numPages <= 8) {
    for (let i = 1; i <= numPages; i++) {
      paginationItems.push(
        <Pagination.Item
          key={i}
          active={i === currentPage}
          onClick={() => setCurrentPage(i)}
        >
          {i}
        </Pagination.Item>
      );
    }
  } else {
    if (currentPage > 2) {
      paginationItems.push(
        <Pagination.Item key={1} onClick={() => setCurrentPage(1)}>
          1
        </Pagination.Item>
      );
      if (currentPage > 3) addEllipsis("ellipsis-prev");
    }

    const startPage = Math.max(1, currentPage - 1);
    const endPage = Math.min(numPages, currentPage + 1);
    for (let i = startPage; i <= endPage; i++) {
      paginationItems.push(
        <Pagination.Item
          key={i}
          active={i === currentPage}
          onClick={() => setCurrentPage(i)}
        >
          {i}
        </Pagination.Item>
      );
    }

    if (currentPage < numPages - 1) {
      if (currentPage < numPages - 2) addEllipsis("ellipsis-next");
      paginationItems.push(
        <Pagination.Item
          key={numPages}
          onClick={() => setCurrentPage(numPages)}
        >
          {numPages}
        </Pagination.Item>
      );
    }
  }

  paginationItems.push(
    <Pagination.Next
      key="next"
      onClick={() => setCurrentPage(Math.min(currentPage + 1, numPages))}
      disabled={currentPage === numPages}
    />
  );

  return (
    <Container style={{ padding: "20px 0" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px",
        }}
      >
        <h2>Student Management</h2>
        <Button variant="success" onClick={handleCreate}>
          + Add New Student
        </Button>
      </div>

      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>Id</th>
            <th>Name</th>
            <th>Date of Birth</th>
            <th>Gender</th>
            <th>Class</th>
            <th>Image</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {paginatedData.length === 0 ? (
            <tr>
              <td colSpan={7} className="text-center">
                No students found
              </td>
            </tr>
          ) : (
            paginatedData.map((stu) => (
              <tr key={stu.id}>
                <td>{stu.id}</td>
                <td>{stu.name}</td>
                <td>{stu.dateofbirth}</td>
                <td>{stu.gender ? "MALE" : "FEMALE"}</td>
                <td>{stu.class}</td>
                <td className="image">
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
                  <div className="btn-wrapper">
                    <Button
                      variant="warning"
                      onClick={() => handleEdit(stu.id)}
                      title="Edit"
                    >
                      <MdModeEdit />
                    </Button>
                    <Button
                      variant="danger"
                      onClick={() => handleDelete(stu.id)}
                      title="Delete"
                    >
                      <FaTrashAlt />
                    </Button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </Table>

      {/* Pagination */}
      {numPages > 1 && (
        <div className="d-flex justify-content-center mt-3">
          <Pagination>{paginationItems}</Pagination>
        </div>
      )}
    </Container>
  );
}
