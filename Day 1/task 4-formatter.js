const formatTitle = (title) => {
  return `# ${title}`;
};

const formatCompany = (company) => {
  return `Company: ${company}`;
};

const formatRevenue = (revenue) => {
  return `Total Revenue: $${revenue}`;
};

export { formatTitle, formatCompany, formatRevenue };