import { Box, HStack } from "@chakra-ui/react";
import { motion } from "framer-motion";

const MotionBox = motion(Box);

const TypingIndicator = () => {
    return (
        <HStack
            bg="gray.700"
            px={3}
            py={2}
            borderRadius="20px"
            width="fit-content"
            gap={1}
        >
            {[0, 1, 2].map((i) => (
                <MotionBox
                    key={i}
                    w="8px"
                    h="8px"
                    bg="white"
                    borderRadius="50%"
                    animate={{
                        y: [0, -6, 0],
                        opacity: [0.3, 1, 0.3],
                    }}
                    transition={{
                        duration: 0.6,
                        repeat: Infinity,
                        delay: i * 0.2,
                        ease: "easeInOut",
                    }}
                />
            ))}
        </HStack>
    );
};

export default TypingIndicator;