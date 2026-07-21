import { useEffect, useState } from "react";
import Student from "../../StudentTable/StudentTable";
import { Link } from "react-router-dom";
import { AiFillAudio, AiFillCamera } from "react-icons/ai";
import api from "../../../api/api";

function Students() {
  const [loading, setLoading] = useState(true);
  const [students, setStudents] = useState([]);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({});

  const fetchStudent = async () => {
    try {
      const response = await api.get(`/students?page=${page}&limit=5`);

      console.log(response.data);

      if (Array.isArray(response.data)) {
        setStudents(response.data);
      } else if (Array.isArray(response.data.students)) {
        setStudents(response.data.students);
        setPagination(response.data.pagination);
      } else {
        setStudents([]);
      }
    } catch (error) {
      console.log(error);
      setStudents([]);
    } finally {
      setLoading(false);
    }
  };

 useEffect(() => {
  fetchStudent();
}, [page]);

  return (
    <>
      <h1>Student Management</h1>

      <p>Manage all registered students here.</p>

      <Link to="/register">
        <button>Add New Student</button>
        <AiFillAudio />
        <AiFillCamera />
      </Link>

      {loading ? (
        <h3>Loading...</h3>
      ) : students.length > 0 ? (
        <Student students={students} setStudents={setStudents} />
      ) : (
        <h3>No Students Registered</h3>
      )}
{!loading && pagination.totalPages > 1 && (
  <div className="pagination">
    <button
      disabled={!pagination.hasPrevPage}
      onClick={() => setPage(page - 1)}
    >
      Previous
    </button>

    {Array.from(
      { length: pagination.totalPages },
      (_, index) => (
        <button
          key={index + 1}
          className={page === index + 1 ? "active-page" : ""}
          onClick={() => setPage(index + 1)}
        >
          {index + 1}
        </button>
      )
    )}

    <button
      disabled={!pagination.hasNextPage}
      onClick={() => setPage(page + 1)}
    >
      Next
    </button>
  </div>
)}
    </>
  );
}

export default Students;