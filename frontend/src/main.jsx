// client/src/main.jsx
import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { ChakraProvider } from "@chakra-ui/react";
import Root from "./routes/Root.jsx";
import Login from "./routes/Login.jsx";
import Groups from "./routes/Groups.jsx";
import GroupDetails from "./routes/GroupDetails.jsx";
import RequireAuth from "./routes/RequireAuth.jsx";

const router = createBrowserRouter([
  { path: "/login", element: <Login /> },
  {
    path: "/",
    element: <Root />,
    children: [
      {
        element: <RequireAuth />,
        children: [
          { index: true, element: <Groups /> },
          { path: "groups/:id", element: <GroupDetails /> },
        ],
      },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <ChakraProvider>
    <RouterProvider router={router} />
  </ChakraProvider>
);
