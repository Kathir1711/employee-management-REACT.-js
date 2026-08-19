import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams, NavLink } from "react-router-dom";

const UpdateEmp = () => {
  let [employee, setEmployee] = useState({
    id: "",
    ename: "",
    email: "",
    designation: "",
  });

  let { id } = useParams();

  useEffect(() => {
    let getData = async () => {
      let { data } = await axios.get(`http://localhost:4000/employees/${id}`); // Promise<Object--data>
      setEmployee(data);
    };
    getData();
  }, []);

  let handleChange = (e) => {
    setEmployee({ ...employee, [e.target.name]: e.target.value });
  };

  let handleSubmit = async (e) => {
    e.preventDefault();

    if (!employee.ename || !employee.email || !employee.designation) {
      window.alert("Please fill all the fields!!!");
      return;
    }

    await axios.put(`http://localhost:4000/employees/${id}`, employee); // Promise<Object--data>
    window.alert("Employee Details Updated Succesfully!!!");

    location.assign("http://localhost:5173/viewall");
  };

  return (
    <center>
      <h2>Update Employee</h2>

      <form onSubmit={handleSubmit}>
        <table cellPadding="10px">
          <tbody>
            <tr>
              <td>Emp Id</td>
              <td>{employee.id}</td>
            </tr>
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
                <button type="submit">Update Employee</button>
              </td>
            </tr>
          </tbody>
        </table>
      </form>

      <NavLink to="/viewall">
        <button>View All Employees</button>
      </NavLink>
    </center>
  );
};

export default UpdateEmp;
