export const colors = {
  primary: "#8B5CF6",
  secondary: "#000000",
  accent: "#F43F5E",
  background: "#050505",
  surface: "#E2E8F0",
  "text-primary": "#FFFFFF",
  "text-secondary": "#A1A1AA",
  border: "#27272A",
} as const;

export const typography = {
  displayLg: {
    fontFamily: "Inter",
    fontSize: "64px",
    fontWeight: 500,
    lineHeight: 1.04,
    letterSpacing: 0,
  },
  bodyMd: {
    fontFamily: "Space Mono",
    fontSize: "16px",
    fontWeight: 400,
    lineHeight: 1.6,
  },
  labelMd: {
    fontFamily: "Space Mono",
    fontSize: "12px",
    fontWeight: 600,
    lineHeight: 1.2,
  },
} as const;

export const spacing = {
  base: "8px",
  gap: "16px",
  cardPadding: "24px",
  sectionPadding: "80px",
} as const;

export const rounded = {
  card: "24px",
  control: "24px",
  pill: "9999px",
} as const;

export const theme = {
  colors,
  typography,
  spacing,
  rounded,
} as const;
