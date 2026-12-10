export const THEME_STORAGE_KEY = "portafolio-tema";

export const DEFAULT_THEME = "petal" as const;

export type ThemeId =
  | "yours-truly"
  | "my-everything"
  | "dangerous-woman"
  | "sweetener"
  | "thank-u-next"
  | "positions"
  | "eternal-sunshine"
  | "petal";

export interface ThemeColors {
  bg: string;
  bgAlt: string;
  surface: string;
  text: string;
  textMuted: string;
  accent: string;
  accentSoft: string;
  link: string;
  linkHover: string;
  buttonBg: string;
  buttonText: string;
  buttonHover: string;
  border: string;
  borderStrong: string;
  focus: string;
}

export interface Theme {
  id: ThemeId;
  internalName: string;
  scheme: "light" | "dark";
  colors: ThemeColors;
}

export const themes: Theme[] = [
  {
    id: "yours-truly",
    internalName: "Yours Truly",
    scheme: "dark",
    colors: {
      bg: "#171717",
      bgAlt: "#222222",
      surface: "#242424",
      text: "#F3EEEA",
      textMuted: "#B9B3B0",
      accent: "#B18D91",
      accentSoft: "#2E2627",
      link: "#D4B5B8",
      linkHover: "#E8D3D5",
      buttonBg: "#B18D91",
      buttonText: "#1A1213",
      buttonHover: "#C9A6AA",
      border: "#3A3637",
      borderStrong: "#5A5152",
      focus: "#D4B5B8",
    },
  },
  {
    id: "my-everything",
    internalName: "My Everything",
    scheme: "light",
    colors: {
      bg: "#E9E9E9",
      bgAlt: "#DCDCDC",
      surface: "#F7F7F7",
      text: "#181818",
      textMuted: "#565656",
      accent: "#D07A92",
      accentSoft: "#D6D6D6",
      link: "#9E4B61",
      linkHover: "#7E3549",
      buttonBg: "#181818",
      buttonText: "#F7F7F7",
      buttonHover: "#3C3C3C",
      border: "#C1C1C1",
      borderStrong: "#959595",
      focus: "#181818",
    },
  },
  {
    id: "dangerous-woman",
    internalName: "Dangerous Woman",
    scheme: "light",
    colors: {
      bg: "#E1E1E0",
      bgAlt: "#D4D3D1",
      surface: "#F4F3F1",
      text: "#1D1D1D",
      textMuted: "#5A5A5A",
      accent: "#676767",
      accentSoft: "#D8D6D2",
      link: "#3F3F3F",
      linkHover: "#1D1D1D",
      buttonBg: "#1D1D1D",
      buttonText: "#F4F3F1",
      buttonHover: "#4B4B4B",
      border: "#C5C3BF",
      borderStrong: "#959595",
      focus: "#1D1D1D",
    },
  },
  {
    id: "sweetener",
    internalName: "Sweetener",
    scheme: "light",
    colors: {
      bg: "#F7EADE",
      bgAlt: "#F0DCC8",
      surface: "#FCF4EA",
      text: "#433130",
      textMuted: "#7E4E42",
      accent: "#DFA381",
      accentSoft: "#F3D8BF",
      link: "#8A4F3D",
      linkHover: "#6E3B2C",
      buttonBg: "#7E4E42",
      buttonText: "#FBF1E6",
      buttonHover: "#8F5B4E",
      border: "#E3C9B0",
      borderStrong: "#BD7F65",
      focus: "#7E4E42",
    },
  },
  {
    id: "thank-u-next",
    internalName: "thank u, next",
    scheme: "light",
    colors: {
      bg: "#A6909B",
      bgAlt: "#AF9AA4",
      surface: "#B9A6B0",
      text: "#1F2621",
      textMuted: "#283029",
      accent: "#535441",
      accentSoft: "#B8A2AC",
      link: "#1F2621",
      linkHover: "#101411",
      buttonBg: "#303932",
      buttonText: "#F0E8EC",
      buttonHover: "#1F2621",
      border: "#8C7581",
      borderStrong: "#7E7053",
      focus: "#1F2621",
    },
  },
  {
    id: "positions",
    internalName: "Positions",
    scheme: "light",
    colors: {
      bg: "#DCD3CF",
      bgAlt: "#CFC5C0",
      surface: "#EFE9E6",
      text: "#2A3732",
      textMuted: "#3E574D",
      accent: "#879892",
      accentSoft: "#D5DCD7",
      link: "#3E5B51",
      linkHover: "#2A4038",
      buttonBg: "#537368",
      buttonText: "#F7F3F0",
      buttonHover: "#456055",
      border: "#C0B4B4",
      borderStrong: "#879892",
      focus: "#3E5B51",
    },
  },
  {
    id: "eternal-sunshine",
    internalName: "eternal sunshine",
    scheme: "dark",
    colors: {
      bg: "#22160E",
      bgAlt: "#2E1E12",
      surface: "#3B2305",
      text: "#F5E7D3",
      textMuted: "#C4A175",
      accent: "#C4A175",
      accentSoft: "#332414",
      link: "#E0C49B",
      linkHover: "#F0DCBC",
      buttonBg: "#C4A175",
      buttonText: "#22160E",
      buttonHover: "#D4B58C",
      border: "#4A3420",
      borderStrong: "#7B4D2A",
      focus: "#E0C49B",
    },
  },
  {
    id: "petal",
    internalName: "petal",
    scheme: "light",
    colors: {
      bg: "#F3F1ED",
      bgAlt: "#E7E4DF",
      surface: "#FCFBF9",
      text: "#111111",
      textMuted: "#545454",
      accent: "#787878",
      accentSoft: "#E2DFDA",
      link: "#242424",
      linkHover: "#000000",
      buttonBg: "#111111",
      buttonText: "#FAF8F5",
      buttonHover: "#3F3F3F",
      border: "#D6D2CC",
      borderStrong: "#ADADAD",
      focus: "#111111",
    },
  },
];

