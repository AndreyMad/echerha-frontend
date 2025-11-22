import { VacationDto } from "@dto";
import dayjs from "dayjs";

export const calculateDaysBetween = (startDate: Date | string, endDate: Date | string): number => {
  const start = dayjs(startDate);
  const end = dayjs(endDate);

  return end.diff(start, "day") + 1;
};

export const calculateWorkingDays = (startDate: Date | string, endDate: Date | string): number => {
  let count = 0;
  let current = dayjs(startDate);
  const end = dayjs(endDate);

  while (current.isBefore(end) || current.isSame(end, "day")) {
    const dayOfWeek = current.day();
    // 0 = Sunday, 6 = Saturday
    if (dayOfWeek !== 0 && dayOfWeek !== 6) {
      count++;
    }
    current = current.add(1, "day");
  }

  return count;
};

export const formatDateRange = (startDate: Date | string, endDate: Date | string): string => {
  const start = new Date(startDate).toLocaleDateString();
  const end = new Date(endDate).toLocaleDateString();
  return `${start} - ${end}`;
};

export const calculateUsedVacationDays = (vacations: VacationDto[]) => vacations.reduce((total, vacation) => {
  const currentYear = new Date().getFullYear();
  const yearStart = new Date(currentYear, 0, 1);
  const vacationStart = new Date(vacation.dateStart);

  if (vacationStart >= yearStart) {
    const daysToDeduct = vacation.daysToDeduct ?? calculateWorkingDays(vacation.dateStart, vacation.dateEnd);
    return total + daysToDeduct;
  }
  return total;
}, 0);

export const formatVacation = (vacation: VacationDto) => {
  const totalDays = calculateDaysBetween(vacation.dateStart, vacation.dateEnd);
  const workingDays = vacation.daysToDeduct ?? calculateWorkingDays(vacation.dateStart, vacation.dateEnd);
  const replacementName = vacation.replacementEmployee
    ? `${vacation.replacementEmployee.firstName ?? ""} ${vacation.replacementEmployee.lastName ?? ""}`.trim()
    || vacation.replacementEmployee.nickName
    || vacation.replacementEmployee.personalPhoneNumber
    : null;

  const secondaryText = [
    `${totalDays} days (${workingDays} working days to deduct)`,
    replacementName ? `Replacement: ${replacementName}` : null,
  ].filter(Boolean).join(" • ");

  return {
    primary: formatDateRange(vacation.dateStart, vacation.dateEnd),
    secondary: secondaryText,
  };
};
