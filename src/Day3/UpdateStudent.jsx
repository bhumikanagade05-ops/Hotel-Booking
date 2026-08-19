import React, { useState } from "react";
import axios from "axios";

const UpdateStudent = () => {
  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");

  const updateStudent = async () => {
    try {
      const response = await axios.put(
        `http://localhost:5000/api/students/${id}`,
        {
          id: Number(id),
          name: name,
          course: course
        }
      );

      console.log(response.data);
      alert("Student updated successfully!");
    } catch (error) {
      console.log(error);
      alert("Update failed!");
    }
  };

  return (
    <div>
      <h2>Update Student</h2>

      <input
        type="number"
        placeholder="Enter ID"
        value={id}
        onChange={(e) => setId(e.target.value)}
      />

      <br /><br />

      <input
        type="text"
        placeholder="Enter new name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br /><br />

      <input
        type="text"
        placeholder="Enter new course"
        value={course}
        onChange={(e) => setCourse(e.target.value)}
      />

      <br /><br />

      <button onClick={updateStudent}>
        Update Student
      </button>
    </div>
  );
};

export default UpdateStudent;