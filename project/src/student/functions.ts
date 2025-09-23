import type { IStudent } from "./types.js";

export function getStudentInfo(student: IStudent) {
  return `Student ${student.name} skipped ${student.numberOfSkippedHWs} homeworks`;
}

export function add(a: number, b: number) {
  return a + b;
}

export const STATUSES = {
  pending: "pending",
  inProgress: "inProgress",
  done: "done",
};
