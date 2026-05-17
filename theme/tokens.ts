export const colors = {
  brandPurple: "#6C4EF5",
  brandDeepPurple: "#5B3BF6",
  brandBlue: "#4D8BFF",
  brandGreen: "#21C16B",
  success: "#21C16B",
  warning: "#FFC800",
  streak: "#FF8A00",
  error: "#FF4D4F",
  info: "#4D8BFF",
  textPrimary: "#0D132B",
  textSecondary: "#6B7280",
  border: "#E5E7EB",
  surface: "#F6F7FB",
  background: "#FFFFFF",
} as const;

export const fontFamilies = {
  regular: "PoppinsRegular",
  medium: "PoppinsMedium",
  semiBold: "PoppinsSemiBold",
  bold: "PoppinsBold",
} as const;

export const radii = {
  card: 28,
  swatch: 16,
} as const;

export const shadows = {
  card: "0 14px 40px rgba(13, 19, 43, 0.05)",
} as const;

export const primaryPalette = [
  {
    label: "Lingua Purple",
    value: colors.brandPurple,
    className: "bg-lingua-purple",
  },
  {
    label: "Lingua Deep Purple",
    value: colors.brandDeepPurple,
    className: "bg-lingua-deep-purple",
  },
  {
    label: "Lingua Blue",
    value: colors.brandBlue,
    className: "bg-lingua-blue",
  },
  {
    label: "Lingua Green",
    value: colors.brandGreen,
    className: "bg-lingua-green",
  },
] as const;

export const semanticPalette = [
  {
    label: "Success",
    value: colors.success,
    className: "bg-success",
  },
  {
    label: "Warning",
    value: colors.warning,
    className: "bg-warning",
  },
  {
    label: "Streak",
    value: colors.streak,
    className: "bg-streak",
  },
  {
    label: "Error",
    value: colors.error,
    className: "bg-error",
  },
  {
    label: "Info",
    value: colors.info,
    className: "bg-info",
  },
] as const;

export const neutralPalette = [
  {
    label: "Text / Primary",
    value: colors.textPrimary,
    className: "bg-text-primary",
  },
  {
    label: "Text / Secondary",
    value: colors.textSecondary,
    className: "bg-text-secondary",
  },
  {
    label: "Border",
    value: colors.border,
    className: "bg-border",
  },
  {
    label: "Surface",
    value: colors.surface,
    className: "bg-surface",
  },
  {
    label: "Background",
    value: colors.background,
    className: "bg-background border border-border",
  },
] as const;

export const typographyScale = [
  {
    token: "H1",
    description: "Page / Screen Title",
    size: "32px",
    weight: "Bold",
    lineHeight: "1.2",
    className: "ds-h1",
  },
  {
    token: "H2",
    description: "Section Title",
    size: "24px",
    weight: "SemiBold",
    lineHeight: "1.3",
    className: "ds-h2",
  },
  {
    token: "H3",
    description: "Card / Module Title",
    size: "20px",
    weight: "SemiBold",
    lineHeight: "1.3",
    className: "ds-h3",
  },
  {
    token: "H4",
    description: "Subheading",
    size: "16px",
    weight: "Medium",
    lineHeight: "1.4",
    className: "ds-h4",
  },
  {
    token: "Body Large",
    description: "Important content",
    size: "16px",
    weight: "Regular",
    lineHeight: "1.6",
    className: "ds-body-lg",
  },
  {
    token: "Body Medium",
    description: "Body text",
    size: "14px",
    weight: "Regular",
    lineHeight: "1.6",
    className: "ds-body-md",
  },
  {
    token: "Body Small",
    description: "Supporting text",
    size: "13px",
    weight: "Regular",
    lineHeight: "1.6",
    className: "ds-body-sm",
  },
  {
    token: "Caption",
    description: "Labels, meta text",
    size: "11px",
    weight: "Regular",
    lineHeight: "1.4",
    className: "ds-caption",
  },
] as const;

export const designTheme = {
  colors,
  fontFamilies,
  radii,
  shadows,
  primaryPalette,
  semanticPalette,
  neutralPalette,
  typographyScale,
} as const;
