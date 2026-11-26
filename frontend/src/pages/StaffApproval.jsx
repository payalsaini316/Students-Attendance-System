
import { useEffect, useState } from "react";
import api from "../services/api";
import "./StaffApproval.css";

function StaffApproval() {
  const [staff, setStaff] = useState([]);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch pending staff and student requests
  const fetchRequests = async () => {
    try {
      const [staffResponse, studentResponse] = await Promise.all([
        api.get("/admin/staff/pending"),
        api.get("/admin/students/pending")
      ]);

      setStaff(staffResponse.data.staff || []);
      setStudents(studentResponse.data.students || []);

    } catch (error) {
      console.error("Approval requests loading error:", error);

      alert(
        error.response?.data?.message ||
        "Approval requests load nahi hui. Backend check karo."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  // Approve staff
  const approveStaff = async (id) => {
    try {
      await api.patch(`/admin/staff/${id}/approve`);

      alert("Staff approved successfully!");
      fetchRequests();

    } catch (error) {
      alert(error.response?.data?.message || "Staff approval failed");
    }
  };

  // Reject staff
  const rejectStaff = async (id) => {
    if (!window.confirm("Reject this staff request?")) return;

    try {
      await api.patch(`/admin/staff/${id}/reject`);

      alert("Staff request rejected!");
      fetchRequests();

    } catch (error) {
      alert(error.response?.data?.message || "Staff rejection failed");
    }
  };

  // Approve student
  const approveStudent = async (id) => {
    try {
      await api.patch(`/admin/students/${id}/approve`);

      alert("Student approved successfully!");
      fetchRequests();

    } catch (error) {
      alert(error.response?.data?.message || "Student approval failed");
    }
  };

  // Reject student
  const rejectStudent = async (id) => {
    if (!window.confirm("Reject this student registration?")) return;

    try {
      await api.patch(`/admin/students/${id}/reject`);

      alert("Student registration rejected!");
      fetchRequests();

    } catch (error) {
      alert(error.response?.data?.message || "Student rejection failed");
    }
  };

  if (loading) {
    return <p>Loading approval requests...</p>;
  }

  return (
    <div className="staff-approval">

      <h2>Registration Approval</h2>

      <p>Review and manage student and staff registration requests.</p>

      {/* Summary */}
      <div className="approval-summary">
        <div className="summary-card">
          <h3>{students.length}</h3>
          <p>Pending Students</p>
        </div>

        <div className="summary-card">
          <h3>{staff.length}</h3>
          <p>Pending Staff</p>
        </div>
      </div>

      {/* STUDENT APPROVAL SECTION */}
      <section className="approval-section">

        <h2>Student Approval</h2>
        <p>Review student registration requests.</p>

        {students.length === 0 ? (
          <p className="empty-message">
            No pending student requests.
          </p>
        ) : (
          <div className="approval-list">

            {students.map((student) => (
              <div className="staff-card" key={student._id}>

                <h3>{student.name}</h3>

                <p>Email: {student.email}</p>
                <p>Mobile: {student.mobile}</p>
                <p>Student ID: {student.studentId}</p>
                <p>Class: {student.className}</p>
                <p>Section: {student.section}</p>

                <div className="approval-actions">

                  <button
                    className="approve-btn"
                    onClick={() => approveStudent(student._id)}
                  >
                    Approve
                  </button>

                  <button
                    className="reject-btn"
                    onClick={() => rejectStudent(student._id)}
                  >
                    Reject
                  </button>

                </div>
              </div>
            ))}

          </div>
        )}

      </section>

      {/* STAFF APPROVAL SECTION */}
      <section className="approval-section">

        <h2>Staff Approval</h2>
        <p>Review staff registration requests.</p>

        {staff.length === 0 ? (
          <p className="empty-message">
            No pending staff requests.
          </p>
        ) : (
          <div className="approval-list">

            {staff.map((person) => (
              <div className="staff-card" key={person._id}>

                <h3>{person.name}</h3>

                <p>Email: {person.email}</p>
                <p>Mobile: {person.mobile}</p>
                <p>Staff ID: {person.staffId}</p>
                <p>Designation: {person.designation}</p>

                <div className="approval-actions">

                  <button
                    className="approve-btn"
                    onClick={() => approveStaff(person._id)}
                  >
                    Approve
                  </button>

                  <button
                    className="reject-btn"
                    onClick={() => rejectStaff(person._id)}
                  >
                    Reject
                  </button>

                </div>
              </div>
            ))}

          </div>
        )}

      </section>

    </div>
  );
}

export default StaffApproval;
