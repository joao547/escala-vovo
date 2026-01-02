// src/utils/schedule.ts
import { caregivers, startDate } from "../data/caregivers";
import { diffInDays } from "./date";

function caregiverForDate(date: Date): string {
  const daysPassed = diffInDays(date, startDate);
  const index =
    ((daysPassed % caregivers.length) + caregivers.length) %
    caregivers.length;

  return caregivers[index];
}

function caregiversForTodayAndNext() {
  const today = new Date();
  const baseIndex =
    diffInDays(today, startDate) % caregivers.length;

  const normalize = (d: Date) =>
    new Date(d.getFullYear(), d.getMonth(), d.getDate());

  const todayDate = normalize(today);
  const next1Date = new Date(todayDate);
  next1Date.setDate(todayDate.getDate() + 1);

  const next2Date = new Date(todayDate);
  next2Date.setDate(todayDate.getDate() + 2);

  return {
    today: {
      name: caregivers[baseIndex],
      date: todayDate
    },
    next1: {
      name: caregivers[(baseIndex + 1) % caregivers.length],
      date: next1Date
    },
    next2: {
      name: caregivers[(baseIndex + 2) % caregivers.length],
      date: next2Date
    }
  };
}

function daysForPersonInMonth(
  person: string,
  year: number,
  month: number // 0 = Janeiro
): number[] {
  const days: number[] = [];
  const lastDay = new Date(year, month + 1, 0).getDate();

  for (let day = 1; day <= lastDay; day++) {
    const date = new Date(year, month, day);
    if (caregiverForDate(date) === person) {
      days.push(day);
    }
  }

  return days;
}

export {caregiverForDate, caregiversForTodayAndNext, daysForPersonInMonth};