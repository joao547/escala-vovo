// src/App.tsx
import { useState } from "react";
import { Home } from "./pages/Home";
import { MyDaysCalendar } from "./pages/MyDaysCalendar";
import type { Page } from "./pages/Page";
import { Box, Button, HStack } from "@chakra-ui/react";

function App() {
  const [page, setPage] = useState<Page>("home");

  return (
    <Box>
      <Box p={4} pb="96px">
        {page === "home" && <Home />}
        {page === "calendar" && <MyDaysCalendar />}
      </Box>

      <HStack
        spacing={2}
        p={4}
        position="fixed"
        bottom={0}
        w="100%"
        bg="white"
        borderTop="1px solid #eee"
      >
        <Button
          flex={1}
          onClick={() => setPage("home")}
        >
          Hoje
        </Button>

        <Button
          flex={1}
          onClick={() => setPage("calendar")}
        >
          Meus dias
        </Button>
      </HStack>
    </Box>
  );
}

export default App;
