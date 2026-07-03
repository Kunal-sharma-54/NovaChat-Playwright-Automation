import { Box, Button, HStack, Input, Spinner, Text } from "@chakra-ui/react";
import { Tooltip } from "../ui/tooltip";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import {
    faBell,
    faChevronDown,
} from "@fortawesome/free-solid-svg-icons";
import { Avatar, Menu, Portal } from "@chakra-ui/react";
import React, { useState } from "react";
import { ChatState } from "../../context/ChatProvider";
import ProfileModal from "./ProfileModal";
import { useNavigate } from "react-router-dom";
import { CloseButton, Drawer } from "@chakra-ui/react"
import { toaster } from "../ui/toaster";
import ChatLoading from "../ChatLoading";
import axios from 'axios'
import UserListItem from "../userAvatar/UserListItem";
import { getSender } from "../../config/chatLogic";

const SideDrawer = () => {
    const [search, setSearch] = useState("");
    const [searchResult, setSearchResult] = useState([]);
    const [loading, setLoading] = useState(false);
    const [loadingChat, setLoadingChat] = useState(false);
    const [openProfile, setOpenProfile] = useState(false);
    const navigate = useNavigate();
    const [open, setOpen] = useState(false)


    // Temporary user object
    const { user, setselectedChat, chats, setChats, notification, setNotification } = ChatState();


    const logoutHandler = () => {
        localStorage.removeItem("userInfo");
        navigate('/')
    }

    //handelSearch 
    const handleSearch = async () => {
        if (!search.trim()) {
            toaster.create({
                title: "Please enter something to search",
                type: "warning",
                closable: true,
                position: "bottom",
                duration: 5000,
            });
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
                `/api/user?search=${search}`,
                config
            );
            setSearchResult(data);
        } catch (error) {
            toaster.create({
                title: "Error occurred!",
                description: "Failed to load the search results.",
                type: "error",
                closable: true,
                position: "bottom",
                duration: 5000,
            });
        } finally {
            setLoading(false);
        }
    }

    const accessChat = async (userId) => {
        try {
            setLoadingChat(true);

            const config = {
                headers: {
                    "Content-type": "application/json",
                    Authorization: `Bearer ${user.token}`,
                },
            };

            const { data } = await axios.post(
                "/api/chat",
                { userId },
                config
            );

            if (!chats.find((c) => c._id === data._id)) {
                setChats([data, ...chats]);
            }

            setselectedChat(data);
            setOpen(false);
        } catch (error) {
            toaster.create({
                title: "Error occurred!",
                description: error.response?.data?.message || "Failed to access chat",
                type: "error",
            });
        } finally {
            setLoadingChat(false);
        }
    };


    return (
        <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
            bg="rgba(30,20,70,.8)"
            color="white"
            backdropFilter="blur(10px)"
            borderBottom="1px solid rgba(255,255,255,.2)"
            width="100%"
            padding="5px 10px"
            borderWidth="5px"
        >
            {/* Search Button */}
            <Tooltip label="Search Users to chat" hasArrow placement="bottom-end">
                <Button
                    variant="ghost"
                    bg="#9B5DE5"
                    color="white"
                    onClick={() => setOpen(true)}
                    _hover={{
                        bg: "#7B2CBF",
                    }}
                >
                    <FontAwesomeIcon icon={faMagnifyingGlass} />

                    <Text display={{ base: "none", md: "flex" }} px={4}>
                        Search User
                    </Text>
                </Button>
            </Tooltip>

            {/* Logo */}
            <Text
                textShadow="
          0 0 10px rgba(168,85,247,.5),
          0 0 20px rgba(168,85,247,.3)"
                fontSize="4xl"
                fontWeight="800"
                color="white"
            >
                NovaChat
            </Text>

            {/* Right Side */}
            <Box display="flex" alignItems="center" gap={4}>
                
                <Menu.Root>
                    <Menu.Trigger asChild>
                        <Button variant="ghost" color="white">
                            <Box position="relative">
                                <FontAwesomeIcon icon={faBell} size="lg" />

                                {notification.length > 0 && (
                                    <Box
                                        position="absolute"
                                        top="-8px"
                                        right="-8px"
                                        bg="red.500"
                                        color="white"
                                        borderRadius="full"
                                        minW="18px"
                                        h="18px"
                                        display="flex"
                                        alignItems="center"
                                        justifyContent="center"
                                        fontSize="10px"
                                        fontWeight="bold"
                                    >
                                        {notification.length}
                                    </Box>
                                )}
                            </Box>
                        </Button>
                    </Menu.Trigger>

                    <Portal>
                        <Menu.Positioner>
                            <Menu.Content>
                                <Menu.Item value="empty">
                                    {!notification.length && "No New Message"}
                                    {notification.map(notif=>(
                                            <Menu.Item key={notif._id} onClick={()=>{
                                                setselectedChat(notif.chat);
                                                setNotification(notification.filter((n)=> n!==notif))
                                            }}>
                                                {notif.chat.isGroupChat?`New Message in ${notif.chat.chatName}`:`New Message from ${getSender(user,notif.chat.users)}`}
                       
                                            </Menu.Item>
                                    ))}
                                </Menu.Item>
                            </Menu.Content>
                        </Menu.Positioner>
                    </Portal>
                </Menu.Root>

                {/* Profile Menu */}
                <Menu.Root>
                    <Menu.Trigger asChild>
                        <Button variant="ghost" color="white">
                            <Avatar.Root size="sm">
                                <Avatar.Image src={user.pic} />
                                <Avatar.Fallback>
                                    {user.name.charAt(0)}
                                </Avatar.Fallback>
                            </Avatar.Root>

                            <Box ml={2} as="span">
                                <FontAwesomeIcon icon={faChevronDown} />
                            </Box>
                        </Button>
                    </Menu.Trigger>

                    <Portal>
                        <Menu.Positioner>
                            <Menu.Content>
                                <Menu.Item
                                    value="profile"
                                    onClick={() => setOpenProfile(true)}
                                >
                                    My Profile
                                </Menu.Item>

                                <Menu.Separator />

                                <Menu.Item value="logout"
                                    onClick={logoutHandler}>
                                    Logout
                                </Menu.Item>
                            </Menu.Content>
                        </Menu.Positioner>
                    </Portal>
                </Menu.Root>

                <ProfileModal
                    user={user}
                    open={openProfile}
                    setOpen={setOpenProfile}
                />
            </Box>
            <Drawer.Root
                placement="left"
                open={open}
                onOpenChange={(e) => setOpen(e.open)}
            >
                <Portal>
                    <Drawer.Backdrop
                        bg="blackAlpha.600"
                        backdropFilter="blur(6px)"
                    />

                    <Drawer.Positioner>
                        <Drawer.Content
                            bg="#24154A"
                            color="white"
                            borderRight="1px solid rgba(255,255,255,0.08)"
                            boxShadow="0 0 40px rgba(155,93,229,.35)"
                        >
                            <Drawer.Header py={6}
                                borderBottom="1px solid rgba(255,255,255,.08)">
                                <Drawer.Title
                                    fontSize="3xl"
                                    fontWeight="bold"
                                    color="#E9D5FF"
                                >
                                    Search Users
                                </Drawer.Title>
                            </Drawer.Header>

                            <Drawer.Body p={5}>
                                <HStack spacing={3} align="center" mb={5}>
                                    <Input
                                        value={search}
                                        flex={1}
                                        placeholder="Search by name or email"
                                        borderRadius="xl"
                                        bg="whiteAlpha.100"
                                        border="1px solid"
                                        borderColor="whiteAlpha.200"
                                        _focus={{
                                            borderColor: "#9B5DE5",
                                            boxShadow: "0 0 0 2px rgba(155,93,229,.3)",
                                        }}
                                        onChange={(e) => {
                                            setSearch(e.target.value);

                                            if (!e.target.value) {
                                                setSearchResult([]);
                                            }
                                        }}
                                    />

                                    <Button
                                        onClick={handleSearch}
                                        borderRadius="xl"
                                        px={8}
                                        bg="#9B5DE5"
                                        _hover={{ bg: "#7B2CBF" }}

                                    >
                                        Search
                                    </Button>
                                </HStack>
                                {loading ? <ChatLoading /> : (
                                    searchResult?.map(user => (
                                        <UserListItem
                                            key={user._id}
                                            user={user}
                                            handleFunction={() => accessChat(user._id)} />
                                    ))
                                )

                                }
                            </Drawer.Body>
                            {loadingChat && <Spinner ml="auto" d="flex" />}

                            <Drawer.CloseTrigger asChild>
                                <CloseButton
                                    color="white"
                                    _hover={{ bg: "whiteAlpha.200" }}
                                />
                            </Drawer.CloseTrigger>
                        </Drawer.Content>
                    </Drawer.Positioner>
                </Portal>
            </Drawer.Root>
        </Box>

    );
};

export default SideDrawer;