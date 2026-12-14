<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { computed, toRaw } from "vue"
import { CurveType } from "@unovis/ts"
import {
  VisArea,
  VisAxis,
  VisCrosshair,
  VisLine,
  VisScatter,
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
    fill?: boolean
    indexFormatter?: (value: string) => string
    valueFormatter?: (value: number) => string
    /** The y scale's domain; a filled area runs down to its lower bound instead of 0. */
    yDomain?: [number, number]
    /** Ticks on the y axis. */
    yTicks?: number
    /** Number of evenly spaced x ticks, always including the first and last row. */
    xTicks?: number
    /** Draws a dot on the last point of each series. */
    endDot?: boolean
    class?: HTMLAttributes["class"]
  }>(),
  {
    stacked: false,
    fill: false,
    indexFormatter: (value: string) => value,
    valueFormatter: formatValue,
    yTicks: 4,
    endDot: false,
  },
)

const view = computed(() =>
  props.stacked
    ? foldSeries(props.data, props.series)
    : { data: props.data, series: props.series },
)
const colors = computed(() =>
  view.value.series.map((s, i) => s.color ?? chartColor(i)),
)

const x = (_: ChartRow, i: number) => i
const value = (s: ChartSeries) => (d: ChartRow) => Number(d[s.key])
const upTo = (i: number) => (d: ChartRow) =>
  view.value.series.slice(0, i + 1).reduce((sum, s) => sum + Number(d[s.key]), 0)

const values = computed(() => view.value.series.map(value))
const tops = computed(() => view.value.series.map((_, i) => upTo(i)))
const color = computed(() => {
  const list = colors.value
  return (_: unknown, i: number) => list[i]
})
const legend = computed(() =>
  view.value.series.map((s, i) => ({ label: s.label, color: colors.value[i] })),
)
const stackedFill = computed(() => props.fill && props.stacked)
const overlapFill = computed(() => props.fill && !props.stacked)

const crosshairY = computed(() =>
  stackedFill.value ? { yStacked: values.value } : { y: values.value },
)

const baseline = () => props.yDomain?.[0] ?? 0
// Unovis stacks an area's y on its baseline, so the lowest area plots its
// height above the baseline to keep its top on the value.
const areaY = computed(() =>
  view.value.series.map((s, i) =>
    stackedFill.value && i > 0 ? value(s) : (d: ChartRow) => Number(d[s.key]) - baseline(),
  ),
)
const dotY = computed(() => (stackedFill.value ? tops.value : values.value))
// The scatter reads the container's rows, so only the last row gets a size.
const endSize = (d: ChartRow) => (toRaw(d) === toRaw(view.value.data[view.value.data.length - 1]) ? 7 : 0)
const xTickValues = computed(() => evenTicks(props.data.length, props.xTicks))
const xTick = (i: number) =>
  Number.isInteger(i) && props.data[i]
    ? props.indexFormatter(String(props.data[i][props.index]))
    : ""
const template = (d: ChartRow) =>
  tooltipHtml(
    props.indexFormatter(String(d[props.index])),
    view.value.series.map((s, i) => ({
      label: s.label,
      value: props.valueFormatter(Number(d[s.key])),
      color: colors.value[i],
    })),
  )
</script>

<template>
  <div data-slot="chart" :class="cn('flex h-64 w-full flex-col gap-2 [&_path]:[stroke-linejoin:round] [&_path]:[stroke-linecap:round]', props.class)">
    <ChartLegend v-if="view.series.length > 1" :items="legend" />
    <EmptyState v-if="data.length < 2" class="flex-1" title="Not enough data yet" />
    <VisXYContainer v-else :data="view.data" :y-domain="yDomain" :duration="0" class="min-h-0 flex-1">
      <template v-if="overlapFill">
        <template v-for="(s, i) in view.series" :key="s.key">
          <VisArea
            :x="x"
            :y="areaY[i]"
            :baseline="baseline"
            :color="colors[i]"
            :curve-type="CurveType.Linear"
            :opacity="0.16"
            :duration="0"
          />
          <VisLine
            :x="x"
            :y="values[i]"
            :color="colors[i]"
            :curve-type="CurveType.Linear"
            :duration="0"
          />
        </template>
      </template>
      <template v-else-if="stackedFill">
        <VisArea
          :x="x"
          :y="areaY"
          :baseline="baseline"
          :color="color"
          :curve-type="CurveType.Linear"
          :opacity="0.28"
          :duration="0"
        />
        <VisLine
          :x="x"
          :y="tops"
          :color="color"
          :curve-type="CurveType.Linear"
          :duration="0"
        />
      </template>
      <VisLine
        v-else
        :x="x"
        :y="values"
        :color="color"
        :curve-type="CurveType.Linear"
        :duration="0"
      />
      <template v-if="endDot">
        <VisScatter
          v-for="(s, i) in view.series"
          :key="s.key"
          :x="x"
          :y="dotY[i]"
          :color="colors[i]"
          :size="endSize"
          :duration="0"
        />
      </template>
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
        :color="color"
        v-bind="crosshairY"
        :duration="0"
        :template="template"
      />
      <VisTooltip />
    </VisXYContainer>
  </div>
</template>
