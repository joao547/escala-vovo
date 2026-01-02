// src/pages/MyDaysCalendar.tsx
import {
  Box,
  Heading,
  Select,
  SimpleGrid,
  Text
} from "@chakra-ui/react";
import { useState } from "react";
import { caregivers } from "../data/caregivers";
import { caregiverForDate } from "../utils/schedule";

const months = [
  "Janeiro", "Fevereiro", "Março", "Abril",
  "Maio", "Junho", "Julho", "Agosto",
  "Setembro", "Outubro", "Novembro", "Dezembro"
];

export function MyDaysCalendar() {
  const today = new Date();
  const [person, setPerson] = useState(caregivers[0]);
  const [month, setMonth] = useState(today.getMonth());
  const year = today.getFullYear();

  const totalDays = new Date(year, month + 1, 0).getDate();

  return (
    <Box p={6} maxW="lg" mx="auto">
      <Heading size="md" mb={4}>Calendário mensal</Heading>

      <Select mb={2} value={person} onChange={e => setPerson(e.target.value)}>
        {caregivers.map(p => (
          <option key={p} value={p}>{p}</option>
        ))}
      </Select>

      <Select mb={4} value={month} onChange={e => setMonth(Number(e.target.value))}>
        {months.map((m, i) => (
          <option key={m} value={i}>{m}</option>
        ))}
      </Select>

      <SimpleGrid columns={7} spacing={2}>
        {[...Array(totalDays)].map((_, i) => {
          const day = i + 1;
          const date = new Date(year, month, day);
          const isMine = caregiverForDate(date) === person;

          return (
            <Box
              key={day}
              p={2}
              textAlign="center"
              borderRadius="md"
              bg={isMine ? "green.200" : "gray.100"}
            >
              <Text fontSize="sm">{day}</Text>
            </Box>
          );
        })}
      </SimpleGrid>
    </Box>
  );
}
