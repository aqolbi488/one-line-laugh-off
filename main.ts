import { mkdirSync, writeFileSync } from "node:fs";

const setup = "My dentist retired at 57 and still mails me a card every March";
const twist = "to congratulate me for flossing once in 2019.";
const line = `${setup} ${twist}`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
