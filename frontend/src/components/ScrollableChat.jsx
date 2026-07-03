import React, { useEffect, useRef } from "react";
import { Box, Avatar } from "@chakra-ui/react";

import {
    isSameSender,
    isLastMessage,
    isSameSenderMargin,
    isSameUser,
} from "../config/chatLogic";
import { Tooltip } from "./ui/tooltip";

const ScrollableChat = ({ messages, user }) => {
    const messagesEndRef = useRef(null);

    // useEffect(() => {
    //     messagesEndRef.current?.scrollIntoView({
    //         behavior: "smooth",
    //     });
    // }, [messages]);
    return (
        <div>
            {messages?.map((m, i) => (
                <Box
                    key={m._id}
                    display="flex"
                    alignItems="flex-end"
                    mt={isSameUser(messages, m, i) ? 1 : 3}
                >
                    {(isSameSender(messages, m, i, user._id) ||
                        isLastMessage(messages, i, user._id)) && (
                            <Tooltip
                                content={m.sender.name}
                                positioning={{ placement: "bottom-start" }}
                            >
                                <Avatar.Root
                                    size="sm"
                                    mr={2}
                                    mb={1}
                                    cursor="pointer"
                                    flexShrink={0}
                                >
                                    <Avatar.Image src={m.sender.pic} />
                                    <Avatar.Fallback name={m.sender.name} />
                                </Avatar.Root>
                            </Tooltip>
                        )}

                    <Box
                        bg={m.sender._id === user._id ? "#BEE3F8" : "#B9F5D0"}
                        color="black"
                        px={4}
                        py={2}
                        borderRadius="20px"
                        maxW="75%"
                        ml={isSameSenderMargin(messages, m, i, user._id)}
                        wordBreak="break-word"
                        boxShadow="md"
                    >
                        {m.content}
                    </Box>
                </Box>
            ))}
        </div>
    );
};

export default ScrollableChat;