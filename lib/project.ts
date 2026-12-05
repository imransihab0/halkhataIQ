/** Single source of truth for team + submission metadata shown across the site. */

export const REPO_URL = "https://github.com/imransihab0/halkhataIQ";

export const TEAM = {
  name: "DIU_Legacy1831",
  code: "AM26-0146",
  university: "Daffodil International University",
  track: "Fintech & Financial Inclusion",
  sdg: "SDG target 8.10",
} as const;

export const MEMBERS = [
  { name: "Imranul Islam Shihab", role: "Team Leader", dept: "SWE", id: "232-35-733" },
  { name: "Imtiaz Ibna Kamal", role: "Member", dept: "SWE", id: "232-35-680" },
  { name: "Siyam Bhuiyan", role: "Member", dept: "SWE", id: "232-35-595" },
  { name: "Shaikh Mohammad Moballig", role: "Member", dept: "SWE", id: "242-35-287" },
] as const;