export const themeIds = themes.map((theme) => theme.id);
export const defaultTheme = DEFAULT_THEME;
export const themeStorageKey = THEME_STORAGE_KEY;

/** Devuelve la etiqueta accesible de una paleta sin revelar el álbum. */
export function getThemeLabel(id: ThemeId): string {
  const index = themes.findIndex((theme) => theme.id === id);
  return `Paleta ${index + 1}`;
}

/** Genera las variables CSS de todas las paletas. */
export function buildThemeCss(): string {
  return themes
    .map((theme) => {
      const { colors } = theme;
      const selector =
        theme.id === DEFAULT_THEME
          ? ':root, :root[data-theme="petal"]'
          : `:root[data-theme="${theme.id}"]`;

      return `${selector} {
  color-scheme: ${theme.scheme};
  --color-bg: ${colors.bg};
  --color-bg-alt: ${colors.bgAlt};
  --color-surface: ${colors.surface};
  --color-text: ${colors.text};
  --color-text-muted: ${colors.textMuted};
  --color-accent: ${colors.accent};
  --color-accent-soft: ${colors.accentSoft};
  --color-link: ${colors.link};
  --color-link-hover: ${colors.linkHover};
  --color-button-bg: ${colors.buttonBg};
  --color-button-text: ${colors.buttonText};
  --color-button-hover: ${colors.buttonHover};
  --color-border: ${colors.border};
  --color-border-strong: ${colors.borderStrong};
  --color-focus: ${colors.focus};
  --color-pattern: color-mix(in srgb, ${colors.text} 20%, transparent);
  --color-glow: color-mix(in srgb, ${colors.accent} 22%, transparent);
  --color-shadow: color-mix(in srgb, ${colors.text} 16%, transparent);
}`;
    })
    .join("\n\n");
}
