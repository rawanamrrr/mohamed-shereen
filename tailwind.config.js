module.exports = {
  content: [
    "./src/**/*.{html,js,ts,jsx,tsx}",
    "app/**/*.{ts,tsx}",
    "components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontFamily: {
        classic_script_mn: ["classic-script-mn", "Allura", "cursive"],
        names: ["Great Vibes", "Allura", "cursive"],
        span: ["span", "Cormorant Garamond", "Georgia", "serif"],
        monsieur_la_doulaise_local: ["Monsieur La Doulaise Local", "Great Vibes", "cursive"],
      },
    },
  },
  plugins: [
    // The hero picture is tall, like a phone. "wide" = computers and sideways screens, where
    // it is shown whole in the middle; "tab" = upright tablets, where it fills the screen;
    // "tall" = phones taller than the picture, where it is shown at its full width.
    ({ addVariant }) => {
      addVariant("wide", "@media (min-aspect-ratio: 4/5)");
      addVariant("tall", "@media (max-aspect-ratio: 9/16)");
      addVariant("tab", "@media (min-width: 768px) and (max-aspect-ratio: 799/1000)");
    },
  ],
};
