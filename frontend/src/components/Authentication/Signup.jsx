import React, { useState } from "react";
import { Field, Stack, Input, Button, Box } from "@chakra-ui/react";
import { toaster } from "../ui/toaster";
import axios from "axios";
import { useNavigate } from "react-router-dom";



const Signup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [pic, setPic] = useState(null);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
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

  const postDetails = (pic) => {
    setLoading(true);
    if (!pic) {
      toaster.create({
        description: "Please select an image",
        type: "warning",
        closable: true,
        position:"bottom",
        duration:5000
      });
      setLoading(false);
      return;
    }
    if(pic.type==="image/jpeg" || pic.type ==="image/png"){
      const data = new FormData();
      data.append("file",pic);
      data.append("upload_preset","chat-app");
      

      fetch("https://api.cloudinary.com/v1_1/dqxgp1c2r/image/upload", {
        method: "POST",
        body: data,
      })
        .then((res) => res.json())
        .then((data) => {
          setPic(data.secure_url);
          setLoading(false);
        })
        .catch((err) => {
          console.log(err);
          setLoading(false);
        });
    }else{
      toaster.create({
        description: "Please select an Image",
        type: "warning",
        closable: true,
        position: "bottom",
        duration: 5000
      });
      setLoading(false);
      return;
    }
  }
  // 
  const handleSubmit = async() => {
    setLoading(true);
    if (!name || !email || !password || !confirmPassword) {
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

    if (password !== confirmPassword) {
      toaster.create({
        description: "Password does not match",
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
        headers:{
          "content-type":"application/json",
        },
      };
      const {data} = await axios.post("/api/user",{
        name,email,password,pic
      },config);
      toaster.create({
        description: "Registration Successful",
        type: "success",
        closable: true,
        position: "bottom",
        duration: 5000
      });
      localStorage.setItem('userInfo',JSON.stringify(data));
      setLoading(false);
      navigate('/chats');
      setName("");setEmail("");setConfirmPassword("");setPic("");setPassword("");
    } catch (error) {
      toaster.create({
        description: error.response.data.message,
        type: "error",
        closable: true,
        position: "bottom",
        duration: 5000
      });
      setLoading(false);
    }
     
  };

  return (
    <Stack gap={4} mt={4}>
      {/* Name */}
      <Field.Root required>
        <Field.Label color="white">
          Name
          <Field.RequiredIndicator />
        </Field.Label>

        <Input
          placeholder="Enter Name"
          {...inputStyle}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </Field.Root>

      {/* Email */}
      <Field.Root required>
        <Field.Label color="white">
          Email
          <Field.RequiredIndicator />
        </Field.Label>

        <Input
          type="email"
          placeholder="me@example.com"
          {...inputStyle}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </Field.Root>

      {/* Password */}
      <Field.Root required>
        <Field.Label color="white">
          Password
          <Field.RequiredIndicator />
        </Field.Label>

        <Box position="relative" w="100%">
          <Input
            type={showPassword ? "text" : "password"}
            placeholder="Enter Password"
            {...inputStyle}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <Button
            size="xs"
            position="absolute"
            h="27px"
            right="10px"
            top="50%"
            transform="translateY(-50%)"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? "Hide" : "Show"}
          </Button>
        </Box>
      </Field.Root>

      {/* Confirm Password */}
      <Field.Root required>
        <Field.Label color="white">
          Confirm Password
          <Field.RequiredIndicator />
        </Field.Label>

        <Box position="relative" w="100%">
          <Input
            type={showConfirmPassword ? "text" : "password"}
            placeholder="Confirm Password"
            {...inputStyle}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />

          <Button
            size="xs"
            position="absolute"
            h="27px"
            right="10px"
            top="50%"
            transform="translateY(-50%)"
            onClick={() =>
              setShowConfirmPassword(!showConfirmPassword)
            }
          >
            {showConfirmPassword ? "Hide" : "Show"}
          </Button>
        </Box>
      </Field.Root>

      {/* Profile Picture */}
      <Field.Root id="pic" required>
        <Field.Label color="white">
          Upload Your Picture
          <Field.RequiredIndicator />
        </Field.Label>

        <Input
          type="file"
          accept="image/*"
          p={1}
          bg="rgba(255,255,255,0.08)"
          border="1px solid rgba(255,255,255,0.15)"
          color="white"
          onChange={(e) => postDetails(e.target.files[0])}
        />
      </Field.Root>

      {/* Submit Button */}
      <Button
        w="100%"
        mt={2}
        size="lg"
        bgGradient="linear(to-r, #A855F7, #EC4899)"
        color="black"
        fontWeight="bold"
        onClick={handleSubmit}
        loading = {loading}
        _hover={{
          transform: "translateY(-2px)",
          boxShadow: "0 8px 20px rgba(168,85,247,0.4)",
        }}
      >
        Sign Up
      </Button>
    </Stack>
  );
};

export default Signup;