// http://localhost:4000/employees
import axios from "axios";
import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

const ViewAll = () => {
  let [employees, setEmployees] = useState([]);
  console.log(employees);

  useEffect(() => {
    let getData = async () => {
      let { data } = await axios.get("http://localhost:4000/employees"); // Promise<Object--data>
      // console.log(data);
      setEmployees(data);
    };
    getData();
  }, []);

  return (
    <center>
      <h2>Employees List</h2>

      <table border="" cellPadding="10px" cellSpacing="0px">
        <thead>
          <tr>
            <th>EId</th>
            <th>Ename</th>
            <th>Email</th>
            <th>Designation</th>
            <th colSpan="3">Options</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((val, ind) => {
            return (
              <tr key={ind}>
                <td>{val.id}</td>
                <td>{val.ename}</td>
                <td>{val.email}</td>
                <td>{val.designation}</td>
                <td>
                  <NavLink to={"/view-single-emp/" + val.id}>
                    <button>View</button>
                  </NavLink>
                </td>
                <td>
                  <NavLink to={"/update-emp/" + val.id}>
                    <button>Update</button>
                  </NavLink>
                </td>
                <td>
                  <button
                    onClick={() => {
                      axios.delete("http://localhost:4000/employees/" + val.id);
                      window.alert("Employee Details Deleted Succesfully!!!");
                      location.assign("http://localhost:5173/viewall");
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </center>
  );
};

export default ViewAll;
