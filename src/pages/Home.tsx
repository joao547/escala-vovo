// src/pages/Home.tsx
import { Box, Heading, Text, VStack, Divider } from "@chakra-ui/react";
import { caregiversForTodayAndNext } from "../utils/schedule";
import { formatFullDate } from "../utils/format";

export function Home() {
  const { today, next1, next2 } = caregiversForTodayAndNext();

  return (
    <Box p={6} maxW="md" mx="auto">
      <VStack spacing={6} align="stretch">

        <Box textAlign="center">
          <Heading size="md" textTransform="capitalize">
            {formatFullDate(today.date)}
          </Heading>
        </Box>

        <Box
          p={4}
          bg="green.100"
          borderRadius="md"
          textAlign="center"
        >
          <Text fontSize="sm" color="gray.600">
            Hoje cuida
          </Text>
          <Heading size="lg">{today.name}</Heading>
        </Box>

        <Divider />

        <Box>
          <Text fontSize="sm" color="gray.600">
            Próximos
          </Text>

          <VStack mt={2} spacing={3}>
            <Box p={3} bg="gray.100" w="100%" borderRadius="md">
              <Text fontSize="sm" color="gray.500" textTransform="capitalize">
                {formatFullDate(next1.date)}
              </Text>
              <Text fontWeight="medium">{next1.name}</Text>
            </Box>

            <Box p={3} bg="gray.100" w="100%" borderRadius="md">
              <Text fontSize="sm" color="gray.500" textTransform="capitalize">
                {formatFullDate(next2.date)}
              </Text>
              <Text fontWeight="medium">{next2.name}</Text>
            </Box>
          </VStack>
        </Box>

      </VStack>
    </Box>
  );
}
