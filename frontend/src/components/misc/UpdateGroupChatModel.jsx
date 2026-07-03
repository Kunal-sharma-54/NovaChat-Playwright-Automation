import {
  Avatar,
  Badge,
  Box,
  Button,
  Dialog,
  HStack,
  IconButton,
  Input,
  Portal,
  Text,
  VStack,
} from "@chakra-ui/react";
import { FiX } from "react-icons/fi";
import { useState } from "react";
import { ChatState } from "../../context/ChatProvider";
import { toaster } from "../ui/toaster";
import axios from "axios";


const UpdateGroupChatModal = ({
  open,
  setOpen,
  fetchAgain,
  setFetchAgain,
  fetchMessages
}) => {
  const { selectedChat, setselectedChat,user } = ChatState();
  const [loading,setLoading] = useState(false);
  const [searchResult,setSearchResult] = useState([]);


  const [groupChatName, setGroupChatName] = useState(
    selectedChat.chatName
  );

  const [search, setSearch] = useState("");

  //rename the group 
  const handleRename = async () => {
    if (!groupChatName.trim()) {
      toaster.create({
        title: "Group name required",
        description: "Please enter a new group name.",
        type: "warning",
        duration: 3000,
        closable: true,
      });
      return;
    }

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };

      const { data } = await axios.put(
        "/api/chat/rename",
        {
          chatId: selectedChat._id,
          chatName: groupChatName,
        },
        config
      );

      setselectedChat(data);
      setFetchAgain((prev) => !prev);

      toaster.create({
        title: "Success",
        description: "Group renamed successfully.",
        type: "success",
        duration: 3000,
        closable: true,
      });
    } catch (error) {
      toaster.create({
        title: "Rename Failed",
        description:
          error.response?.data?.message ||
          "Unable to rename group.",
        type: "error",
        duration: 3000,
        closable: true,
      });
    }
  };

  const handleAddUser = async (userToAdd) => {
    // Prevent duplicate members
    if (selectedChat.users.find((u) => u._id === userToAdd._id)) {
      toaster.create({
        title: "User already exists",
        description: `${userToAdd.name} is already in the group.`,
        type: "warning",
        duration: 3000,
        closable: true,
      });
      return;
    }

    // Only admin can add members
    if (selectedChat.groupAdmin._id !== user._id) {
      toaster.create({
        title: "Access Denied",
        description: "Only the group admin can add members.",
        type: "error",
        duration: 3000,
        closable: true,
      });
      return;
    }

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };

      const { data } = await axios.put(
        "/api/chat/groupadd",
        {
          chatId: selectedChat._id,
          userId: userToAdd._id,
        },
        config
      );

      setselectedChat(data);
      setFetchAgain((prev) => !prev);

      setSearch("");
      setSearchResult([]);

      toaster.create({
        title: "Member Added",
        description: `${userToAdd.name} was added successfully.`,
        type: "success",
        duration: 3000,
        closable: true,
      });
    } catch (error) {
      toaster.create({
        title: "Failed",
        description:
          error.response?.data?.message ||
          "Unable to add member.",
        type: "error",
        duration: 3000,
        closable: true,
      });
    }
  };
  const handleSearch = async (query) => {
    setSearch(query);

    if (!query) {
      setSearchResult([]);
      return;
    }

    try {
      setLoading(true);

      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };

      const { data } = await axios.get(
        `/api/user?search=${query}`,
        config
      );

      setSearchResult(data);
    } catch (error) {
      toaster.create({
        title: "Search Failed",
        description:
        error.response?.data?.message || "Unable to search users.",
        type: "error",
        duration: 3000,
        closable: true,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveUser = async (userToRemove) => {
    // Only the admin can remove other members
    if (
      selectedChat.groupAdmin._id !== user._id &&
      userToRemove._id !== user._id
    ) {
      toaster.create({
        title: "Access Denied",
        description: "Only the group admin can remove members.",
        type: "error",
        duration: 3000,
        closable: true,
      });
      return;
    }

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };

      const { data } = await axios.put(
        "/api/chat/groupremove",
        {
          chatId: selectedChat._id,
          userId: userToRemove._id,
        },
        config
      );

      // If the current user leaves the group,
      // close the current chat
      if (userToRemove._id === user._id) {
        setselectedChat(null);
      } else {
        setselectedChat(data);
      }

      setFetchAgain((prev) => !prev);

      toaster.create({
        title: "Success",
        description:
          userToRemove._id === user._id
            ? "You left the group."
            : `${userToRemove.name} was removed.`,
        type: "success",
        duration: 3000,
        closable: true,
      });
    } catch (error) {
      toaster.create({
        title: "Failed",
        description:
          error.response?.data?.message ||
          "Unable to remove member.",
        type: "error",
        duration: 3000,
        closable: true,
      });
    }
  };
  const handleLeaveGroup = async () => {
    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };

      await axios.put(
        "/api/chat/groupremove",
        {
          chatId: selectedChat._id,
          userId: user._id,
        },
        config
      );

      setselectedChat(null);
      fetchMessages();
      setFetchAgain((prev) => !prev);
      setOpen(false);

      toaster.create({
        title: "Left Group",
        description: "You have left the group successfully.",
        type: "success",
        duration: 3000,
        closable: true,
      });
    } catch (error) {
      toaster.create({
        title: "Failed",
        description:
          error.response?.data?.message ||
          "Unable to leave the group.",
        type: "error",
        duration: 3000,
        closable: true,
      });
    }
    if (userToRemove._id === user._id) {
      setselectedChat(null);
      setOpen(false);
    }
  };

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(details) => setOpen(details.open)}
    >
      <Portal>
        <Dialog.Backdrop
          bg="rgba(0,0,0,.6)"
          backdropFilter="blur(5px)"
        />

        <Dialog.Positioner>
          <Dialog.Content
            maxW="520px"
            bg="#24124d"
            color="white"
            borderRadius="2xl"
          >
            {/* Header */}

            <Dialog.Header>
              <VStack w="100%" gap={3}>
                <Avatar.Root size="xl">
                  <Avatar.Fallback bg="purple.500">
                    👥
                  </Avatar.Fallback>
                </Avatar.Root>

                <Dialog.Title
                  fontSize="3xl"
                  textAlign="center"
                >
                  {selectedChat.chatName}
                </Dialog.Title>

                <Text color="gray.400">
                  {selectedChat.users.length} Members
                </Text>
              </VStack>
            </Dialog.Header>

            <Dialog.Body>

              {/* Admin */}

              <HStack mb={6}>
                <Text fontSize="lg">👑</Text>

                <Text fontWeight="bold">
                  {selectedChat.groupAdmin.name}
                </Text>
              </HStack>

              {/* Members */}

              <Text
                fontSize="lg"
                fontWeight="bold"
                mb={3}
              >
                Members ({selectedChat.users.length})
              </Text>

              <Box
                display="flex"
                flexWrap="wrap"
                gap={3}
                mb={6}
              >
                {selectedChat.users.map((u) => (
                  <HStack
                    key={u._id}
                    bg="#5b34a5"
                    px={3}
                    py={2}
                    borderRadius="full"
                    spacing={2}
                  >
                    <Avatar.Root size="2xs">
                      <Avatar.Image src={u.pic} />
                      <Avatar.Fallback>
                        {u.name[0]}
                      </Avatar.Fallback>
                    </Avatar.Root>

                    <Text fontSize="sm">
                      {u.name}
                    </Text>

                    {u._id === selectedChat.groupAdmin._id && (
                      <Badge
                        colorScheme="purple"
                        fontSize="0.6rem"
                      >
                        👑
                      </Badge>
                    )}

                    {u._id === user._id && (
                      <Badge
                        colorScheme="green"
                        fontSize="0.6rem"
                      >
                        You
                      </Badge>
                    )}

                    {selectedChat.groupAdmin._id === user._id &&
                      u._id !== user._id && (
                        <IconButton
                          size="2xs"
                          variant="ghost"
                          colorScheme="red"
                          borderRadius="full"
                          onClick={handleRemoveUser}
                        >
                          <FiX size={10} />
                        </IconButton>
                      )}
                  </HStack>
                ))}
              </Box>

              {/* Rename Group */}

              <HStack mb={4}>
                <Input
                  flex="1"
                  value={groupChatName}
                  onChange={(e) =>
                    setGroupChatName(e.target.value)
                  }
                  placeholder="Rename Group"
                />

                <Button
                  colorScheme="purple"
                  minW="95px"
                  onClick={handleRename}
                >
                  Rename
                </Button>
              </HStack>

              {/* Add Member */}

              <VStack align="stretch" gap={3} mb={6}>
                <Input
                  value={search}
                  onChange={(e) => handleSearch(e.target.value)}
                  placeholder="Search member..."
                />

                {loading ? (
                  <Text textAlign="center">Searching...</Text>
                ) : (
                  searchResult?.map((u) => (
                    <HStack
                      key={u._id}
                      justify="space-between"
                      bg="#472881"
                      p={3}
                      borderRadius="lg"
                    >
                      <HStack gap={3}>
                        <Avatar.Root size="sm">
                          <Avatar.Image src={u.pic} />
                          <Avatar.Fallback>
                            {u.name[0]}
                          </Avatar.Fallback>
                        </Avatar.Root>

                        <Text>{u.name}</Text>
                      </HStack>

                      <Button
                        size="sm"
                        colorScheme="green"
                        onClick={() => handleAddUser(u)}
                      >
                        Add
                      </Button>
                    </HStack>
                  ))
                )}
              </VStack>
              {/* Leave Group */}

              <Button
                bg="red.500"
                color="white"
                w="100%"
                onClick={()=> handleLeaveGroup(user)}
                _hover={{
                  bg: "red.600",
                }}
              >
                Leave Group
              </Button>

            </Dialog.Body>

            <Dialog.Footer justifyContent="center">
              <Button
                colorScheme="gray"
                onClick={() => setOpen(false)}
              >
                Close
              </Button>
            </Dialog.Footer>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  );
};

export default UpdateGroupChatModal;