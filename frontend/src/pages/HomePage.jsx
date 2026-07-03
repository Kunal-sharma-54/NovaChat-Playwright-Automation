import Login from "../components/Authentication/Login.jsx";
import Signup from "../components/Authentication/Signup.jsx";
import { Tabs } from "@chakra-ui/react";
import { Box, Container, Text } from '@chakra-ui/react'

import React, { useEffect } from 'react'
import { useNavigate } from "react-router-dom";


const HomePage = () => {
  const navigate = useNavigate();

  useEffect(()=>{
          const user =JSON.parse(localStorage.getItem("userInfo"))
          
          if(user) navigate('/chats')
      },[navigate])
  return (
    <Container maxW='xl' centerContent>
      <Box
        maxW="600px"
        h='75px'
        w="100%"
        py={2}
        px={4}
        borderRadius="xl"
        borderWidth="1px"
        bg="rgba(255,255,255,0.08)"
        backdropFilter="blur(12px)"
        borderColor="rgba(255,255,255,0.2)"
        mt={4}
        mb={2}
      >
        <Text textShadow="
          0 0 10px rgba(168,85,247,.5),
          0 0 20px rgba(168,85,247,.3) "
          fontSize="4xl"
          fontFamily="'Outfit', sans-serif"
          fontWeight="800"
          color="white"
          textAlign="center"
        >
          NovaChat
        </Text>
      </Box>
      <Box
        w="100%"
        maxW="500px"
        bg="rgba(15,23,42,0.75)"
        backdropFilter="blur(20px)"
        borderRadius="24px"
        border="1px solid rgba(255,255,255,0.1)"
        p={8}
      >
        <Tabs.Root defaultValue="members">
          <Tabs.List
            style={{
              position: "relative",
              display: "flex",
              width: "100%",
              gap: "8px",
            }}
          >
            <Tabs.Trigger value="members" style={{
              flex: 1,
              textAlign: "center",
              color: "white",
            }}>
              Login
            </Tabs.Trigger>

            <Tabs.Trigger value="projects"
              style={{
                flex: 1,
                textAlign: "center",
                color: "white",
              }}>
              Sign up
            </Tabs.Trigger>

            <Tabs.Indicator
              style={{
                background: "#A855F7",
                borderRadius: "999px",
                boxShadow: "0 8px 20px rgba(168,85,247,0.35)",
              }}
            />
          </Tabs.List>

          <Tabs.Content value="members">
            <Login />
          </Tabs.Content>

          <Tabs.Content value="projects">

            <Signup />
          </Tabs.Content>
        </Tabs.Root>
      </Box>
    </Container>
  )
}

export default HomePage
