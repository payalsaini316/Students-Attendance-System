
import api from "./api";

// Get all students
export const getStudents = async () => {
  const response = await api.get("/students");
  return response.data.students || [];
};

// Add student
export const addStudent = async (data) => {
  const response = await api.post("/students", data);
  return response.data;
};

// Update student
export const updateStudent = async (id, data) => {
  const response = await api.put(`/students/${id}`, data);
  return response.data;
};

// Delete student
export const deleteStudent = async (id) => {
  const response = await api.delete(`/students/${id}`);
  return response.data;
};
