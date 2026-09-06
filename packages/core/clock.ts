// The only source of "now" in the codebase. LOCKERLINE_NOW (ISO) shifts it for tests and demos.
const offset = process.env.LOCKERLINE_NOW ? Date.parse(process.env.LOCKERLINE_NOW) - Date.now() : 0;

export const now = (): number => Date.now() + offset;
