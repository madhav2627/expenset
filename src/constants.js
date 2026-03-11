export const CATEGORIES = [
  "Food", "Transport", "Shopping", "Entertainment",
  "Health", "Housing", "Education", "Other"
];

export const INCOME_CATEGORIES = [
  "Salary", "Freelance", "Investment", "Gift", "Other Income"
];

export const CAT_COLORS = [
  "#6366f1", "#f59e0b", "#10b981", "#ef4444",
  "#3b82f6", "#8b5cf6", "#ec4899", "#14b8a6"
];

export const MONTHS = [
  "Jan","Feb","Mar","Apr","May","Jun",
  "Jul","Aug","Sep","Oct","Nov","Dec"
];

export const getTheme = (dark) => ({
  bg:          dark ? "#0f1117"              : "#f5f6fa",
  card:        dark ? "#1a1d27"              : "#ffffff",
  cardBorder:  dark ? "#2a2d3a"              : "#e5e7ef",
  sidebar:     dark ? "#13151f"              : "#ffffff",
  text:        dark ? "#e8eaf0"              : "#1a1d27",
  sub:         dark ? "#8890a6"              : "#7b82a0",
  accent:      "#6366f1",
  accentSoft:  dark ? "rgba(99,102,241,0.13)": "rgba(99,102,241,0.09)",
  green:       "#10b981",
  red:         "#ef4444",
  yellow:      "#f59e0b",
  input:       dark ? "#23263a"              : "#f0f1f9",
  inputBorder: dark ? "#33364a"              : "#d5d8e8",
  hover:       dark ? "#23263a"              : "#f0f1f9",
  chartGrid:   dark ? "#23263a"              : "#e8eaf0",
});

export const formatCurrency = (n) => {
  if (n === undefined || n === null || n === "") return "₹0.00";
  return "₹" + Number(n).toLocaleString("en-IN", { minimumFractionDigits: 2 });
};

export const formatDate = (d) => {
  if (!d) return "";
  return new Date(d).toLocaleDateString("en-IN", {
    day: "2-digit", month: "short", year: "numeric"
  });
};
