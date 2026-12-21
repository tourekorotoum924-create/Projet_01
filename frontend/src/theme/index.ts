import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react"

/**
 * Thème Sira Mathlab : « bleu nuit et or ».
 * - brand : bleu nuit (sérieux, lisible en plein soleil). Blanc sur brand.500 : contraste 8,2:1.
 * - xp : or, pour les accents et la gamification (points, niveaux, badges).
 * - Mode sombre : fonds bleu nuit plutôt que gris, pour garder l'identité.
 * - Polices système : aucune police à télécharger (faible débit, CSP font-src 'self').
 */
const config = defineConfig({
  theme: {
    tokens: {
      fonts: {
        heading: {
          value: "system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
        },
        body: {
          value: "system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
        },
      },
      colors: {
        brand: {
          50: { value: "#eef2fb" },
          100: { value: "#dce4f7" },
          200: { value: "#bccaef" },
          300: { value: "#9fb3ea" },
          400: { value: "#4361c2" },
          500: { value: "#2f4a9a" },
          600: { value: "#263d82" },
          700: { value: "#1e2f63" },
          800: { value: "#17244d" },
          900: { value: "#111b3a" },
          950: { value: "#0b1330" },
        },
        xp: {
          50: { value: "#fdf8e8" },
          100: { value: "#faefc6" },
          200: { value: "#f5df8f" },
          300: { value: "#f2cf6b" },
          400: { value: "#e8b52e" },
          500: { value: "#d19a12" },
          600: { value: "#b27c0b" },
          700: { value: "#8f620a" },
          800: { value: "#7a5a06" },
          900: { value: "#5c4307" },
          950: { value: "#1a1205" },
        },
      },
      radii: {
        card: { value: "1rem" },
      },
    },
    semanticTokens: {
      colors: {
        // Fonds et bordures : légèrement bleutés en clair, bleu nuit en sombre
        bg: {
          DEFAULT: { value: { _light: "{colors.white}", _dark: "{colors.brand.950}" } },
          subtle: { value: { _light: "#f6f8fd", _dark: "#0f1a3d" } },
          muted: { value: { _light: "{colors.brand.50}", _dark: "{colors.brand.900}" } },
          emphasized: { value: { _light: "{colors.brand.100}", _dark: "{colors.brand.800}" } },
          panel: { value: { _light: "{colors.white}", _dark: "#101c42" } },
        },
        border: {
          DEFAULT: { value: { _light: "#e3e8f3", _dark: "#22305e" } },
          muted: { value: { _light: "#edf1f8", _dark: "#1a2650" } },
          subtle: { value: { _light: "#f2f5fa", _dark: "#16214a" } },
          emphasized: { value: { _light: "#ccd5e8", _dark: "#2e3d70" } },
        },
        fg: {
          DEFAULT: { value: { _light: "#121a33", _dark: "#e8edf9" } },
          muted: { value: { _light: "#5b6785", _dark: "#9aa6c4" } },
          subtle: { value: { _light: "#7d88a3", _dark: "#7a86a6" } },
        },
        brand: {
          contrast: { value: { _light: "white", _dark: "white" } },
          fg: { value: { _light: "{colors.brand.700}", _dark: "{colors.brand.300}" } },
          subtle: { value: { _light: "{colors.brand.100}", _dark: "{colors.brand.900}" } },
          muted: { value: { _light: "{colors.brand.200}", _dark: "{colors.brand.800}" } },
          emphasized: { value: { _light: "{colors.brand.300}", _dark: "{colors.brand.700}" } },
          solid: { value: { _light: "{colors.brand.500}", _dark: "{colors.brand.400}" } },
          focusRing: { value: { _light: "{colors.brand.500}", _dark: "{colors.brand.300}" } },
          border: { value: { _light: "{colors.brand.500}", _dark: "{colors.brand.400}" } },
        },
        xp: {
          contrast: { value: { _light: "{colors.xp.950}", _dark: "{colors.xp.950}" } },
          fg: { value: { _light: "{colors.xp.800}", _dark: "{colors.xp.300}" } },
          subtle: { value: { _light: "{colors.xp.100}", _dark: "{colors.xp.900}" } },
          muted: { value: { _light: "{colors.xp.200}", _dark: "{colors.xp.800}" } },
          emphasized: { value: { _light: "{colors.xp.300}", _dark: "{colors.xp.700}" } },
          solid: { value: { _light: "{colors.xp.400}", _dark: "{colors.xp.400}" } },
          focusRing: { value: { _light: "{colors.xp.500}", _dark: "{colors.xp.400}" } },
          border: { value: { _light: "{colors.xp.500}", _dark: "{colors.xp.400}" } },
        },
      },
      shadows: {
        // Ombres douces, plus marquées en sombre pour détacher les cartes du fond
        card: {
          value: {
            _light: "0 1px 2px rgba(17, 27, 58, 0.04), 0 4px 16px rgba(17, 27, 58, 0.06)",
            _dark: "0 1px 2px rgba(0, 0, 0, 0.4), 0 8px 24px rgba(0, 0, 0, 0.35)",
          },
        },
      },
    },
    recipes: {
      // Les boutons, badges et cases utilisent la couleur de marque sans qu'on la répète partout
      button: { base: { colorPalette: "brand", fontWeight: "semibold", borderRadius: "lg" } },
      badge: { base: { colorPalette: "brand" } },
      heading: { base: { letterSpacing: "-0.02em", fontWeight: "bold" } },
    },
    slotRecipes: {
      card: {
        slots: ["root", "header", "body", "footer", "title", "description"],
        base: {
          root: { borderRadius: "card", boxShadow: "card", borderColor: "border" },
        },
      },
    },
  },
  globalCss: {
    html: { scrollBehavior: "smooth", colorPalette: "brand" },
    body: { lineHeight: "1.6", bg: "bg.subtle", color: "fg" },
    // Formules KaTeX larges : défilement horizontal plutôt que débordement de la page
    ".katex-display": { overflowX: "auto", overflowY: "hidden", paddingBlock: "1" },
    "a:focus-visible, button:focus-visible": {
      outline: "2px solid",
      outlineColor: "brand.focusRing",
      outlineOffset: "2px",
    },
    "*": { _motionReduce: { animationDuration: "0.01ms", transitionDuration: "0.01ms" } },
    "::selection": { bg: "xp.200", color: "xp.950" },
  },
})

export const system = createSystem(defaultConfig, config)
