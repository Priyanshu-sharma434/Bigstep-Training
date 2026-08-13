const reportTitle = process.env.REPORT_TITLE;
const companyName = process.env.COMPANY_NAME;

if (!reportTitle) {
  throw new Error("REPORT_TITLE is missing");
}

if (!companyName) {
  throw new Error("COMPANY_NAME is missing");
}

export { reportTitle, companyName };