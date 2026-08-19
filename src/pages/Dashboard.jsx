import React from "react";
import { NavLink, Outlet } from "react-router-dom";

const Dashboard = () => {
  return (
    <div>
      <center>
        <h1>Employee Management System</h1>
        <nav>
          <NavLink to="/viewall" style={{ margin: "0 10px" }}>
            View All Employees
          </NavLink>
          <NavLink to="/create-emp" style={{ margin: "0 10px" }}>
            Create Employee
          </NavLink>
        </nav>
        <hr style={{ width: "80%" }} />
      </center>

      <Outlet />
    </div>
  );
};

export default Dashboard;
