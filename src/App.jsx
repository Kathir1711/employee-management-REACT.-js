import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./App.css";
import Dashboard from "./pages/Dashboard";
import ViewAll from "./pages/ViewAll";
import CreateEmp from "./pages/CreateEmp";
import ViewSingle from "./pages/ViewSingle";
import UpdateEmp from "./pages/UpdateEmp";

const App = () => {
  let routes = createBrowserRouter([
    {
      path: "/",
      element: <Dashboard />,
      children: [
        { path: "viewall", element: <ViewAll /> },
        { path: "view-single-emp/:id", element: <ViewSingle /> },
        { path: "create-emp", element: <CreateEmp /> },
        { path: "update-emp/:id", element: <UpdateEmp /> },
      ],
    },
  ]);

  return <RouterProvider router={routes} />;
};

export default App;
