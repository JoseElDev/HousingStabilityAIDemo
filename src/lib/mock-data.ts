/**
 * All figures in this file are fabricated for demonstration purposes.
 * No real resident, household, or property record is represented here.
 */

export type RiskBand = "Low" | "Moderate" | "Elevated" | "High" | "Critical";

export const RISK_BANDS: RiskBand[] = [
  "Low",
  "Moderate",
  "Elevated",
  "High",
  "Critical",
];

/** Band index drives the ordinal color ramp (--viz-band-1 … --viz-band-5). */
export function bandOf(score: number): RiskBand {
  if (score < 20) return "Low";
  if (score < 40) return "Moderate";
  if (score < 60) return "Elevated";
  if (score < 80) return "High";
  return "Critical";
}

export function bandColor(band: RiskBand): string {
  return `var(--viz-band-${RISK_BANDS.indexOf(band) + 1})`;
}

export const portfolio = {
  activeHouseholds: 12480,
  activeHouseholdsDelta: 1.8,
  highRiskHouseholds: 1136,
  highRiskDelta: -4.2,
  averageRiskScore: 34.7,
  averageRiskScoreDelta: -1.6,
  negativeExitRate: 6.4,
  negativeExitDelta: -0.9,
  modelVersion: "v2.4.1",
  scoredThrough: "June 30, 2026",
};

export const riskDistribution: { band: RiskBand; households: number }[] = [
  { band: "Low", households: 4890 },
  { band: "Moderate", households: 3915 },
  { band: "Elevated", households: 2539 },
  { band: "High", households: 802 },
  { band: "Critical", households: 334 },
];

/** Negative exits as a share of active households, by month. */
export const negativeExitTrend = [
  { month: "Jul", label: "Jul 2025", rate: 8.1, exits: 101 },
  { month: "Aug", label: "Aug 2025", rate: 8.4, exits: 105 },
  { month: "Sep", label: "Sep 2025", rate: 7.9, exits: 98 },
  { month: "Oct", label: "Oct 2025", rate: 8.2, exits: 102 },
  { month: "Nov", label: "Nov 2025", rate: 7.6, exits: 95 },
  { month: "Dec", label: "Dec 2025", rate: 7.8, exits: 97 },
  { month: "Jan", label: "Jan 2026", rate: 7.3, exits: 91 },
  { month: "Feb", label: "Feb 2026", rate: 7.1, exits: 88 },
  { month: "Mar", label: "Mar 2026", rate: 6.9, exits: 86 },
  { month: "Apr", label: "Apr 2026", rate: 6.7, exits: 84 },
  { month: "May", label: "May 2026", rate: 6.5, exits: 81 },
  { month: "Jun", label: "Jun 2026", rate: 6.4, exits: 80 },
];

/** 12-point sparkline series backing the stat tiles. */
export const sparklines = {
  activeHouseholds: [
    12210, 12244, 12268, 12301, 12290, 12322, 12358, 12371, 12402, 12433, 12461,
    12480,
  ],
  highRiskHouseholds: [
    1288, 1301, 1274, 1259, 1243, 1236, 1210, 1197, 1181, 1168, 1149, 1136,
  ],
  averageRiskScore: [
    37.1, 37.4, 36.9, 36.6, 36.2, 36.0, 35.6, 35.4, 35.2, 35.0, 34.8, 34.7,
  ],
  negativeExitRate: negativeExitTrend.map((d) => d.rate),
};

export type Property = {
  id: string;
  name: string;
  units: number;
  occupancy: number;
  riskScore: number;
  highRiskHouseholds: number;
  topDriver: string;
};

