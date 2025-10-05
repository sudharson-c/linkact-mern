// client/src/routes/Login.jsx
import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { api } from "../api";
import {
  Box,
  Button,
  Card,
  CardBody,
  Flex,
  FormControl,
  FormLabel,
  Heading,
  Input,
  Stack,
  Text,
} from "@chakra-ui/react";

export default function Login() {
  const [email, setEmail] = useState("test@example.com");
  const [password, setPassword] = useState("password");
  const [error, setError] = useState("");
  const nav = useNavigate();
  const loc = useLocation();
  const from = loc.state?.from?.pathname || "/";

  const doAuth = async (path) => {
    setError("");
    try {
      const { data } = await api.post(`/auth/${path}`, { email, password });
      localStorage.setItem("accessToken", data.accessToken);
      nav(from, { replace: true });
    } catch (e) {
      setError(e?.response?.data?.error || "Failed");
    }
  };

  return (
    <Flex minH="70vh" align="center" justify="center">
      <Card w="sm">
        <CardBody>
          <Stack spacing={4}>
            <Heading size="md" textAlign="center">
              Sign in
            </Heading>
            {error && (
              <Text color="red.500" textAlign="center">
                {error}
              </Text>
            )}
            <FormControl>
              <FormLabel>Email</FormLabel>
              <Input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email"
              />
            </FormControl>
            <FormControl>
              <FormLabel>Password</FormLabel>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="password"
              />
            </FormControl>
            <Button colorScheme="blue" onClick={() => doAuth("login")}>
              Login
            </Button>
            <Button variant="outline" onClick={() => doAuth("register")}>
              Register
            </Button>
          </Stack>
        </CardBody>
      </Card>
    </Flex>
  );
}
