module.exports = {
  white: '#ffffff',
  black: '#000000',
  lightBackground: '#EEF5FA',
  darkBackground: '#252728',
  selectedIcon: '#2F5D8A',
  unselectedIcon: '#5A6E85',
  icon: {
    bottomNav: 24,
    drawer: 24,
    small: 20,
    medium: 24,
    large: 28,
  },

  // Typography
  typography: {
    bottomNavLabel: {
      fontSize: "11px",
      fontWeightSelected: 600,
      fontWeightUnselected: 400,
    },
    heading: {
      fontSize: "18px",
      fontWeight: 700,
    },
    body: {
      fontSize: "15px",
      fontWeight: 400,
    },
    bodySm: {
      fontSize: "14px",
      fontWeight: 400,
    },
    bodyXs: {
      fontSize: "12px",
      fontWeight: 400,
    },
    caption: {
      fontSize: "13px",
      fontWeight: 400,
    },
  },

  // Direct color access (some components expect these at top level)
  primary: "#202244",
  neutral: "#64748B",
  gray: {
    50: "#F8FAFC",
    100: "#F1F5F9",
    200: "#E2E8F0",
    300: "#CBD5E1",
    400: "#94A3B8",
    500: "#64748B",
    600: "#475569",
    700: "#334155",
    800: "#1E293B",
    900: "#0F172A",
  },
  text: {
    primary: "#202244",
    secondary: "#545454",
    tertiary: "#4A708B",
    muted: "#94A3B8",
    white: "#FFFFFF",
    error: "#EF4444",
    success: "#10B981",
    warning: "#F59E0B",
  },
  background: {
    primary: "#FFFFFF",
    secondary: "#F8FAFC",
    tertiary: "#F8FAFC",
    navy: "#202244",
  },
  danger: {
    primary: "#EF4444",
    light: "#FEE2E2",
  },
  success: {
    primary: "#10B981",
    light: "#DCFCE7",
  },
  warning: {
    primary: "#F59E0B",
    light: "#FFFBEB",
  },
  brand: {
    primary: "#202244",
    secondary: "#4A708B",
    accent: "#C8D9E6",
    background: "#EEF5FA",
    star: "#FBBF24",
    interactive: "#7A9AB5",
    blue: "#2F5D8A",
    blueLight: "#EEF5FA",
    chatbotShadow: "0 8px 32px rgba(32, 34, 68, 0.12)",
    mint: "#00D68F",
    mintLight: "#E2F9F0",
    mintShadow: "rgba(0, 214, 143, 0.2)",
    failedLight: "#FFF1F0",
    failedBackground: "#FFF1F0",
    failedPrimary: "#EF4444",
    failedSecondary: "#F87171",
    card: {
      background: "#FFFFFF",
      numberBg: "#E8F1F8",
      numberText: "#5B8DB8",
      shadow: "0 2px 8px rgba(0, 0, 0, 0.04)",
    },
    answer: {
      unselectedBg: "#FFFFFF",
      unselectedBorder: "#F1F5F9",
      unselectedCircle: "#C8D9E6",
      selectedBg: "#EEF5FA",
      selectedBorder: "#1E3A8A",
      selectedText: "#1E3A8A",
      selectedCircle: "#1E3A8A",
    },
    announcement: {
      background: "#FFF0D6",
      border: "#FFEDD5",
      icon: "#EA580C",
      text: "#431407",
    },
    categories: {
      co_so: {
        bg: "#E3F2FD",
        text: "#1565C0",
        border: "#BBDEFB",
      },
      professional: {
        bg: "#F3E5F5",
        text: "#7B1FA2",
        border: "#E1BEE7",
      },
    },
    info: {
      blue: {
        bg: "#EFF6FF",
        icon: "#3B82F6",
      },
      purple: {
        bg: "#FAF5FF",
        icon: "#A855F7",
      },
      amber: {
        bg: "#FFFBEB",
        iconBg: "#FEF3C7",
        icon: "#F59E0B",
        iconDark: "#D97706",
        text: "#92400E",
        textDark: "#B45309",
      },
    },
    status: {
      completed: {
        bg: "#B8D4E6",
        text: "#1E3A5F",
      },
      notStarted: {
        bg: "#6B7280",
        text: "#FFFFFF",
      },
      success: {
        bg: "#DCFCE7",
        text: "#15803D",
        fill: "#22C55E",
      },
      error: {
        bg: "#FEE2E2",
        text: "#B91C1C",
        fill: "#EF4444",
      },
    },
    gradients: {
      primary: "linear-gradient(135deg, #1A56DB 0%, #1E429F 100%)",
    },
  },

  // Colors object (nested structure)
  colors: {
    neutral: "#64748B",
    primary: "#202244",
    text: {
      primary: "#202244",
      secondary: "#545454",
      tertiary: "#4A708B",
      muted: "#94A3B8",
      white: "#FFFFFF",
      error: "#EF4444",
      success: "#10B981",
      warning: "#F59E0B",
    },
    gray: {
      50: "#F8FAFC",
      100: "#F1F5F9",
      200: "#E2E8F0",
      300: "#CBD5E1",
      400: "#94A3B8",
      500: "#64748B",
      600: "#475569",
      700: "#334155",
      800: "#1E293B",
      900: "#0F172A",
    },
    background: {
      primary: "#FFFFFF",
      secondary: "#F8FAFC",
      tertiary: "#F8FAFC",
      navy: "#202244",
    },
    danger: {
      primary: "#EF4444",
      light: "#FEE2E2",
    },
    success: {
      primary: "#10B981",
      light: "#DCFCE7",
    },
    warning: {
      primary: "#F59E0B",
      light: "#FFFBEB",
    },
    brand: {
      primary: "#202244",
      secondary: "#4A708B",
      accent: "#C8D9E6",
      background: "#EEF5FA",
      star: "#FBBF24",
      interactive: "#7A9AB5",
      blue: "#2F5D8A",
      blueLight: "#EEF5FA",
      chatbotShadow: "0 8px 32px rgba(32, 34, 68, 0.12)",
      mint: "#00D68F",
      mintLight: "#E2F9F0",
      mintShadow: "rgba(0, 214, 143, 0.2)",
      failedLight: "#FFF1F0",
      failedBackground: "#FFF1F0",
      failedPrimary: "#EF4444",
      failedSecondary: "#F87171",
      card: {
        background: "#FFFFFF",
        numberBg: "#E8F1F8",
        numberText: "#5B8DB8",
        shadow: "0 2px 8px rgba(0, 0, 0, 0.04)",
      },
      answer: {
        unselectedBg: "#FFFFFF",
        unselectedBorder: "#F1F5F9",
        unselectedCircle: "#C8D9E6",
        selectedBg: "#EEF5FA",
        selectedBorder: "#1E3A8A",
        selectedText: "#1E3A8A",
        selectedCircle: "#1E3A8A",
      },
      announcement: {
        background: "#FFF0D6",
        border: "#FFEDD5",
        icon: "#EA580C",
        text: "#431407",
      },
      categories: {
        co_so: {
          bg: "#E3F2FD",
          text: "#1565C0",
          border: "#BBDEFB",
        },
        professional: {
          bg: "#F3E5F5",
          text: "#7B1FA2",
          border: "#E1BEE7",
        },
      },
      info: {
        blue: {
          bg: "#EFF6FF",
          icon: "#3B82F6",
        },
        purple: {
          bg: "#FAF5FF",
          icon: "#A855F7",
        },
        amber: {
          bg: "#FFFBEB",
          iconBg: "#FEF3C7",
          icon: "#F59E0B",
          iconDark: "#D97706",
          text: "#92400E",
          textDark: "#B45309",
        },
      },
      status: {
        completed: {
          bg: "#B8D4E6",
          text: "#1E3A5F",
        },
        notStarted: {
          bg: "#6B7280",
          text: "#FFFFFF",
        },
        success: {
          bg: "#DCFCE7",
          text: "#15803D",
          fill: "#22C55E",
        },
        error: {
          bg: "#FEE2E2",
          text: "#B91C1C",
          fill: "#EF4444",
        },
      },
      gradients: {
        primary: "linear-gradient(135deg, #1A56DB 0%, #1E429F 100%)",
      },
    },
    bottomNav: {
      background: "#FFFFFF",
      selectedIcon: "#2F5D8A",
      unselectedIcon: "#5A6E85",
      selectedLabel: "#2F5D8A",
      unselectedLabel: "#5A6E85",
      border: "#F1F5F9",
    },
    drawer: {
      background: "#FFFFFF",
      headerBorder: "#E2E8F0",
      itemBackground: "#FFFFFF",
      itemBackgroundHover: "#F8FAFC",
    },
  },

  // Spacing
  spacing: {
    xs: "4px",
    sm: "8px",
    md: "16px",
    lg: "24px",
    xl: "32px",
  },

  // Elevation (Shadows)
  elevation: {
    none: "none",
    sm: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
    md: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
    lg: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
    xl: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
    bottomNav: "0 -2px 10px 0 rgba(0, 0, 0, 0.08)",
  },

  // Border Radius
  borderRadius: {
    sm: "8px",
    md: "12px",
    lg: "16px",
    xl: "20px",
    full: "9999px",
  },

  // Font Families
  fonts: {
    primary: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    mono: 'Menlo, Monaco, "Courier New", monospace',
  },

  // Transitions
  transition: {
    fast: "150ms",
    normal: "200ms",
    slow: "300ms",
  },

  // Z-index Scale
  zIndex: {
    dropdown: 1000,
    sticky: 1020,
    fixed: 1030,
    modalBackdrop: 1040,
    modal: 1050,
    popover: 1060,
    tooltip: 1070,
  },
};
