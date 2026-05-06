# @anchor/ui-tokens

Design tokens — colors, type, spacing, radii — exposed as CSS custom properties and a Tailwind preset.

## Use it

In a Vite/React app:

```ts
// tailwind.config.ts
import preset from "@anchor/ui-tokens/tailwind-preset";
export default { presets: [preset], content: ["./src/**/*.{ts,tsx}"] };
```

```css
/* src/styles/globals.css */
@import "@anchor/ui-tokens/tokens.css";
@tailwind base;
@tailwind components;
@tailwind utilities;
```

Now `bg-anchor-indigo`, `text-anchor-text-muted`, `font-display` etc. all work.

## When to add a token

If a value is referenced from more than one component **and** has semantic meaning (it's "the brand color", not "the color in this header"), add it here. Otherwise it stays inline.
