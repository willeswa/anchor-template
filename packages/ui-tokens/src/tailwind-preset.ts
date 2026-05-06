import type { Config } from "tailwindcss";

const preset: Partial<Config> = {
  theme: {
    extend: {
      colors: {
        anchor: {
          indigo: "var(--anchor-indigo)",
          "indigo-fg": "var(--anchor-indigo-fg)",
          orange: "var(--anchor-orange)",
          "orange-fg": "var(--anchor-orange-fg)",
          bg: "var(--anchor-bg)",
          surface: "var(--anchor-surface)",
          border: "var(--anchor-border)",
          text: "var(--anchor-text)",
          "text-muted": "var(--anchor-text-muted)",
          success: "var(--anchor-success)",
          warning: "var(--anchor-warning)",
          danger: "var(--anchor-danger)",
        },
      },
      fontFamily: {
        display: "var(--anchor-font-display)",
        body: "var(--anchor-font-body)",
        mono: "var(--anchor-font-mono)",
      },
      borderRadius: {
        sm: "var(--anchor-radius-sm)",
        DEFAULT: "var(--anchor-radius)",
        lg: "var(--anchor-radius-lg)",
      },
    },
  },
};

export default preset;
