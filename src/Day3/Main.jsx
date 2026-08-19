import React from "react";
import StudentsGet from "./StudentsGet";
import UpdateStudent from "./UpdateStudent";

const Main = () => {
  return (
    <div>
      <h1>Student Management</h1>

      <StudentsGet />

      <hr />

      <UpdateStudent />
    </div>
  );
};

export default Main;