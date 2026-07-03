import React, { useEffect, useRef, useState } from "react";
import { ChatState } from "../context/ChatProvider";
import { Box, Text, Flex, Spinner, Input } from "@chakra-ui/react";
import { FiArrowLeft, FiEye } from "react-icons/fi";
import { getSender, getSenderFull } from "../config/chatLogic";
import ProfileModal from "./misc/ProfileModal";
import UpdateGroupChatModal from "./misc/UpdateGroupChatModel";
import axios from "axios";
import { toaster } from "./ui/toaster";
import ScrollableChat from "./ScrollableChat";
import io from "socket.io-client";
import TypingIndicator from "../animation/TypingIndecator";

const ENDPOINT = "http://localhost:5000";
var socket, selectedChatCompare;

const SingleChat = ({ fetchAgain, setFetchAgain }) => {
  const { user, selectedChat, setselectedChat, notification, setNotification } = ChatState();

  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [newMessage, setNewMessage] = useState("");

  const [open, setOpen] = useState(false);
  const [socketConnected, setSocketConnected] = useState(false);
  const [typing, setTyping] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  

  const messageEndRef = useRef(null);
  const typingRef = useRef(false); // avoids stale-closure bug in typingHandler

  useEffect(() => {
    messageEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, isTyping]);

  // Setup socket once on mount, tear down on unmount
  useEffect(() => {
    socket = io(ENDPOINT);
    socket.emit("setup", user);
    socket.on("connected", () => setSocketConnected(true));
    socket.on("typing", () => setIsTyping(true));
    socket.on("stop typing", () => setIsTyping(false));

    return () => {
      socket.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchMessages = async () => {
    if (!selectedChat) return;

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };
      setLoading(true);

      const { data } = await axios.get(
        `/api/message/${selectedChat._id}`,
        config
      );
      setMessages(data);

      setLoading(false);
      socket.emit("join chat", selectedChat._id);
    } catch (error) {
      toaster.create({
        title: "Error Occured",
        description: "Failed to fetch the Message",
        type: "error",
        duration: 3000,
        closable: true,
      });
    }
  };

  useEffect(() => {
    // Leave the previous chat room before joining the new one
    if (selectedChatCompare) {
      socket?.emit("leave chat", selectedChatCompare._id);
    }

    fetchMessages();
    selectedChatCompare = selectedChat;
   
  }, [selectedChat]);

  useEffect(() => {
    const messageHandler = (newMessageReceived) => {
      if (
        !selectedChatCompare ||
        selectedChatCompare._id !== newMessageReceived.chat._id
      ) {
        // notification
        if(!notification.includes(newMessageReceived)){
          setNotification([newMessageReceived,...notification]);
          setFetchAgain(!fetchAgain)
        }
      } else {
        setMessages((prev) => [...prev, newMessageReceived]);
      }
    };

    socket.on("message recived", messageHandler);

    return () => {
      socket.off("message recived", messageHandler);
    };
  }, []);

  const sendMessage = async (e) => {
    if (e.key === "Enter" && newMessage) {
      socket.emit("stop typing", selectedChat._id);
      typingRef.current = false;
      setTyping(false);

      try {
        const config = {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${user.token}`,
          },
        };
        setNewMessage("");
        const { data } = await axios.post(
          "/api/message",
          {
            content: newMessage,
            chatId: selectedChat._id,
          },
          config
        );
        socket.emit("new message", data);
        setMessages((prev) => [...prev, data]);
      } catch (error) {
        toaster.create({
          title: "Error Occured",
          description: "Failed to send the Message",
          type: "error",
          duration: 3000,
          closable: true,
        });
      }
    }
  };

  const typingHandler = (e) => {
    setNewMessage(e.target.value);

    if (!socketConnected) return;

    if (!typingRef.current) {
      typingRef.current = true;
      setTyping(true);
      socket.emit("typing", selectedChat._id);
    }

    const lastTypingTime = new Date().getTime();
    const timeLength = 3000;

    setTimeout(() => {
      const timeNow = new Date().getTime();
      const timeDiff = timeNow - lastTypingTime;
      if (timeDiff >= timeLength && typingRef.current) {
        socket.emit("stop typing", selectedChat._id);
        typingRef.current = false;
        setTyping(false);
      }
    }, timeLength);
  };

  return (
    <Box
      display="flex"
      flexDir="column"
      w="100%"
      h="100%"
      bg="#24124d"
      borderRadius="20px"
      overflow="hidden"
      border="1px solid rgba(255,255,255,0.08)"
      boxShadow="0 8px 30px rgba(0,0,0,0.35)"
    >
      {selectedChat ? (
        <>
          {/* Header */}
          <Flex
            px={6}
            py={4}
            justify="space-between"
            align="center"
            bg="#321b66"
            borderBottom="1px solid"
            borderColor="purple.500"
          >
            {/* Back Button */}
            <button
              onClick={() => setselectedChat("")}
              style={{
                background: "#8b5cf6",
                color: "white",
                border: "none",
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                cursor: "pointer",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                fontSize: "20px",
              }}
            >
              <FiArrowLeft />
            </button>

            {/* Chat Name */}
            <Text color="white" fontSize="2xl" fontWeight="bold">
              {selectedChat.isGroupChat
                ? selectedChat.chatName
                : getSender(user, selectedChat.users)}
            </Text>

            {/* View Details */}
            <button
              onClick={() => setOpen(true)}
              style={{
                background: "#8b5cf6",
                color: "white",
                border: "none",
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                cursor: "pointer",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                fontSize: "20px",
              }}
            >
              <FiEye />
            </button>
          </Flex>

          {/* Modal */}
          {selectedChat.isGroupChat ? (
            <UpdateGroupChatModal
              open={open}
              setOpen={setOpen}
              fetchAgain={fetchAgain}
              setFetchAgain={setFetchAgain}
              fetchMessages={fetchMessages}
            />
          ) : (
            <ProfileModal
              open={open}
              setOpen={setOpen}
              user={getSenderFull(user, selectedChat.users)}
            />
          )}

          {/* Messages Area */}
          <Box flex="1" overflowY="auto" minH={0} p={4}>
            {loading ? (
              <Flex justify="center" align="center" h="100%">
                <Spinner size="xl" />
              </Flex>
            ) : (
              <>
                <ScrollableChat messages={messages} user={user} />

                {/* Typing indicator rendered right after the last message,
                    in the same flow, aligned like an incoming message bubble */}
                {isTyping && (
                  <Box display="flex" justifyContent="flex-start" mt={2}>
                    <TypingIndicator />
                  </Box>
                )}

                <div ref={messageEndRef} />
              </>
            )}
          </Box>

          <Box p={3} borderTop="1px solid" borderColor="purple.500">
            <Input
              variant="filled"
              bg="#8b5cf6"
              color="white"
              _placeholder={{ color: "gray.300" }}
              placeholder="Enter a message..."
              value={newMessage}
              onKeyDown={sendMessage}
              onChange={typingHandler}
            />
          </Box>
        </>
      ) : (
        <Flex
          h="100%"
          justify="center"
          align="center"
          direction="column"
          bg="#24124d"
        >
          <Text fontSize="5xl" mb={3}>
            💬
          </Text>

          <Text color="white" fontSize="3xl" fontWeight="bold">
            Select a Chat
          </Text>

          <Text color="gray.400" mt={2}>
            Choose a conversation from the left panel.
          </Text>
        </Flex>
      )}
    </Box>
  );
};

export default SingleChat;