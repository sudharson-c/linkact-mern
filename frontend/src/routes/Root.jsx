// client/src/routes/Root.jsx
import { Outlet, Link, useNavigate } from "react-router-dom";
import { Box, Flex, Button, Heading } from "@chakra-ui/react";

export default function Root() {
  const nav = useNavigate();
  const logout = () => {
    localStorage.removeItem("accessToken");
    nav("/login");
  };
  const authed = !!localStorage.getItem("accessToken");
  return (
    <Box p={6}>
      <Flex as="nav" gap={4} mb={6} align="center">
        <Heading size="md" mr="auto">
          Contacts & WA Groups
        </Heading>
        <Link to="/">Groups</Link>
        {authed ? (
          <Button size="sm" colorScheme="red" onClick={logout}>
            Logout
          </Button>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </Flex>
      <Outlet />
    </Box>
  );
}
