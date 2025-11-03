import { createBrowserRouter, Navigate, RouterProvider } from "react-router";
import AppLayout from "./ui/AppLayout";
import Dashboard from "./pages/Dashboard";
import Account from "./pages/Account";
import Cabins from "./pages/Cabins";
import Bookings from "./pages/Bookings";
import Users from "./pages/Users";
import Settings from "./pages/Settings";
import Login from "./pages/Login";
import PageNotFound from "./pages/PageNotFound";

const router = createBrowserRouter([
  {
    path: "/",
    Component: AppLayout,
    children: [
      { index: true, element: <Navigate to="/dashboard" /> },
      { path: "dashboard", Component: Dashboard },
      { path: "account", Component: Account },
      { path: "cabins", Component: Cabins },
      { path: "bookings", Component: Bookings },
      { path: "users", Component: Users },
      { path: "settings", Component: Settings },
    ],
  },
  { path: "/login", Component: Login },
  { path: "*", Component: PageNotFound },
]);

const App = () => {
  return <RouterProvider router={router} />;
};

export default App;
