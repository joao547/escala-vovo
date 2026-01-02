// src/pages/MyDaysList.tsx
import {
  Box,
  Heading,
  Select,
  VStack,
  Text
} from "@chakra-ui/react";
import { useState } from "react";
import { caregivers } from "../data/caregivers";
import { daysForPersonInMonth } from "../utils/schedule";

const months = [
  "Janeiro", "Fevereiro", "Março", "Abril",
  "Maio", "Junho", "Julho", "Agosto",
  "Setembro", "Outubro", "Novembro", "Dezembro"
];

export function MyDaysList() {
  const today = new Date();
  const [person, setPerson] = useState(caregivers[0]);
  const [month, setMonth] = useState(today.getMonth());
  const year = today.getFullYear();

  const days = daysForPersonInMonth(person, year, month);

  return (
    <Box p={6} maxW="md" mx="auto">
      <VStack spacing={4} align="stretch">

        <Heading size="md">Meus dias no mês</Heading>

        <Select value={person} onChange={e => setPerson(e.target.value)}>
          {caregivers.map(p => (
            <option key={p} value={p}>{p}</option>
          ))}
        </Select>

        <Select value={month} onChange={e => setMonth(Number(e.target.value))}>
          {months.map((m, i) => (
            <option key={m} value={i}>{m}</option>
          ))}
        </Select>

        <Box>
          {days.length === 0 ? (
            <Text color="gray.500">
              Nenhum dia neste mês
            </Text>
          ) : (
            <Text>
              Você cuida nos dias:{" "}
              <strong>{days.join(", ")}</strong>
            </Text>
          )}
        </Box>

      </VStack>
    </Box>
  );
}
