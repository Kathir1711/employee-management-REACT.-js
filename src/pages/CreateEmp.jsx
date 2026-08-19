import axios from "axios";
import React, { useState } from "react";

const CreateEmp = () => {
  let [employee, setEmployee] = useState({
    ename: "",
    email: "",
    designation: "",
  });

  let handleChange = (e) => {
    setEmployee({ ...employee, [e.target.name]: e.target.value });
  };

  let handleSubmit = async (e) => {
    e.preventDefault();

    if (!employee.ename || !employee.email || !employee.designation) {
      window.alert("Please fill all the fields!!!");
      return;
    }

    await axios.post("http://localhost:4000/employees", employee); // Promise<Object--data>
    window.alert("Employee Details Added Succesfully!!!");

    location.assign("http://localhost:5173/viewall");
  };

  return (
    <center>
      <h2>Create Employee</h2>

      <form onSubmit={handleSubmit}>
        <table cellPadding="10px">
          <tbody>
            <tr>
              <td>Name</td>
              <td>
                <input
                  type="text"
                  name="ename"
                  value={employee.ename}
                  onChange={handleChange}
                />
              </td>
            </tr>
            <tr>
              <td>Email</td>
              <td>
                <input
                  type="email"
                  name="email"
                  value={employee.email}
                  onChange={handleChange}
                />
              </td>
            </tr>
            <tr>
              <td>Designation</td>
              <td>
                <input
                  type="text"
                  name="designation"
                  value={employee.designation}
                  onChange={handleChange}
                />
              </td>
            </tr>
            <tr>
              <td colSpan="2">
                <button type="submit">Create Employee</button>
              </td>
            </tr>
          </tbody>
        </table>
      </form>
    </center>
  );
};

export default CreateEmp;
