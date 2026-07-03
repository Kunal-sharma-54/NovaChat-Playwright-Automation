import {
    Avatar,
    Button,
    Dialog,
    Portal,
    Text,
    VStack,
    Box,
} from "@chakra-ui/react";

const ProfileModal = ({ user, open, setOpen }) => {
    return (
        <Dialog.Root
            open={open}
            onOpenChange={(details) => setOpen(details.open)}
        >
            <Portal>
                <Dialog.Backdrop
                    bg="rgba(0,0,0,0.55)"
                    backdropFilter="blur(5px)"
                />

                <Dialog.Positioner>
                    <Dialog.Content
                        maxW="450px"
                        w="90%"
                        bg="rgba(26,26,46,0.95)"
                        color="white"
                        borderRadius="2xl"
                        border="1px solid rgba(255,255,255,0.1)"
                        boxShadow="0 20px 50px rgba(0,0,0,.5)"
                    >
                        {/* Header */}
                        <Dialog.Header justifyContent="center" pb={2}>
                            <Dialog.Title
                                w="100%"
                                textAlign="center"
                                fontSize="4xl"
                                fontWeight="bold"
                                color="white"
                            >
                                {user.name}
                            </Dialog.Title>
                        </Dialog.Header>

                        {/* Body */}
                        <Dialog.Body>
                            <VStack gap={6}>
                                <Avatar.Root size="2xl">
                                    <Avatar.Image src={user.pic} />
                                    <Avatar.Fallback
                                        bg="purple.500"
                                        color="white"
                                    >
                                        {user.name.charAt(0)}
                                    </Avatar.Fallback>
                                </Avatar.Root>

                                <Box textAlign="center">
                                   
                                    <Text
                                        fontSize="xl"
                                        fontWeight="medium"
                                        color="gray.200"
                                    >
                                        Email : {user.email}
                                    </Text>
                                </Box>
                            </VStack>
                        </Dialog.Body>

                        {/* Footer */}
                        <Dialog.Footer justifyContent="center" pt={6}>
                            <Button
                                bg="#9B5DE5"
                                color="white"
                                px={8}
                                _hover={{
                                    bg: "#7B2CBF",
                                }}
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

export default ProfileModal;