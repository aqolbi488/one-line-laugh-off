import { mkdirSync, writeFileSync } from "node:fs";

const setup = "My dentist retired at 57, but every March he mails a thank-you card";
const twist = "to the floss I used once in 2019.";
const line = `${setup} ${twist}`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
