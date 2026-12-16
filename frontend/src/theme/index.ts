import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react"

/**
 * Thème Sira Mathlab.
 * - Polices système : aucune police à télécharger (faible débit, CSP font-src 'self').
 * - brand : bleu institutionnel (contraste AA avec le blanc à partir de 500).
 * - xp : ambre réservé à la gamification (points, niveaux, badges).
 */
const config = defineConfig({
  theme: {
    tokens: {
      fonts: {
        heading: { value: "system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif" },
        body: { value: "system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif" },
      },
      colors: {
        brand: {
          50: { value: "#ebf4ff" },
          100: { value: "#d6e8ff" },
          200: { value: "#add2ff" },
          300: { value: "#7ab4f5" },
          400: { value: "#4a93e3" },
          500: { value: "#2b6cb0" },
          600: { value: "#235a94" },
          700: { value: "#1c4a7a" },
          800: { value: "#153a60" },
          900: { value: "#0f2b47" },
          950: { value: "#091c30" },
        },
        xp: {
          50: { value: "#fffbeb" },
          100: { value: "#fef3c7" },
          200: { value: "#fde68a" },
          300: { value: "#fcd34d" },
          400: { value: "#fbbf24" },
          500: { value: "#f59e0b" },
          600: { value: "#d97706" },
          700: { value: "#b45309" },
          800: { value: "#92400e" },
          900: { value: "#78350f" },
          950: { value: "#451a03" },
        },
      },
    },
    semanticTokens: {
      colors: {
        brand: {
          contrast: { value: { _light: "white", _dark: "white" } },
          fg: { value: { _light: "{colors.brand.700}", _dark: "{colors.brand.300}" } },
          subtle: { value: { _light: "{colors.brand.100}", _dark: "{colors.brand.900}" } },
          muted: { value: { _light: "{colors.brand.200}", _dark: "{colors.brand.800}" } },
          emphasized: { value: { _light: "{colors.brand.300}", _dark: "{colors.brand.700}" } },
          solid: { value: { _light: "{colors.brand.500}", _dark: "{colors.brand.500}" } },
          focusRing: { value: { _light: "{colors.brand.500}", _dark: "{colors.brand.400}" } },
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
    },
    recipes: {
      // Les boutons, badges et cases utilisent la couleur de marque sans qu'on la répète partout
      button: { base: { colorPalette: "brand" } },
      badge: { base: { colorPalette: "brand" } },
    },
  },
  globalCss: {
    html: { scrollBehavior: "smooth" },
    body: { lineHeight: "1.6" },
    // Formules KaTeX larges : défilement horizontal plutôt que débordement de la page
    ".katex-display": { overflowX: "auto", overflowY: "hidden", paddingBlock: "1" },
    "a:focus-visible, button:focus-visible": { outline: "2px solid", outlineColor: "brand.focusRing", outlineOffset: "2px" },
    "*": { _motionReduce: { animationDuration: "0.01ms", transitionDuration: "0.01ms" } },
  },
})

export const system = createSystem(defaultConfig, config)
