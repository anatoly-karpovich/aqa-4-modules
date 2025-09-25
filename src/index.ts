import fs from "fs";
import path from "path";

import _ from "lodash";

import StudentClass from "student/class";
// import { getStudentInfo, add as sum } from "./student/functions.js";
import * as allFunctions from "student/functions";
import type { IStudent } from "student/types";
import studentData from "./data/student.json";
import { getPosNegNumbers } from "utils/number";

// const a = await Promise.resolve(1);
// console.log(a);
const dataDir = path.resolve(process.cwd(), "src", "data");
const studentPath = path.join(dataDir, "student.json");
const studentsArrayPath = path.join(dataDir, "studentsArray.json");
const storedStudent: IStudent = JSON.parse(fs.readFileSync(studentPath, "utf-8"));
const students: IStudent[] = [];

students.push(
  {
    name: "Evegenii",
    numberOfSkippedHWs: 0
  },
  {
    name: "Yliana",
    numberOfSkippedHWs: 1
  },
  new StudentClass("Alex", 2),
  storedStudent,
  studentData
);

const a = 1;
console.log(a);

students.forEach((student) => console.log(allFunctions.getStudentInfo(student)));
console.log(allFunctions.add(2, 3));

fs.writeFileSync(studentsArrayPath, JSON.stringify(_.shuffle(students)));

const numbersPath = path.join(dataDir, "numbers.json");
const numbers: number[] = JSON.parse(fs.readFileSync(numbersPath, "utf-8"));
const [positives, negatives] = getPosNegNumbers(numbers);

const positivesPath = path.join(dataDir, "positives.json");
const negativesPath = path.join(dataDir, "negatives.json");
fs.writeFileSync(positivesPath, JSON.stringify(positives));
fs.writeFileSync(negativesPath, JSON.stringify(negatives));

console.log(1 === 1);
