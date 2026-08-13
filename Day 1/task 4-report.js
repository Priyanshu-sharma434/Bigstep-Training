import { reportTitle, companyName } from "./task 4-config.js";

import {
  formatTitle,
  formatCompany,
  formatRevenue
} from "./task 4-formatter.js";

import fs from "fs/promises";

const revenue = 5000;

const report =
  formatTitle(reportTitle) + "\n\n" +
  formatCompany(companyName) + "\n\n" +
  formatRevenue(revenue);

await fs.writeFile("report.md", report);

console.log("Report created!");