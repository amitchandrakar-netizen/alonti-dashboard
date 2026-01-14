export const themeConfig = {
  colors: {
    light: {
      primary: "24 89% 56%", // #F2682C
      primaryForeground: "0 0% 100%",
      secondary: "225 24% 13%", // #1A1D29
      secondaryForeground: "0 0% 100%",
      background: "216 33% 97%", // #F5F7FA
      foreground: "220 13% 18%", // #1F2937
      card: "0 0% 100%",
      cardForeground: "220 13% 18%",
      muted: "220 14% 96%",
      mutedForeground: "220 9% 46%", // #6B7280
      accent: "220 14% 96%",
      accentForeground: "220 13% 18%",
      border: "220 13% 91%", // #E5E7EB
      input: "220 13% 91%",
      ring: "24 89% 56%",
      success: "160 84% 39%", // #10B981
      successForeground: "0 0% 100%",
      warning: "38 92% 50%", // #F59E0B
      warningForeground: "0 0% 100%",
      error: "0 84% 60%", // #EF4444
      errorForeground: "0 0% 100%",
      info: "217 91% 60%", // #3B82F6
      infoForeground: "0 0% 100%",
    },
    dark: {
      primary: "24 89% 56%",
      primaryForeground: "0 0% 100%",
      secondary: "225 24% 13%",
      secondaryForeground: "0 0% 100%",
      background: "221 39% 11%", // #111827
      foreground: "210 20% 98%", // #F9FAFB
      card: "220 26% 14%", // #1F2937
      cardForeground: "210 20% 98%",
      muted: "217 19% 27%",
      mutedForeground: "218 11% 65%", // #9CA3AF
      accent: "217 19% 27%",
      accentForeground: "210 20% 98%",
      border: "217 19% 27%", // #374151
      input: "217 19% 27%",
      ring: "24 89% 56%",
      success: "160 84% 39%",
      successForeground: "0 0% 100%",
      warning: "38 92% 50%",
      warningForeground: "0 0% 100%",
      error: "0 84% 60%",
      errorForeground: "0 0% 100%",
      info: "217 91% 60%",
      infoForeground: "0 0% 100%",
    },
  },
  typography: {
    fontFamily: {
      sans: "'Inter', system-ui, sans-serif",
    },
    fontSize: {
      // [fontSize, lineHeight] - Tailwind format
      xs: ["0.75rem", "1rem"],      // 12px/16px - breadcrumbs, helper text, badges
      sm: ["0.875rem", "1.25rem"],  // 14px/20px - table content, sidebar labels, secondary text
      base: ["1rem", "1.5rem"],     // 16px/24px - standard body text, form inputs
      lg: ["1.125rem", "1.75rem"],  // 18px/28px - card titles, widget headers
      xl: ["1.25rem", "1.75rem"],   // 20px/28px - section headers
      "2xl": ["1.5rem", "2rem"],    // 24px/32px - main page titles
    },
    fontWeight: {
      regular: "400",  // Body text, descriptions
      medium: "500",   // Labels, subtle emphasis
      semibold: "600", // Card headers, section titles
      bold: "700",     // Page titles, key metrics
    },
  },
  spacing: {
    sidebar: {
      expanded: "16rem",
      collapsed: "4.5rem",
    },
    header: "4rem",
  },
  radius: {
    sm: "0.375rem",
    md: "0.5rem",
    lg: "0.75rem",
    xl: "1rem",
  },
  shadows: {
    sm: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
    md: "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
    lg: "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
  },
  transitions: {
    default: "all 0.2s ease-in-out",
    slow: "all 0.3s ease-in-out",
  },
} as const;

export type ThemeConfig = typeof themeConfig;
