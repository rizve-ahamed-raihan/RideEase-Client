import { createBrowserRouter } from "react-router-dom";
import Home from "../pages/Home/Home.jsx";
import RootLayouts from "../layouts/RootLayouts.jsx";
import Register from "../authentication/Register.jsx";
import Login from "../authentication/Login.jsx";
import About from "../pages/about/About.jsx";
import Dashboard from "../user/Dashboard.jsx";
import PrivateRoute from "../privateRoute/PrivateRoute.jsx";
import AdminDashboard from "../adminPanel/AdminDashboard.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayouts />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "register",
        element: <Register />,
      },
      {
        path: "about",
        element: <About />,
      },
      {
        path: "dashboard",
        element: (
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        ),
      },
      {
        // ✅ Admin dashboard now lives at /dashboard/admin
        path: "dashboard/admin",
        element: (
          <PrivateRoute>
            <AdminDashboard />
          </PrivateRoute>
        ),
      },
    ],
  },
]);

export default router;
