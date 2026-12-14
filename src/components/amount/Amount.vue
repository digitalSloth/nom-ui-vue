<script setup lang="ts">
import type {HTMLAttributes} from "vue"
import {computed} from "vue"
import {cn} from "nom-ui-vue/lib/utils"
import {formatNumber} from "./index.ts"

const props = withDefaults(defineProps<{
  /** Amount to display. Pass a string for values beyond JS number precision. */
  value: string | number
  /** Fixed fraction digits to render. */
  decimals?: number
  /** Token ticker shown after the number (e.g. "ZNN"). */
  symbol?: string
  /**
   * Trailing fraction zeros: `pad` keeps their width but hides them so decimal
   * points align, `hide` drops them (and a bare decimal point), `dim` mutes them.
   */
  trailingZeros?: "pad" | "hide" | "dim"
  /** Older switch, used only when `trailingZeros` is unset: true dims the zeros, false prints them plainly. */
  dimTrailingZeros?: boolean
  /** Use compact notation (e.g. 12.4K, 3.1M) for values ≥ 10,000. */
  compact?: boolean
  /** Locale for number formatting. */
  locale?: string
  /** Prefix for a signed amount. `-` renders as U+2212 MINUS SIGN. */
  sign?: "+" | "-"
  /** Optional secondary line, already formatted (e.g. "≈ $1,240.85"). */
  fiat?: string
  class?: HTMLAttributes["class"]
}>(), {
  decimals: 8,
  dimTrailingZeros: undefined,
  compact: false,
  locale: "en-US",
})

const mode = computed(() =>
  props.trailingZeros ?? (props.dimTrailingZeros === undefined ? "pad" : props.dimTrailingZeros ? "dim" : "plain"),
)

const parts = computed(() => {
  const n = typeof props.value === "string" ? Number(props.value) : props.value
  if (!Number.isFinite(n)) return {significant: String(props.value), zeros: ""}

  // Compact notation has its own short form — nothing to dim.
  if (props.compact && Math.abs(n) >= 10000) {
    return {significant: formatNumber(n, {compact: true, locale: props.locale}), zeros: ""}
  }

  // format() takes a numeric string at runtime and keeps its full
  // precision. The ES2020 lib types only allow number | bigint, so the
  // cast keeps consumers on that lib compiling.
  const formatted = new Intl.NumberFormat(props.locale, {
    minimumFractionDigits: props.decimals,
    maximumFractionDigits: props.decimals,
  }).format(typeof props.value === "string" ? (props.value as unknown as number) : n)

  if (mode.value === "plain" || !formatted.includes(".")) {
    return {significant: formatted, zeros: ""}
  }

  // Peel the trailing-zero run off the fraction so it can be dimmed.
  const match = formatted.match(/^(.*?)(0+)$/)
  if (!match) {
    // No trailing zeros — dim nothing.
    return {significant: formatted, zeros: ""}
  }
  if (match[1].endsWith(".")) {
    // Whole fraction is zeros (e.g. 12.00000000) — dim the dot too.
    const dot = formatted.indexOf(".")
    return {significant: formatted.slice(0, dot), zeros: formatted.slice(dot)}
  }
  return {significant: match[1], zeros: match[2]}
})
</script>

<template>
  <span :class="cn('inline-flex flex-col', props.class)">
    <span class="font-mono tabular-nums">{{ sign === "-" ? "\u2212" : sign }}<span>{{ parts.significant }}</span><span
      v-if="parts.zeros && mode !== 'hide'"
      :class="mode === 'dim' ? 'text-muted-foreground/60' : 'invisible'"
      :aria-hidden="mode === 'pad' ? 'true' : undefined"
    >{{ parts.zeros }}</span><span
      v-if="symbol || $slots.symbol"
      class="ml-1 text-muted-foreground"
    ><slot name="symbol">{{ symbol }}</slot></span></span>
    <span v-if="fiat" class="font-mono text-xs tabular-nums text-muted-foreground">{{ fiat }}</span>
  </span>
</template>
