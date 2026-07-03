import { Avatar } from "@chakra-ui/react";
import { Box, HStack, Text } from "@chakra-ui/react";


const UserListItem = ({ user, handleFunction }) => {

    return (
        <Box
            onClick={handleFunction}
            p={4}
            mb={3}
            borderRadius="xl"
            bg="whiteAlpha.100"
            border="1px solid"
            borderColor="whiteAlpha.200"
            transition=".2s"
            _hover={{
                bg: "#9B5DE5",
                transform: "translateY(-2px)",
                boxShadow: "lg"
            }}
        >
            <HStack spacing={4}>
                <Avatar.Root size="lg">
                    <Avatar.Image src={user.pic} />
                    <Avatar.Fallback>
                        {user.name.charAt(0)}
                    </Avatar.Fallback>
                </Avatar.Root>

                <Box flex="1">
                    <Text
                        fontWeight="bold"
                        color="white"
                        fontSize="md"
                    >
                        {user.name}
                    </Text>

                    <Text
                        fontSize="sm"
                        color="gray.300"
                    >
                        {user.email}
                    </Text>
                </Box>
            </HStack>
        </Box>
    );
};

export default UserListItem;