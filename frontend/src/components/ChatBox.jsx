import { Box } from '@chakra-ui/react'
import React from 'react'
import { ChatState } from '../context/ChatProvider'
import SingleChat from './SingleChat';

const ChatBox = ( { fetchAgain ,setFetchAgain }) => {
    const { selectedChat } = ChatState();
    return (
        <Box
            display={{ base: selectedChat ? "flex" : "none", md: "flex" }}
            flexDir="column"
            w={{ base: "100%", md: "68%" }}
            h="100%"
            overflow="hidden"
            bg="rgba(30,20,70,0.75)"
            backdropFilter="blur(10px)"
            borderRadius="20px"
            border="1px solid rgba(255,255,255,0.15)"
            p={4}
        >
            <SingleChat
                fetchAgain={fetchAgain}
                setFetchAgain={setFetchAgain}
            />
        </Box>
    )
}

export default ChatBox