export const properties: Property[] = [
  {
    id: "P-1042",
    name: "San Juan Square",
    units: 384,
    occupancy: 96.1,
    riskScore: 81,
    highRiskHouseholds: 74,
    topDriver: "Rent arrears > 60 days",
  },
  {
    id: "P-1188",
    name: "Cassiano Homes",
    units: 499,
    occupancy: 94.8,
    riskScore: 76,
    highRiskHouseholds: 88,
    topDriver: "Repeat late payment",
  },
  {
    id: "P-1073",
    name: "Villa Veramendi",
    units: 246,
    occupancy: 97.4,
    riskScore: 72,
    highRiskHouseholds: 41,
    topDriver: "Recertification overdue",
  },
  {
    id: "P-1205",
    name: "Lincoln Heights Courts",
    units: 312,
    occupancy: 93.2,
    riskScore: 69,
    highRiskHouseholds: 52,
    topDriver: "Lease violation notices",
  },
  {
    id: "P-1131",
    name: "Mirasol Homes",
    units: 268,
    occupancy: 95.5,
    riskScore: 64,
    highRiskHouseholds: 37,
    topDriver: "Income loss reported",
  },
  {
    id: "P-1019",
    name: "Alazan Apache Courts",
    units: 501,
    occupancy: 92.7,
    riskScore: 58,
    highRiskHouseholds: 61,
    topDriver: "Work-order backlog",
  },
  {
    id: "P-1260",
    name: "Highview Apartments",
    units: 190,
    occupancy: 98.0,
    riskScore: 41,
    highRiskHouseholds: 12,
    topDriver: "Repeat late payment",
  },
  {
    id: "P-1094",
    name: "Marie McGuire Apartments",
    units: 202,
    occupancy: 97.9,
    riskScore: 33,
    highRiskHouseholds: 9,
    topDriver: "Recertification overdue",
  },
  {
    id: "P-1177",
    name: "Refugio Place",
    units: 156,
    occupancy: 98.6,
    riskScore: 24,
    highRiskHouseholds: 4,
    topDriver: "None flagged",
  },
  {
    id: "P-1288",
    name: "Converse Ranch II",
    units: 224,
    occupancy: 99.1,
    riskScore: 17,
    highRiskHouseholds: 2,
    topDriver: "None flagged",
  },
];

export const topRiskProperties = [...properties]
  .sort((a, b) => b.riskScore - a.riskScore)
  .slice(0, 5);

export type Household = {
  id: string;
  property: string;
  tenure: string;
  members: number;
  riskScore: number;
  driver: string;
  lastContact: string;
};

export const households: Household[] = [
  {
    id: "HH-48213",
    property: "San Juan Square",
    tenure: "3y 2m",
    members: 4,
    riskScore: 92,
    driver: "Rent arrears > 60 days",
    lastContact: "Jun 18, 2026",
  },
  {
    id: "HH-47756",
    property: "Cassiano Homes",
    tenure: "1y 7m",
    members: 2,
    riskScore: 88,
    driver: "Repeat late payment",
    lastContact: "Jun 22, 2026",
  },
  {
    id: "HH-49001",
    property: "Villa Veramendi",
    tenure: "5y 0m",
    members: 5,
    riskScore: 84,
    driver: "Recertification overdue",
    lastContact: "Jun 09, 2026",
  },
  {
    id: "HH-46330",
    property: "Lincoln Heights Courts",
    tenure: "2y 4m",
    members: 3,
    riskScore: 79,
    driver: "Lease violation notices",
    lastContact: "Jun 25, 2026",
  },
  {
    id: "HH-48890",
    property: "Mirasol Homes",
    tenure: "8y 1m",
    members: 1,
    riskScore: 71,
    driver: "Income loss reported",
    lastContact: "Jun 14, 2026",
  },
  {
    id: "HH-45102",
    property: "Alazan Apache Courts",
    tenure: "4y 6m",
    members: 6,
    riskScore: 63,
    driver: "Work-order backlog",
    lastContact: "Jun 27, 2026",
  },
  {
    id: "HH-49420",
    property: "Highview Apartments",
    tenure: "0y 9m",
    members: 2,
    riskScore: 48,
    driver: "Repeat late payment",
    lastContact: "Jun 30, 2026",
  },
  {
    id: "HH-44017",
    property: "Marie McGuire Apartments",
    tenure: "11y 3m",
    members: 1,
    riskScore: 31,
    driver: "Recertification overdue",
    lastContact: "Jun 21, 2026",
  },
  {
    id: "HH-48774",
    property: "Refugio Place",
    tenure: "2y 0m",
    members: 3,
    riskScore: 22,
    driver: "None flagged",
    lastContact: "Jun 12, 2026",
  },
  {
    id: "HH-47298",
    property: "Converse Ranch II",
    tenure: "6y 8m",
    members: 4,
    riskScore: 14,
    driver: "None flagged",
    lastContact: "Jun 05, 2026",
  },
];

export const assistantSuggestions = [
  "Which properties drove the drop in negative exits this quarter?",
  "Summarize the top risk drivers across the portfolio.",
  "How many households moved from High to Elevated since March?",
  "Draft an outreach list for Cassiano Homes.",
];

export const assistantTranscript = [
  {
    role: "user" as const,
    content: "Why did San Juan Square move to the top of the risk list?",
  },
  {
    role: "assistant" as const,
    content:
      "San Juan Square's portfolio risk score rose from 68 to 81 over the last two quarters. The largest contributor is rent arrears past 60 days, which now affects 74 of its 384 units — roughly 2.4x the portfolio average. Recertification timeliness is stable, so the shift looks payment-driven rather than administrative. This is demonstration data.",
  },
];
