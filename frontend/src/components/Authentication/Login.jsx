import { Field, Stack, Input, Button, Box } from "@chakra-ui/react";
import React, { useEffect, useState } from "react";
import { toaster } from "../ui/toaster";
import axios from 'axios'
import { useNavigate } from "react-router-dom";


const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();



  const inputStyle = {
    bg: "rgba(255,255,255,0.08)",
    border: "1px solid rgba(255,255,255,0.15)",
    color: "white",
    h: "35px",

    _placeholder: {
      color: "gray.400",
    },

    _focus: {
      borderColor: "#A855F7",
      boxShadow: "0 0 0 1px #A855F7",
    },
  };

  useEffect(() => {
    setEmail("");
    setPassword("");
  }, []);
  const handleSubmit = async () => {
    setLoading(true);
    if (!email || !password) {
      toaster.create({
        description: "Please Fill all the details",
        type: "warning",
        closable: true,
        position: "bottom",
        duration: 5000
      });
      setLoading(false);
      return;
    }
    try {
      const config = {
        headers: {
          "content-type": "application/json",
        },
      };
      const { data } = await axios.post("/api/user/login", {
        email, password
      }, config);
      toaster.create({
        description: "Login Successful",
        type: "success",
        closable: true,
        position: "bottom",
        duration: 5000
      });
      localStorage.setItem('userInfo', JSON.stringify(data));
      setLoading(false);
      setEmail(""); setPassword("");
      navigate('/chats');
    } catch (error) {
      toaster.create({
        description:
          error.response?.data?.message || "Something went wrong",
        type: "error",
        closable: true,
        position: "bottom",
        duration: 5000,
      });
      setLoading(false);
    }

  };

  return (
    <Stack gap={4} mt={4}>
      <Field.Root required>
        <Field.Label color="white">
          Email
          <Field.RequiredIndicator />
        </Field.Label>

        <Input
          placeholder="me@example.com"
          {...inputStyle}
          autoComplete="one-time-code"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </Field.Root>

      <Field.Root required>
        <Field.Label color="white">
          Password
          <Field.RequiredIndicator />
        </Field.Label>

        <Box position="relative" w='100%'>
          <Input
            type={showPassword ? "text" : "password"}
            placeholder="Enter Password"
            autoComplete="new-password"
            {...inputStyle}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <Button
            size="xs"
            position="absolute"

            h={'27px'}
            right="10px"
            top="50%"
            transform="translateY(-50%)"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? "Hide" : "Show"}
          </Button>
        </Box>
      </Field.Root>


      <Button
        w="100%"
        mt={2}
        size="lg"
        bgGradient="linear(to-r, #A855F7, #EC4899)"
        color="black"
        fontWeight="bold"
        loading={loading}
        _hover={{
          transform: "translateY(-2px)",
          boxShadow: "0 8px 20px rgba(168,85,247,0.4)",
        }} onClick={handleSubmit}
      >
        Login
      </Button>
    </Stack>
  );
};

export default Login;