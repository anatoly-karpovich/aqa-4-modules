import { IStudent } from "./types";

export default class Student implements IStudent {
  constructor(
    public name: string,
    public numberOfSkippedHWs: number
  ) {}
}
