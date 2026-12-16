# nom-ui-vue

Demo: https://digitalsloth.github.io/nom-ui-vue/

---

Shared [shadcn-vue](https://www.shadcn-vue.com/) component library for NoM apps — Vue 3 (Composition API) + Tailwind CSS 4.

The package ships **compiled ES modules with type declarations** in `dist/`, one module per component so your bundler drops the ones you don't import. It also ships the original `src/`: Tailwind scans it for the classes the components use, and the source maps point back at it. Your app needs Tailwind CSS 4; it needs no bundler config for this package.

## Install

```bash
npm install nom-ui-vue
```

`vue` (`^3.4.0`) is a peer dependency — your app provides it. The component runtime deps (`reka-ui`, `@lucide/vue`, `vue-sonner`, `@vueuse/core`, `@tanstack/vue-table`, `class-variance-authority`, `clsx`, `tailwind-merge`) and the bundled fonts (`@fontsource-variable/space-grotesk`, `@fontsource-variable/jetbrains-mono`) are pulled in automatically.

> Design direction (palette, typography, when to reach for which component) lives in
> [`docs/brand-guidelines.md`](docs/brand-guidelines.md). Read it before building screens.

## Setup

Two lines in your app's main Tailwind CSS entry:

```css
/* src/style.css */
@import "tailwindcss";

/* 1. Theme variables + base styles (colors, radius, sonner styles) */
@import "nom-ui-vue/style.css";

/* 2. Let Tailwind scan the library source so the utility classes
      the components use are generated into your build. */
@source "../node_modules/nom-ui-vue/src";
```

> The `@source` path is relative to the CSS file. Adjust the `../` depth if your
> entry CSS lives somewhere other than `src/`.

That's all the build config needed — Tailwind 4's Vite plugin handles the rest. No `tailwind.config.js` is required, and Vite needs no `optimizeDeps` entries for this package.

Styling stays in your app's hands: the theme is CSS variables in `style.css` (override them after the import), and every component merges its `class` prop over its defaults with `cn()`.

The theme registers the brand fonts (Space Grotesk for UI, JetBrains Mono for data) as
`--font-sans` / `--font-mono` and self-hosts them via `@fontsource` — no external requests,
so it's safe for wallet extensions with a strict CSP.

## Usage

Import components and composables from the package root:

```vue
<script setup lang="ts">
import { Button, Card, CardHeader, CardTitle, CardContent, Input } from 'nom-ui-vue'
import { useTheme, useToast } from 'nom-ui-vue'

const { toggleTheme } = useTheme()
const { toast } = useToast()
</script>

<template>
  <Card>
    <CardHeader>
      <CardTitle>Hello</CardTitle>
    </CardHeader>
    <CardContent>
      <Input placeholder="Type…" />
      <Button @click="toast('Saved')">Save</Button>
    </CardContent>
  </Card>
</template>
```

### Toasts

The sonner toaster is exported as `Toaster`. Mount it **once** near your app root, then trigger toasts from anywhere with `useToast`:

```vue
<script setup lang="ts">
import { Toaster, useToast } from 'nom-ui-vue'

const { show } = useToast()
</script>

<template>
  <Toaster position="bottom-right" />
  <!-- … -->
  <button @click="show('Saved', 'success')">Save</button>
</template>
```

### Blockchain primitives

Domain components for wallets, bridges and explorers — don't hand-roll these:

```vue
<script setup lang="ts">
import { Address, Amount, TxStatus, TxDirection, TokenIcon } from 'nom-ui-vue'
</script>

<template>
  <!-- 0x71C7…976F, with full value on hover + a copy button -->
  <Address address="0x71C7656EC7ab88b098defB751B7401B5f6d8976F" />

  <!-- tabular figures, dimmed trailing zeros, optional fiat line -->
  <Amount :value="12408.50319" symbol="ZNN" fiat="≈ $9,420.18" />

  <TxStatus status="pending" />     <!-- pending | confirming | success | failed -->
  <TxDirection direction="in" />    <!-- in | out | self -->
  <TokenIcon symbol="ZNN" :src="logoUrl" />
</template>
```

See [`docs/brand-guidelines.md`](docs/brand-guidelines.md) for the full prop reference and
when to use each.

### Variants and options

- `FieldError`: `message` takes one error string, such as a form library's `errors.email`, and wins over `errors` when it is not empty.
- `Alert`: `variant="warning"` for a caution note, and `size="sm"` for tighter padding, such as inside a dialog.
- `TabsList` and `TabsTrigger`: `size="compact"` on the underline variant packs label-width tabs from the start. `TabsCount` sets a figure after a tab's label.
- `Sparkline`: `:area="false"` draws the line with no fill, and `dot` marks the last point with a 5px dot.
- `TooltipContent`: `variant="popover"` draws the bordered popover surface, and `:arrow="false"` drops the arrow.
- `StatTile`: the `hint` slot takes markup under the value; the `hint` prop is its plain-text fallback.
- `SplitBar`: `dim: true` on a part fades it to 35%, such as for the parts a filter leaves out.
- `Stepper`: a step takes `state: 'paused'`, and `href` links its title in a new tab.
- `nom-ui-vue/charts`: `escapeHtml` escapes text for tooltip HTML an app builds for its own unovis charts.
- `Toggle` and `ToggleGroup`: `variant="choice"` for picking one of a few presets. Give the group a grid class for equal-width options.
- `CardHeader`: `variant="bar"` is a one-row heading over a rule, with the title on the left and one control or figure on the right. `CardTitle` takes `as` for its heading level (default `h3`).

### Exports

| Subpath | Contents |
| --- | --- |
| `nom-ui-vue` | All components + composables + `cn` (the barrel; use this for normal imports) |
| `nom-ui-vue/components` | Components only |
| `nom-ui-vue/composables` | `useTheme`, `useToast`, `useScrollFade` |
| `nom-ui-vue/lib/utils` | `cn` class-merge helper |
| `nom-ui-vue/charts` | `AreaChart`, `BarChart`, `DonutChart` (opt-in, see [Charts](#charts)) |
| `nom-ui-vue/style.css` | Theme variables + base styles (import once, see Setup) |

**Components:** accordion, address, alert, amount, avatar, badge, breadcrumb, button,
button-group, card, chart (`Sparkline`, `Meter`, `SplitBar`), checkbox, collapsible, copy-button, cursor-pagination, dialog, drawer, dropdown-menu,
field, input, input-group, item, json-view, label, mobile-nav, navigation-menu,
pagination, popover, progress, radio-group, scroll-area, search-input, select, separator,
sheet, skeleton, sonner, spinner, stat-tile, switch, table, tabs, textarea, toggle,
toggle-group, token-icon, tooltip, tx-direction, tx-status, typography.

> The sonner toaster component is exported as `Toaster` (see [Toasts](#toasts)).

### Charts

`AreaChart`, `BarChart` and `DonutChart` draw with [unovis](https://unovis.dev), which brings a large dependency tree. They live in their own entry so apps that don't draw these charts don't install it. To use them, install unovis next to the package and import from `nom-ui-vue/charts`:

```bash
npm install @unovis/ts @unovis/vue
```

```ts
import { AreaChart, BarChart, DonutChart } from 'nom-ui-vue/charts'
```

`Sparkline`, `Meter` and `SplitBar` are plain SVG and CSS, so they come from the main `nom-ui-vue` entry and need no extra install.

## Development

A live playground lives in `demo/`. It imports the library exactly as a downstream app does (`from 'nom-ui-vue'`), so you can edit any component in `src/` and see it hot-reload — no need to link the package into a consuming app.

```bash
npm install
npm run dev
```

This starts a Vite dev server with a page showcasing every component. `npm run build` compiles the library into `dist/` (`vite build` for the modules, then `vue-tsc -p tsconfig.build.json` for the type declarations). `npm publish` runs the build first through `prepublishOnly`.

### Adding components

Use the **shadcn-vue** CLI — not `shadcn` (that's the React CLI and will reject this config):

```bash
npx shadcn-vue@latest add <name>
```

Components land in `src/components/<name>/` (resolved via the `nom-ui-vue/*` → `./src/*` alias in `tsconfig.json`). After adding one, export it from the barrel so it's importable from `nom-ui-vue`:

```ts
// src/components/index.ts
export * from './<name>'
```

## License

MIT © digitalSloth
