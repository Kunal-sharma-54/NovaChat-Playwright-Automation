import { Box, Button, Stack, Text } from '@chakra-ui/react'
import React, { use, useEffect, useState } from 'react'
import { ChatState } from '../context/ChatProvider';
import axios from 'axios';
import { toaster } from './ui/toaster';
import { FaPlus } from "react-icons/fa";
import ChatLoading from './ChatLoading';
import { getSender } from '../config/chatLogic';
import GroupChatModel from './misc/GroupChatModel';


const MyChats = ({fetchAgain}) => {
  const [loggedUser, setLoggedUser] = useState();
  const { user, selectedChat, setselectedChat, chats, setChats } = ChatState();

  const fetchChats = async () => {
    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };
      const { data } = await axios.get("/api/chat", config);

      setChats(data);
    } catch (error) {
      toaster.create({
        title: "Error occured",
        type: "error",
        closable: true,
        position: "bottom",
        duration: 5000,
      });

    }
  }
  useEffect(() => {
    if (user) {
      setLoggedUser(JSON.parse(localStorage.getItem("userInfo")))
      fetchChats();
    }

  }, [fetchAgain])

  return (
    <Box
      display={{ base: selectedChat ? "none" : "flex", md: "flex" }}
      flexDir="column"
      width={{ base: "100%", md: "31%" }}
      bg="rgba(30, 20, 70, 0.75)"
      backdropFilter="blur(10px)"
      color="white"
      borderRadius="20px"
      border="1px solid rgba(255,255,255,0.15)"
      p={4}
    >
      <Box
        pb={3}
        px={3}
        display="flex"
        justifyContent="space-between"
        alignItems="center"
      >
        <Box
          fontSize={{ base: "2xl", md: "3xl" }}
          fontWeight="bold"
        >
          My Chats
        </Box>
        <GroupChatModel>
          <Button
            size="sm"
            bg="#9B5DE5"
            color="white"
            _hover={{ bg: "#7B2CBF" }}
          >
            New Group <FaPlus />
          </Button>
        </GroupChatModel>

      </Box>
      <Box
        mt={4}
        flex={1}
        overflowY="auto"
      >
        {chats ? (
          <Stack spacing={2}
            overflowY="auto"
            maxH="70vh"
            pr={1}>
            {chats?.map((chat) => (
              <Box
                key={chat._id}
                onClick={() => setselectedChat(chat)}
                bg={
                  selectedChat?._id === chat._id
                    ? "#9B5DE5"
                    : "whiteAlpha.100"
                }
                p={4}
                borderRadius="xl"
                cursor="pointer"
                transition="0.2s"
                _hover={{
                  bg: "#7B2CBF",
                  transform: "translateY(-2px)",
                }}
              >
                <Text fontWeight="bold">
                  {!chat.isGroupChat
                    ? getSender(loggedUser, chat.users)
                    : chat.chatName}
                </Text>

                <Text
                  fontSize="sm"
                  color="gray.300"
                  noOfLines={1}
                >
                  {chat.latestMessage
                    ? chat.latestMessage.content
                    : "Start chatting..."
                  }
                </Text>
              </Box>
            ))}
          </Stack>
        ) : (
          <ChatLoading />
        )}

      </Box>
    </Box>
  )
}

export default MyChats
