import { createBrowserRouter, RouterProvider, Navigate } from "react-router-dom";
import Landing from "./pages/Landing.jsx";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Profile from "./pages/Profile";

// Private Route wrapper
const PrivateRoute = ({ children }) => {
  const isAuth = localStorage.getItem("isLoggedIn");
  return isAuth ? children : <Navigate to="/" />;
};

// Router configuration
const router = createBrowserRouter([
  {
    path: "/",
    element: <Landing />,
  },
  {
    path: "/signup",
    element: <Signup />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/profile",
    element: (
      <PrivateRoute>
        <Profile />
      </PrivateRoute>
    ),
  },
]);

// App component
const App = () => {
  return <RouterProvider router={router} />;
};

export default App;