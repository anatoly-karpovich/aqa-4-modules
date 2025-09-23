import { IStudent } from "./types.js";

export default class Student implements IStudent {
  constructor(public name: string, public numberOfSkippedHWs: number) {}
}
