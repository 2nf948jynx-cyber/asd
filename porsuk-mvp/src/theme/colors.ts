export const colors = {
  primary900: "#050816",
  primary700: "#111B3A",
  accent: "#FF5A5F",
  accentAlt: "#FF8C42",
  bgPrimary: "#030712",
  bgSecondary: "#111827",
  bgElevated: "#1F2937",
  textPrimary: "#F9FAFB",
  textSecondary: "#9CA3AF",
  border: "#374151",
  success: "#22C55E"
} as const;

export type AppColors = typeof colors;
