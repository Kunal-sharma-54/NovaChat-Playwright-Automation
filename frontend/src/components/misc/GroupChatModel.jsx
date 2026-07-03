import React, { useState } from "react";
import {
    Box,
    Button,
    CloseButton,
    Dialog,
    Portal,
    Spinner,
    Wrap,
} from "@chakra-ui/react";
import { ChatState } from "../../context/ChatProvider";
import { Field, Input } from "@chakra-ui/react";
import axios from "axios";
import { toaster } from "../ui/toaster";
import UserListItem from "../userAvatar/UserListItem";

const GroupChatModel = ({ children }) => {
    const [groupChatName, setGroupChatName] = useState("");
    const [selectedUsers, setSelectedUsers] = useState([]);
    const [search, setSearch] = useState("");
    const [searchResult, setSearchResult] = useState([]);
    const [loading, setLoading] = useState(false);
    const [open, setOpen] = useState(false);

    const { user, chats, setChats } = ChatState();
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
                    Authorization: `Bearer ${user.token}`
                }
            };
            const { data } = await axios.get(`/api/user?search=${query}`, config);
            console.log(data);
            setLoading(false);
            setSearchResult(data);
        } catch (error) {
            toaster.create({
                title: "⚠️ Error",
                description: "Failed to load the search results.",
                type: "error",
                duration: 4000,
                closable: true,
            });
        }

    }
    const handleSubmit = async () => {
        if (!groupChatName || selectedUsers.length < 2) {
            toaster.create({
                title: "Please select at least 2 users",
                type: "warning",
            });
            return;
        }

        try {
            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`
                }
            };

            const { data } = await axios.post('/api/chat/group', {
                name: groupChatName,
                users: JSON.stringify(selectedUsers.map((u) => u._id))
            }, config);

            setChats([data, ...chats]);
            toaster.create({
                title: "New group chat created",
                type: "success",
                duration: 3000,
                closable: true,
            });
            setGroupChatName("");
            setSelectedUsers([]);
            setSearch("");
            setSearchResult([]);
            setOpen(false);
        } catch (error) {
            console.log(error)
            toaster.create({
                title: "Failed to create group",
                description: error.response?.data?.message || "Something went wrong.",
                type: "error",
                duration: 4000,
                closable: true,
            });
        }

    }

    const handleDelete = (userToDelete) => {
        setSelectedUsers(
            selectedUsers.filter((user) => user._id !== userToDelete._id)
        );
    };

    const handleGroup = (userToAdd) => {
        if (selectedUsers.some((u) => u._id === userToAdd._id)) {
            toaster.create({
                title: "⚠️ User Already Added",
                description: "This user is already in the selected users list.",
                type: "warning",
                duration: 3000,
                closable: true,
            });
            return;

        }
        setSelectedUsers([...selectedUsers, userToAdd])
    }
    return (

        <Dialog.Root
            placement="center"
            open={open}
            onOpenChange={(e) => setOpen(e.open)}
        >
            <Dialog.Trigger asChild>
                {children}
            </Dialog.Trigger>
            <Portal>
                <Dialog.Backdrop />

                <Dialog.Positioner>
                    <Dialog.Content
                        bg="#18111F"
                        borderRadius="2xl"
                        border="1px solid"
                        borderColor="#3B2A5A"
                    >
                        <Dialog.Header
                            bg="#241735"
                            borderBottom="1px solid"
                            borderColor="#3B2A5A"
                            borderTopRadius="2xl"
                            py={4}
                        >
                            <Dialog.Title
                                color="#9B5DE5"
                                fontSize="2xl"
                                fontWeight="bold"
                            >
                                Create Group Chat
                            </Dialog.Title>
                        </Dialog.Header>


                        <Dialog.Body py={6}>
                            <Field.Root mb={5}>
                                <Field.Label>Group Chat Name</Field.Label>
                                <Input
                                    placeholder="Enter group name"
                                    bg="#22172F"
                                    borderColor="#3B2A5A"
                                    color="white"
                                    _placeholder={{ color: "gray.400" }}
                                    _focus={{
                                        borderColor: "#9B5DE5",
                                        boxShadow: "0 0 0 1px #9B5DE5",
                                    }}
                                    value={groupChatName}
                                    onChange={(e) => setGroupChatName(e.target.value)}
                                />
                            </Field.Root>

                            <Field.Root>
                                <Field.Label>Add Users</Field.Label>
                                <Input
                                    placeholder="Search User..."
                                    bg="#22172F"
                                    borderColor="#3B2A5A"
                                    color="white"
                                    _placeholder={{ color: "gray.400" }}
                                    _focus={{
                                        borderColor: "#9B5DE5",
                                        boxShadow: "0 0 0 1px #9B5DE5",
                                    }}
                                    value={search}
                                    onChange={(e) => handleSearch(e.target.value)}
                                />
                            </Field.Root>
                            <Wrap mt={3}>
                                {selectedUsers.map((user) => (
                                    <Box
                                        key={user._id}
                                        display="flex"
                                        alignItems="center"
                                        gap={2}
                                        px={3}
                                        py={1}
                                        bg="#9B5DE5"
                                        color="white"
                                        borderRadius="full"
                                        fontSize="sm"
                                    >
                                        {user.name}

                                        <Box
                                            as="button"
                                            cursor="pointer"
                                            fontWeight="bold"
                                            onClick={() => handleDelete(user)}
                                            _hover={{ color: "red.300" }}
                                        >
                                            ✕
                                        </Box>
                                    </Box>
                                ))}
                            </Wrap>
                            <Box maxH="220px"
                                overflowY="auto"
                                mt={3}>
                                {loading ? <div><Spinner color="#9B5DE5" mt={2} /></div> : (
                                    searchResult?.slice(0, 4).map(user => (
                                        <UserListItem key={user._id} user={user} handleFunction={() => handleGroup(user)} />
                                    ))
                                )}
                            </Box>

                        </Dialog.Body>

                        <Dialog.Footer>
                            <Dialog.Footer>
                                <Button
                                    variant="ghost"
                                    color="gray.300"
                                    _hover={{ bg: "#2A1D3B" }}
                                    onClick={() => {
                                        setOpen(false);
                                        setGroupChatName("");
                                        setSelectedUsers([]);
                                        setSearch("");
                                        setSearchResult([]);
                                    }}
                                >
                                    Cancel
                                </Button>

                                <Button
                                    bg="#9B5DE5"
                                    color="white"
                                    _hover={{ bg: "#7B2CBF" }}
                                    onClick={handleSubmit}
                                >
                                    Create
                                </Button>
                            </Dialog.Footer>

                        </Dialog.Footer>

                        <Dialog.CloseTrigger asChild>
                            <CloseButton size="sm" />
                        </Dialog.CloseTrigger>
                    </Dialog.Content>
                </Dialog.Positioner>
            </Portal>
        </Dialog.Root>

    );
};

export default GroupChatModel;