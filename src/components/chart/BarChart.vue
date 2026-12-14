<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { computed, ref, toRaw } from "vue"
import {
  VisAxis,
  VisCrosshair,
  VisGroupedBar,
  VisPlotline,
  VisStackedBar,
  VisTooltip,
  VisXYContainer,
} from "@unovis/vue"
import { cn } from "nom-ui-vue/lib/utils"
import { EmptyState } from "../empty-state"
import ChartLegend from "./ChartLegend.vue"
import type { ChartRow, ChartSeries } from "./index"
import { chartColor, evenTicks, foldSeries, formatTick, formatValue, tooltipHtml } from "./utils"

const props = withDefaults(
  defineProps<{
    data: ChartRow[]
    index: string
    series: ChartSeries[]
    stacked?: boolean
    signed?: boolean
    indexFormatter?: (value: string) => string
    /** The tooltip title for a bar's index value; defaults to `indexFormatter`. */
    titleFormatter?: (value: string) => string
    valueFormatter?: (value: number) => string
    /** Ticks on the y axis. */
    yTicks?: number
    /** Row index of one bar kept at full opacity while the others dim to 0.7, until a bar is hovered. */
    highlight?: number
    /** Number of evenly spaced x ticks, always including the first and last row. */
    xTicks?: number
    class?: HTMLAttributes["class"]
  }>(),
  {
    stacked: false,
    signed: false,
    indexFormatter: (value: string) => value,
    valueFormatter: formatValue,
    yTicks: 4,
  },
)

const view = computed(() =>
  props.stacked && !props.signed
    ? foldSeries(props.data, props.series)
    : { data: props.data, series: props.series },
)
const signColor = (v: number) =>
  v >= 0 ? "var(--chart-positive)" : "var(--chart-negative)"
const colors = computed(() =>
  view.value.series.map((s, i) => s.color ?? chartColor(i)),
)

const x = (_: ChartRow, i: number) => i
const values = computed(() =>
  view.value.series.map((s) => (d: ChartRow) => Number(d[s.key])),
)
const color = computed(() => {
  const list = colors.value
  const series = view.value.series
  return props.signed
    ? (d: ChartRow, i: number) => signColor(Number(d[series[i].key]))
    : (_: unknown, i: number) => list[i]
})
const padding = computed(() => {
  const n = view.value.data.length
  return n > 3 ? Math.max(0, (0.28 * n - 1) / (n - 0.28)) : 0
})
const legend = computed(() =>
  view.value.series.map((s, i) => ({ label: s.label, color: colors.value[i] })),
)

const crosshairY = computed(() =>
  props.stacked && !props.signed
    ? { yStacked: values.value }
    : { y: values.value },
)

const hovered = ref<number | null>(null)
const onMove = (x?: number | Date, _d?: ChartRow, i?: number) => {
  hovered.value = x === undefined ? null : (i ?? null)
}
const noCircles = () => []
const barStyle = computed(() => {
  const row =
    hovered.value === null ? undefined : toRaw(view.value.data[hovered.value])
  const emphasised =
    props.highlight === undefined ? undefined : toRaw(view.value.data[props.highlight])
  return (d: ChartRow) => {
    if (row !== undefined) return toRaw(d) === row ? {} : { opacity: 0.55 }
    if (emphasised === undefined) return {}
    return toRaw(d) === emphasised ? {} : { opacity: 0.7 }
  }
})

const xTickValues = computed(() => evenTicks(props.data.length, props.xTicks))
const xTick = (i: number) =>
  Number.isInteger(i) && props.data[i]
    ? props.indexFormatter(String(props.data[i][props.index]))
    : ""
const template = (d: ChartRow) =>
  tooltipHtml(
    (props.titleFormatter ?? props.indexFormatter)(String(d[props.index])),
    view.value.series.map((s, i) => ({
      label: s.label,
      value: props.valueFormatter(Number(d[s.key])),
      color: props.signed ? signColor(Number(d[s.key])) : colors.value[i],
    })),
  )
</script>

<template>
  <div
    data-slot="chart"
    :class="cn('flex h-64 w-full flex-col gap-2 [--vis-crosshair-line-stroke-width:0px]', props.class)"
  >
    <ChartLegend v-if="view.series.length > 1" :items="legend" />
    <EmptyState v-if="data.length === 0" class="flex-1" title="No data yet" />
    <VisXYContainer v-else :data="view.data" :duration="0" class="min-h-0 flex-1">
      <VisStackedBar
        v-if="stacked && !signed"
        :x="x"
        :y="values"
        :color="color"
        :rounded-corners="1"
        :bar-padding="padding"
        :bar-style="barStyle"
        :duration="0"
      />
      <VisGroupedBar
        v-else
        :x="x"
        :y="values"
        :color="color"
        :rounded-corners="1"
        :group-padding="padding"
        :bar-style="barStyle"
        :duration="0"
      />
      <VisPlotline
        v-if="signed"
        axis="y"
        :value="0"
        :line-width="1"
        color="var(--muted-foreground)"
        :duration="0"
      />
      <VisAxis
        type="x"
        :grid-line="false"
        :num-ticks="Math.min(data.length, 6)"
        :tick-values="xTickValues"
        :tick-format="xTick"
      />
      <VisAxis type="y" :num-ticks="yTicks" :tick-format="formatTick" />
      <VisCrosshair
        :x="x"
        v-bind="crosshairY"
        :getCircles="noCircles"
        :onCrosshairMove="onMove"
        :duration="0"
        :template="template"
      />
      <VisTooltip />
    </VisXYContainer>
  </div>
</template>
